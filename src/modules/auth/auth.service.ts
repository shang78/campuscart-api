import { Injectable, BadRequestException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Role } from '../../generated/prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    // 1. POLICY CHECK: Enforce school email domain
    const domain = dto.email.split('@')[1];
    const campus = await this.prisma.campus.findUnique({
      where: { emailDomain: domain },
    });

    if (!campus) {
      throw new BadRequestException('You must use a valid campus email address.');
    }

    // 2. Check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existingUser) {
      throw new BadRequestException('Email is already registered.');
    }

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    // 4. Create user (Auto-verified)
    const user = await this.prisma.user.create({
      data: {
        ...dto,
        password: hashedPassword,
        campusId: campus.id,
        role: Role.BUYER,
        isVerified: true, // <--- Automatically verified!
      },
    });

    // Remove password from return object
    const { password, ...result } = user;
    return { 
      message: 'Registration successful. You can now log in.',
      user: result 
    };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Invalid credentials');

    const payload = { sub: user.id, role: user.role, campusId: user.campusId };
    
    // Remove password from return object
    const { password, ...result } = user;

    return {
      access_token: this.jwtService.sign(payload),
      user: result, 
    };
  }

  async getProfile(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) throw new NotFoundException('User not found');
    
    const { password, ...result } = user;
    return result;
  }
}