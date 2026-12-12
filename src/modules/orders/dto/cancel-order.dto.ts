import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CancelOrderDto {
  @ApiProperty({ example: 'I changed my mind', description: 'Reason for cancelling the order' })
  @IsNotEmpty()
  @IsString()
  reason: string;
}