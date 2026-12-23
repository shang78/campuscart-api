import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { ApplySellerDto } from './dto/apply-seller.dto';
import { Role, ApplicationStatus } from '../../generated/prisma/client';

@Injectable()
export class StoresService {
  constructor(private prisma: PrismaService) {}

  async createStore(userId: number, dto: CreateStoreDto) {
    const existingStore = await this.prisma.store.findUnique({
      where: { ownerId: userId },
    });
    if (existingStore) throw new BadRequestException('You already own a store.');

    const user = await this.prisma.user.findUnique({ where: { id: userId } });

    return this.prisma.$transaction(async (tx) => {
      const store = await tx.store.create({
        data: {
          name: dto.name,
          ownerId: userId,
          campusId: user!.campusId,
        },
      });
      await tx.user.update({
        where: { id: userId },
        data: { role: Role.SELLER },
      });
      return store;
    });
  }

  async findAllStores() {
    return this.prisma.store.findMany({
      include: {
        products: true,
        owner: { select: { firstName: true, lastName: true } },
      },
    });
  }

  async updateStore(userId: number, name: string) {
    const store = await this.prisma.store.findUnique({
      where: { ownerId: userId },
    });
    if (!store) throw new NotFoundException('Store not found');

    return this.prisma.store.update({
      where: { id: store.id },
      data: { name },
    });
  }

  async applyForSeller(userId: number, dto: ApplySellerDto) {
    const existing = await this.prisma.sellerApplication.findUnique({
      where: { userId },
    });
    if (existing) throw new BadRequestException('You already applied.');

    return this.prisma.sellerApplication.create({
      data: {
        userId,
        reason: dto.reason,
        storeName: dto.storeName ?? null,
      },
    });
  }

  async getApplications() {
    return this.prisma.sellerApplication.findMany({
      include: {
        user: { select: { firstName: true, lastName: true, email: true } },
      },
    });
  }

  async approveSeller(applicationId: number) {
    const app = await this.prisma.sellerApplication.findUnique({
      where: { id: applicationId },
    });
    if (!app || app.status !== ApplicationStatus.PENDING) {
      throw new BadRequestException('Invalid application');
    }

    return this.prisma.$transaction(async (tx) => {
      await tx.sellerApplication.update({
        where: { id: applicationId },
        data: { status: ApplicationStatus.APPROVED },
      });

      await tx.user.update({
        where: { id: app.userId },
        data: { role: Role.SELLER },
      });

      const existingStore = await tx.store.findUnique({
        where: { ownerId: app.userId },
      });

      if (!existingStore) {
        const user = await tx.user.findUnique({ where: { id: app.userId } });
        await tx.store.create({
          data: {
            name: app.storeName || `${user?.firstName ?? 'Student'}'s Store`,
            ownerId: app.userId,
            campusId: user!.campusId,
          },
        });
      }

      return { message: 'Seller approved' };
    });
  }

  async getPayouts(userId: number) {
    const store = await this.prisma.store.findUnique({
      where: { ownerId: userId },
    });
    if (!store) throw new NotFoundException('Store not found');

    return this.prisma.payout.findMany({
      where: { storeId: store.id },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createPayout(storeId: number, amount: number) {
    return this.prisma.payout.create({
      data: { storeId, amount },
    });
  }
}