import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { Role } from '../../generated/prisma/client';

@Injectable()
export class StoresService {
  constructor(private prisma: PrismaService) {}

  async createStore(userId: number, dto: CreateStoreDto) {
    const existingStore = await this.prisma.store.findUnique({ where: { ownerId: userId } });
    if (existingStore) throw new BadRequestException('You already own a store.');

    const user = await this.prisma.user.findUnique({ where: { id: userId } });

    return this.prisma.$transaction(async (tx) => {
      const store = await tx.store.create({
        data: { name: dto.name, ownerId: userId, campusId: user!.campusId },
      });
      await tx.user.update({ where: { id: userId }, data: { role: Role.SELLER } });
      return store;
    });
  }

  async findAllStores() {
    return this.prisma.store.findMany({
      include: { products: true, owner: { select: { firstName: true, lastName: true } } },
    });
  }

  async updateStore(userId: number, name: string) {
    const store = await this.prisma.store.findUnique({ where: { ownerId: userId } });
    if (!store) throw new NotFoundException('Store not found');
    return this.prisma.store.update({ where: { id: store.id }, data: { name } });
  }

  // --- NEW: Seller Applications ---
  async applyForSeller(userId: number, reason: string) {
    const existing = await this.prisma.sellerApplication.findUnique({ where: { userId } });
    if (existing) throw new BadRequestException('You already applied.');
    return this.prisma.sellerApplication.create({ data: { userId, reason } });
  }

  async getApplications() {
    return this.prisma.sellerApplication.findMany({
      include: { user: { select: { firstName: true, lastName: true, email: true } } }
    });
  }

  async approveSeller(applicationId: number) {
    const app = await this.prisma.sellerApplication.findUnique({ where: { id: applicationId } });
    if (!app || app.status !== 'PENDING') throw new BadRequestException('Invalid application');

    return this.prisma.$transaction(async (tx) => {
      await tx.sellerApplication.update({ where: { id: applicationId }, data: { status: 'APPROVED' } });
      await tx.user.update({ where: { id: app.userId }, data: { role: 'SELLER' } });
      return { message: 'Seller approved' };
    });
  }

  // --- NEW: Payouts ---
  async getPayouts(userId: number) {
    const store = await this.prisma.store.findUnique({ where: { ownerId: userId } });
    if (!store) throw new NotFoundException('Store not found');
    return this.prisma.payout.findMany({ where: { storeId: store.id }, orderBy: { createdAt: 'desc' } });
  }

  async createPayout(storeId: number, amount: number) {
    return this.prisma.payout.create({ data: { storeId, amount } });
  }
}