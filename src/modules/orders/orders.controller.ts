import { Controller, Post, UseGuards, Get, Patch, Param, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { CheckoutDto } from './dto/checkout.dto';
import { CancelOrderDto } from './dto/cancel-order.dto'; // <-- Import added

@ApiTags('Orders')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post('checkout')
  checkout(@CurrentUser() user: AuthUser, @Body() dto: CheckoutDto) {
    return this.ordersService.checkout(user);
  }

  @Get('my-orders')
  getMyOrders(@CurrentUser() user: AuthUser) {
    return this.ordersService.getUserOrders(user.userId);
  }

  @Get('store-orders')
  getStoreOrders(@CurrentUser() user: AuthUser) {
    return this.ordersService.getStoreOrders(user.userId);
  }

  @Patch(':id/cancel')
  cancelOrder(
    @Param('id') id: string, 
    @CurrentUser() user: AuthUser,
    @Body() dto: CancelOrderDto // <-- Updated to use the DTO
  ) {
    return this.ordersService.cancelOrder(+id, user, dto.reason); // <-- Passes dto.reason
  }

  @Get(':id/tracking')
  getTracking(@Param('id') id: string) {
    return this.ordersService.getOrderTracking(+id);
  }
}