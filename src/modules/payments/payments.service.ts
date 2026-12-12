import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePaymentDto, PaymentMethod } from './dto/create-payment.dto';
import { OrderStatus } from '../../generated/prisma/client'; // <-- Import the Enum

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async processPayment(dto: CreatePaymentDto) {
    const order = await this.prisma.order.findUnique({
      where: { id: dto.orderId },
      include: { payment: true },
    });

    if (!order) throw new NotFoundException('Order not found');
    if (order.payment) throw new BadRequestException('Order is already paid');

    // 1. Simulate Online Gateway Processing
    let paymentStatus = 'PENDING';
    
    // Tell TypeScript that this variable is the OrderStatus Enum, not a generic string
    let orderStatus: OrderStatus = OrderStatus.PENDING; 
    
    if (dto.method === PaymentMethod.GATEWAY) {
      paymentStatus = 'CONFIRMED';
      orderStatus = OrderStatus.PAID; // Using the Enum here
      
      const mockTxnId = `TXN-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
      console.log(`[Mock Gateway] Successfully processed online payment! Transaction ID: ${mockTxnId}`);
    }

    // 2. Save the payment to the database
    const payment = await this.prisma.payment.create({
      data: {
        orderId: order.id,
        amount: order.totalAmount,
        method: dto.method,
        status: paymentStatus,
      },
    });

    // 3. Update the order status
    await this.prisma.order.update({
      where: { id: order.id },
      data: { status: orderStatus }, // Now TypeScript is happy!
    });

    return {
      message: 'Payment processed successfully.',
      transaction_reference: dto.method === PaymentMethod.GATEWAY ? `TXN-${payment.id}` : 'CASH_ON_PICKUP',
      payment,
    };
  }
}