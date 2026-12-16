import { IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ResendCodeDto {
  @ApiProperty({ example: 'student@carsu.edu.ph' })
  @IsEmail()
  email: string;
}