import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SendMessageDto {
  @ApiProperty({ example: 1, description: 'The ID of the user receiving the message' })
  @IsNumber()
  @IsNotEmpty()
  receiverId: number;

  @ApiProperty({ example: 'Hello, is this item still available?', description: 'The message content' })
  @IsString()
  @IsNotEmpty()
  content: string;
}