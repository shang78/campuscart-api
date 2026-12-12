import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateReportDto {
  @ApiProperty({ example: 1, description: 'The ID of the product being reported' })
  @IsNumber()
  @IsNotEmpty()
  productId: number;

  @ApiProperty({ example: 'This product is a scam.', description: 'The reason for reporting' })
  @IsNotEmpty()
  @IsString()
  reason: string;
}