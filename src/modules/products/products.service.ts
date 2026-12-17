import { Injectable, ForbiddenException, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  private readonly prohibitedKeywords = [
    'gun', 'weapon', 'knife', 'drug', 'weed', 'marijuana', 'cocaine',
    'alcohol', 'beer', 'liquor', 'vape', 'cigarette', 'tobacco',
    'gamble', 'casino', 'pirated', 'fake id',
  ];

  private validateImageUrl(imageUrl?: string) {
    if (!imageUrl) return;
    const value = imageUrl.trim().toLowerCase();

    if (
      value.startsWith('blob:') ||
      value.includes('localhost') ||
      value.includes('127.0.0.1')
    ) {
      throw new BadRequestException(
        'Invalid imageUrl: local/blob URLs are not allowed. Use a public https URL or a data:image/...;base64,... string.',
      );
    }
  }

  async createProduct(userId: number, dto: CreateProductDto) {
    const textToCheck = `${dto.name} ${dto.description || ''}`.toLowerCase();
    const foundKeyword = this.prohibitedKeywords.find((k) =>
      textToCheck.includes(k),
    );
    if (foundKeyword) {
      throw new BadRequestException(
        `Policy Violation: Prohibited keyword ("${foundKeyword}").`,
      );
    }

    this.validateImageUrl(dto.imageUrl);

    const store = await this.prisma.store.findUnique({
      where: { ownerId: userId },
    });
    if (!store) {
      throw new ForbiddenException('You must create a store first.');
    }

    return this.prisma.product.create({
      data: { ...dto, storeId: store.id },
    });
  }

  async update(id: number, userId: number, role: string, dto: UpdateProductDto) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: { store: true },
    });
    if (!product) throw new NotFoundException('Product not found');

    if (role !== 'ADMIN' && product.store.ownerId !== userId) {
      throw new ForbiddenException('You do not have permission to edit this product.');
    }

    this.validateImageUrl(dto.imageUrl);

    const textToCheck = `${dto.name ?? product.name} ${
      dto.description ?? product.description ?? ''
    }`.toLowerCase();
    const foundKeyword = this.prohibitedKeywords.find((k) =>
      textToCheck.includes(k),
    );
    if (foundKeyword) {
      throw new BadRequestException(
        `Policy Violation: Prohibited keyword ("${foundKeyword}").`,
      );
    }

    return this.prisma.product.update({
      where: { id },
      data: dto,
    });
  }

  async findAllProducts() {
    return this.prisma.product.findMany({
      include: { store: true, category: true },
    });
  }

  async findMyProducts(userId: number) {
    return this.prisma.product.findMany({
      where: { store: { ownerId: userId } },
      include: { category: true },
    });
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: { store: true, category: true, reviews: true },
    });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async remove(id: number) {
    return this.prisma.product.delete({ where: { id } });
  }

  async reportProduct(userId: number, productId: number, reason: string) {
    return this.prisma.productReport.create({
      data: { reporterId: userId, productId, reason },
    });
  }

  async getReports() {
    return this.prisma.productReport.findMany({
      include: { product: true, reporter: true },
    });
  }

  async resolveReport(reportId: number, status: 'RESOLVED' | 'DISMISSED') {
    return this.prisma.productReport.update({
      where: { id: reportId },
      data: { status },
    });
  }
}