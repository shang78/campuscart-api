import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthUser } from '../../common/decorators/current-user.decorator';

@Injectable()
export class DeliveriesService {
  constructor(private prisma: PrismaService) {}

  async markReadyForPickup(orderId: number, user: AuthUser) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { store: true },
    });

    if (!order) throw new NotFoundException('Order not found');
    if (!order.store || order.store.ownerId !== user.userId) throw new ForbiddenException('Not your store');

    return this.prisma.$transaction(async (tx) => {
      const updatedOrder = await tx.order.update({
        where: { id: orderId },
        data: { 
          status: 'READY_FOR_PICKUP',
          delivery: {
            upsert: {
              create: { status: 'PENDING_PICKUP', pickupLocation: 'CSU Main Campus' },
              update: { status: 'PENDING_PICKUP' }, 
            }
          }
        },
      });

      await tx.orderTrackingHistory.create({
        data: {
          orderId: orderId,
          status: 'READY_FOR_PICKUP',
          remarks: 'Seller has prepared the order and it is ready for pickup.',
        }
      });

      // AUTOMATED NOTIFICATION: Ready for pickup
      await tx.notification.create({
        data: {
          userId: order.buyerId,
          title: 'Order Ready for Pickup',
          message: `Good news! Your order #${orderId} is ready for pickup at the campus.`,
        }
      });

      return updatedOrder;
    });
  }

  async confirmPickup(orderId: number, user: AuthUser) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { delivery: true },
    });

    if (!order) throw new NotFoundException('Order not found');
    if (order.buyerId !== user.userId) throw new ForbiddenException('Not your order');
    if (order.status !== 'READY_FOR_PICKUP') throw new BadRequestException('Order is not ready for pickup yet.');

    return this.prisma.$transaction(async (tx) => {
      const updatedDelivery = await tx.delivery.update({
        where: { orderId: orderId },
        data: { status: 'BUYER_CONFIRMED' },
      });

      await tx.orderTrackingHistory.create({
        data: {
          orderId: orderId,
          status: 'BUYER_CONFIRMED',
          remarks: 'Buyer has confirmed receipt of the item. Awaiting seller final confirmation.',
        }
      });

      return updatedDelivery;
    });
  }

  async confirmHandover(orderId: number, user: AuthUser) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { store: true, delivery: true },
    });

    if (!order) throw new NotFoundException('Order not found');
    if (!order.store || order.store.ownerId !== user.userId) throw new ForbiddenException('Not your store');
    if (order.delivery?.status !== 'BUYER_CONFIRMED') {
      throw new BadRequestException('Buyer has not confirmed receipt yet.');
    }

    return this.prisma.$transaction(async (tx) => {
      const finalOrder = await tx.order.update({
        where: { id: orderId },
        data: { 
          status: 'COMPLETED',
          delivery: { update: { status: 'COMPLETED' } }
        },
      });

      await tx.orderTrackingHistory.create({
        data: {
          orderId: orderId,
          status: 'COMPLETED',
          remarks: 'Hand-over confirmed by both buyer and seller. Transaction complete.',
        }
      });

      // AUTOMATED NOTIFICATIONS: Completed
      await tx.notification.create({
        data: {
          userId: order.buyerId,
          title: 'Order Completed',
          message: `Your order #${orderId} has been successfully completed. Thank you!`,
        }
      });

      return finalOrder;
    });
  }
}