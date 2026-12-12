import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { SendMessageDto } from './dto/send-message.dto'; // <-- Import added

@ApiTags('Messages')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  // --- UPDATED ROUTE ---
  @Post()
  sendMessage(@CurrentUser() user: AuthUser, @Body() dto: SendMessageDto) {
    return this.messagesService.sendMessage(user.userId, dto.receiverId, dto.content);
  }

  @Get(':otherId')
  getConversation(@CurrentUser() user: AuthUser, @Param('otherId') otherId: string) {
    return this.messagesService.getConversation(user.userId, +otherId);
  }
}