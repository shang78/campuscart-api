import { Injectable, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { AuthUser } from '../../common/decorators/current-user.decorator';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async createReview(user: AuthUser, dto: CreateReviewDto) {
    const orderItem = await this.prisma.orderItem.findUnique({
      where: { id: dto.orderItemId },
      include: { order: true },
    });

    if (!orderItem) throw new BadRequestException('Order item not found');
    if (orderItem.order.buyerId !== user.userId) throw new ForbiddenException('Not your order');
    
    if (orderItem.order.status !== 'COMPLETED') {
      throw new BadRequestException('You can only review items from completed orders.');
    }

    const existingReview = await this.prisma.review.findUnique({
      where: { orderItemId: dto.orderItemId },
    });
    if (existingReview) throw new BadRequestException('You already reviewed this item.');

    return this.prisma.review.create({
      data: {
        orderItemId: dto.orderItemId,
        reviewerId: user.userId,
        rating: dto.rating,
        comment: dto.comment,
      },
    });
  }

  // NEW: Get Reviews for Seller
  async getStoreReviews(userId: number) {
    return this.prisma.review.findMany({
      where: { orderItem: { product: { store: { ownerId: userId } } } },
      include: { 
        reviewer: { select: { firstName: true, lastName: true } }, 
        orderItem: { include: { product: true } } 
      },
      orderBy: { createdAt: 'desc' }
    });
  }
}