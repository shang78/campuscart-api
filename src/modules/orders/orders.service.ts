import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/decorators/current-user.decorator';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async checkout(user: AuthUser) {
    const cart = await this.prisma.cart.findUnique({
      where: { userId: user.userId },
      include: { items: { include: { product: true } } },
    });

    if (!cart || cart.items.length === 0) {
      throw new BadRequestException('Your cart is empty.');
    }

    const itemsByStore: Record<number, typeof cart.items> = {};
    for (const item of cart.items) {
      const storeId = item.product.storeId;
      if (!itemsByStore[storeId]) itemsByStore[storeId] = [];
      itemsByStore[storeId].push(item);
    }

    return this.prisma.$transaction(async (tx) => {
      const createdOrders = [];

      for (const storeIdStr in itemsByStore) {
        const storeId = parseInt(storeIdStr);
        const storeItems = itemsByStore[storeId];
        let totalAmount = 0;

        const order = await tx.order.create({
          data: { buyerId: user.userId, storeId: storeId, totalAmount: 0, status: 'PENDING' },
        });

        const store = await tx.store.findUnique({ where: { id: storeId } });

        for (const item of storeItems) {
          if (item.product.stock < item.quantity) {
            throw new BadRequestException(`Not enough stock for ${item.product.name}.`);
          }

          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { decrement: item.quantity } },
          });

          await tx.orderItem.create({
            data: { orderId: order.id, productId: item.productId, quantity: item.quantity, unitPrice: item.product.price },
          });

          totalAmount += Number(item.product.price) * item.quantity;
        }

        const finalOrder = await tx.order.update({
          where: { id: order.id },
          data: { totalAmount },
        });

        await tx.orderTrackingHistory.create({
          data: {
            orderId: order.id,
            status: 'PENDING',
            remarks: 'Order placed successfully and awaiting seller preparation.',
          }
        });

        // AUTOMATED NOTIFICATIONS: Checkout
        await tx.notification.create({
          data: {
            userId: user.userId,
            title: 'Order Placed',
            message: `Your order #${order.id} for ₱${totalAmount} has been placed successfully.`,
          }
        });

        if (store) {
          await tx.notification.create({
            data: {
              userId: store.ownerId,
              title: 'New Order Received',
              message: `You have a new order #${order.id} for ₱${totalAmount}. Please prepare it.`,
            }
          });
        }
        
        createdOrders.push(finalOrder);
      }

      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
      return { message: 'Checkout successful', orders: createdOrders };
    });
  }

  async getUserOrders(userId: number) {
    return this.prisma.order.findMany({
      where: { buyerId: userId },
      include: { items: { include: { product: true } }, store: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getStoreOrders(userId: number) {
    return this.prisma.order.findMany({
      where: { store: { ownerId: userId } },
      include: { 
        items: { include: { product: true } }, 
        buyer: { select: { firstName: true, lastName: true, email: true } } 
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async cancelOrder(orderId: number, user: AuthUser, reason: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { items: true, store: true },
    });

    if (!order) throw new NotFoundException('Order not found');
    if (order.buyerId !== user.userId) throw new ForbiddenException('Not your order');

    if (order.status !== 'PENDING') {
      throw new BadRequestException(`Policy Violation: Cannot cancel an order that is already ${order.status}.`);
    }

    return this.prisma.$transaction(async (tx) => {
      for (const item of order.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } },
        });
      }

      const updatedOrder = await tx.order.update({
        where: { id: orderId },
        data: { status: 'CANCELLED' },
      });

      await tx.orderTrackingHistory.create({
        data: { orderId: orderId, status: 'CANCELLED', remarks: `Cancelled by buyer. Reason: ${reason}` }
      });

      // AUTOMATED NOTIFICATIONS: Cancellation
      await tx.notification.create({
        data: {
          userId: order.store.ownerId,
          title: 'Order Cancelled',
          message: `Order #${orderId} was cancelled by the buyer. Reason: ${reason}`,
        }
      });

      return updatedOrder;
    });
  }

  async getOrderTracking(orderId: number) {
    return this.prisma.orderTrackingHistory.findMany({
      where: { orderId },
      orderBy: { createdAt: 'asc' }, 
    });
  }
}