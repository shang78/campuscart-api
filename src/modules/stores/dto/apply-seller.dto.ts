import { IsNotEmpty, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ApplySellerDto {
  @ApiProperty({ example: 'Campus Study Finds', required: false })
  @IsOptional()
  @IsString()
  storeName?: string;

  @ApiProperty({ example: 'I want to sell my old programming books.' })
  @IsNotEmpty()
  @IsString()
  reason: string;
}