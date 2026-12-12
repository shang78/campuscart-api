import { Injectable, BadRequestException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Role } from '../../generated/prisma/client';
import { MailService } from './mail.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private mailService: MailService,
  ) {}

  async register(dto: RegisterDto) {
    const domain = dto.email.split('@')[1];
    const campus = await this.prisma.campus.findUnique({
      where: { emailDomain: domain },
    });

    if (!campus) {
      throw new BadRequestException('You must use a valid campus email address.');
    }

    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existingUser) {
      throw new BadRequestException('Email is already registered.');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const verificationToken = crypto.randomBytes(32).toString('hex');

    const user = await this.prisma.user.create({
      data: {
        ...dto,
        password: hashedPassword,
        campusId: campus.id,
        role: Role.BUYER,
        verificationToken: verificationToken,
        isVerified: false, 
      },
    });

    await this.mailService.sendVerificationEmail(user.email, verificationToken);

    return { 
      message: 'Registration successful. Please check your email to verify your account.' 
    };
  }

  async verifyEmail(token: string) {
    const user = await this.prisma.user.findFirst({
      where: { verificationToken: token },
    });

    if (!user) {
      throw new BadRequestException('Invalid or expired verification token.');
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        isVerified: true,
        verificationToken: null,
      },
    });

    return { message: 'Email successfully verified! You can now log in.' };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Invalid credentials');

    if (!user.isVerified) {
      throw new UnauthorizedException('Please verify your email address before logging in.');
    }

    const payload = { sub: user.id, role: user.role, campusId: user.campusId };
    
    // Remove sensitive info before sending back
    const { password, verificationToken, ...result } = user;

    return {
      access_token: this.jwtService.sign(payload),
      user: result, // <-- Now sends the full profile object
    };
  }

  // NEW: Fetch full profile for the frontend
  async getProfile(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) throw new NotFoundException('User not found');
    
    const { password, verificationToken, ...result } = user;
    return result;
  }
}