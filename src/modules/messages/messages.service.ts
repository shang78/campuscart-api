import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MessagesService {
  constructor(private prisma: PrismaService) {}

  async sendMessage(senderId: number, receiverId: number, content: string) {
    // Use a transaction to send the message AND create the notification
    return this.prisma.$transaction(async (tx) => {
      const message = await tx.message.create({
        data: { senderId, receiverId, content }
      });

      // AUTOMATED NOTIFICATION: New Message
      await tx.notification.create({
        data: {
          userId: receiverId,
          title: 'New Message Received',
          message: `You have a new message: "${content.substring(0, 30)}..."`,
        }
      });

      return message;
    });
  }

  async getConversation(userId: number, otherId: number) {
    return this.prisma.message.findMany({
      where: {
        OR: [
          { senderId: userId, receiverId: otherId },
          { senderId: otherId, receiverId: userId },
        ]
      },
      orderBy: { createdAt: 'asc' }
    });
  }
}