import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum PaymentMethod {
  CASH = 'CASH',
  GATEWAY = 'GATEWAY',
}

export class CreatePaymentDto {
  @ApiProperty()
  @IsNotEmpty()
  orderId: number;

  @ApiProperty({ enum: PaymentMethod })
  @IsEnum(PaymentMethod)
  method: PaymentMethod;

  @ApiProperty({ example: '4111-1111-1111-1111', description: 'Fake card number or e-wallet reference' })
  @IsString()
  @IsOptional()
  paymentDetails?: string; // E.g., Fake card number
}