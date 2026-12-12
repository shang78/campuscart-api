import { IsBoolean, Equals } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CheckoutDto {
  @ApiProperty({ description: 'Must be true to proceed with checkout' })
  @IsBoolean()
  @Equals(true, { message: 'You must accept the terms and privacy policy to checkout.' })
  acceptedPolicy: boolean;
}