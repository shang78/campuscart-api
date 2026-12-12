import { IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePayoutDto {
  @ApiProperty({ example: 1, description: 'The ID of the store receiving the payout' })
  @IsNumber()
  @IsNotEmpty()
  storeId: number;

  @ApiProperty({ example: 5000, description: 'The payout amount' })
  @IsNumber()
  @IsNotEmpty()
  amount: number;
}