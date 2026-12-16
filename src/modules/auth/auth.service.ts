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

  private generateCode() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  private async sendVerificationEmail(email: string, code: string) {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM || 'CampusCart <onboarding@resend.dev>';

    if (!apiKey) {
      console.log(`Verification code for ${email}: ${code}`);
      return;
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: email,
        subject: 'Your CampusCart Verification Code',
        html: `<p>Your 6-digit verification code is: <strong>${code}</strong></p><p>This code expires in 15 minutes.</p>`,
      }),
    });

    if (!res.ok) {
      console.error('Email send failed:', await res.text());
      console.log(`Verification code for ${email}: ${code}`);
    }
  }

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
    const code = this.generateCode();
    const expires = new Date(Date.now() + 15 * 60 * 1000);

    const user = await this.prisma.user.create({
      data: {
        ...dto,
        password: hashedPassword,
        campusId: campus.id,
        role: Role.BUYER,
        isVerified: false,
        verificationCode: code,
        verificationCodeExpires: expires,
      },
    });

    await this.sendVerificationEmail(user.email, code);

    return {
      message: 'Registration successful. Please check your email for the 6-digit verification code.',
    };
  }

  async verifyCode(email: string, code: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new NotFoundException('User not found');
    if (user.isVerified) throw new BadRequestException('User is already verified.');
    if (!user.verificationCode || user.verificationCode !== code) {
      throw new BadRequestException('Invalid verification code.');
    }
    if (!user.verificationCodeExpires || new Date() > user.verificationCodeExpires) {
      throw new BadRequestException('Verification code has expired.');
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        isVerified: true,
        verificationCode: null,
        verificationCodeExpires: null,
      },
    });

    return { message: 'Email verified successfully! You can now log in.' };
  }

  async resendCode(email: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new NotFoundException('User not found');
    if (user.isVerified) throw new BadRequestException('User is already verified.');

    const code = this.generateCode();
    const expires = new Date(Date.now() + 15 * 60 * 1000);

    await this.prisma.user.update({
      where: { id: user.id },
      data: { verificationCode: code, verificationCodeExpires: expires },
    });

    await this.sendVerificationEmail(user.email, code);

    return { message: 'A new verification code has been sent to your email.' };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Invalid credentials');

    if (!user.isVerified) {
      throw new UnauthorizedException('Please verify your email address before logging in.');
    }

    const payload = { sub: user.id, role: user.role, campusId: user.campusId };
    const { password, verificationCode, verificationCodeExpires, ...result } = user;

    return {
      access_token: this.jwtService.sign(payload),
      user: result,
    };
  }

  async getProfile(userId: number) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    const { password, verificationCode, verificationCodeExpires, ...result } = user;
    return result;
  }
}