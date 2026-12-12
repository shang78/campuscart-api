import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CampusService {
  constructor(private prisma: PrismaService) {}

  async getCampusInfo() {
    return this.prisma.campus.findFirst(); // Since there's only one campus
  }
}
