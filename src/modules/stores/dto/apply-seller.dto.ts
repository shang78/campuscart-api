import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ApplySellerDto {
  @ApiProperty({ example: 'I want to sell my old programming books.', description: 'Reason for applying to become a seller' })
  @IsNotEmpty()
  @IsString()
  reason: string;
}