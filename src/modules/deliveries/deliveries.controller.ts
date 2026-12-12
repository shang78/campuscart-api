import { Controller, Patch, Param, UseGuards } from '@nestjs/common';
import { DeliveriesService } from './deliveries.service';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Deliveries')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('deliveries')
export class DeliveriesController {
  constructor(private readonly deliveriesService: DeliveriesService) {}

  @Patch(':orderId/ready')
  markReady(@Param('orderId') orderId: string, @CurrentUser() user: AuthUser) {
    return this.deliveriesService.markReadyForPickup(+orderId, user);
  }

  @Patch(':orderId/confirm-buyer')
  confirmBuyer(@Param('orderId') orderId: string, @CurrentUser() user: AuthUser) {
    return this.deliveriesService.confirmPickup(+orderId, user);
  }

  @Patch(':orderId/confirm-seller')
  confirmSeller(@Param('orderId') orderId: string, @CurrentUser() user: AuthUser) {
    return this.deliveriesService.confirmHandover(+orderId, user);
  }
}