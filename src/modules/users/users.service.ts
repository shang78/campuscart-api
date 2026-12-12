import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany({
      select: { id: true, email: true, firstName: true, lastName: true, role: true, campusId: true, isVerified: true },
    });
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: { id: true, email: true, firstName: true, lastName: true, role: true },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async remove(id: number) {
    return this.prisma.user.delete({ where: { id } });
  }

  async updateProfile(id: number, data: { firstName?: string, lastName?: string }) {
    return this.prisma.user.update({ where: { id }, data, select: { id: true, firstName: true, lastName: true } });
  }

  // --- NEW: Notifications ---
  async getNotifications(userId: number) {
    return this.prisma.notification.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
  }

  async markNotificationRead(id: number) {
    return this.prisma.notification.update({ where: { id }, data: { isRead: true } });
  }
}