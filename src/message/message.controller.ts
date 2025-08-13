import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { MessageService } from './message.service';
import { CreateMessageDto } from './dto/create-message.dto.ts,';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/enums/role.enum';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('messages')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Post()
  @Roles(UserRole.User)
  create(@Body() dto: CreateMessageDto) {
    return this.messageService.create(dto);
  }

  @Get('chat/:chatId')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.Admin,
    UserRole.Supervisor,
    UserRole.User,
  )
  findByChat(@Param('chatId') chatId: string) {
    return this.messageService.findByChat(chatId);
  }

  @Patch(':id/read')
  @Roles(UserRole.User)
  markAsRead(@Param('id') id: string, @Body('userId') userId: string) {
    return this.messageService.markAsRead(id, userId);
  }

  @Delete(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  delete(@Param('id') id: string) {
    return this.messageService.delete(id);
  }
}