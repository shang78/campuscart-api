import { Controller, Post, Body, UseGuards, Get, Patch, Param } from '@nestjs/common';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { ApplySellerDto } from './dto/apply-seller.dto';
import { CreatePayoutDto } from './dto/create-payout.dto'; // <-- Import added
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../generated/prisma/client';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Stores')
@Controller('stores')
export class StoresController {
  constructor(private readonly storesService: StoresService) {}

  @Get()
  findAll() { return this.storesService.findAllStores(); }

  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateStoreDto) {
    return this.storesService.createStore(user.userId, dto);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @Patch('my-store')
  updateStore(@CurrentUser() user: AuthUser, @Body('name') name: string) {
    return this.storesService.updateStore(user.userId, name);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @Post('apply')
  apply(@CurrentUser() user: AuthUser, @Body() dto: ApplySellerDto) {
    return this.storesService.applyForSeller(user.userId, dto.reason);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @Get('applications')
  getApplications() { return this.storesService.getApplications(); }

  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @Patch('applications/:id/approve')
  approve(@Param('id') id: string) { return this.storesService.approveSeller(+id); }

  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SELLER)
  @Get('payouts')
  getPayouts(@CurrentUser() user: AuthUser) { return this.storesService.getPayouts(user.userId); }

  // --- UPDATED ROUTE ---
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @Post('payouts')
  createPayout(@Body() dto: CreatePayoutDto) { // <-- Uses DTO now
    return this.storesService.createPayout(dto.storeId, dto.amount);
  }
}