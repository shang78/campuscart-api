import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
  }

  async sendVerificationEmail(email: string, token: string) {
    const url = `${process.env.APP_URL}/auth/verify-email?token=${token}`;
    
    await this.transporter.sendMail({
      from: `"CampusCart" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Verify your CampusCart Account',
      html: `<b>Welcome to CampusCart!</b><p>Please click <a href="${url}">here</a> to verify your email address.</p>`,
    });
  }
}