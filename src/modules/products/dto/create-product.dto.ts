import { IsNotEmpty, IsNumber, IsString, Min, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty()
  @IsNumber()
  @Min(1)
  price: number;

  @ApiProperty()
  @IsNumber()
  @Min(1)
  stock: number;

  @ApiProperty()
  @IsNumber()
  categoryId: number;

  @ApiProperty({
    required: false,
    example: 'https://example.com/image.jpg',
    description: 'Public image URL or Base64 data URL (data:image/jpeg;base64,...)',
  })
  @IsString()
  @IsOptional()
  imageUrl?: string;
}