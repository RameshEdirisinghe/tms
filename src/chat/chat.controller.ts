import { ChatService } from './chat.service';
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
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/enums/role.enum';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';



@Controller('chat')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.User,
    UserRole.Supervisor,
  )
  create(@Body() dto: CreateChatDto) {
    return this.chatService.create(dto);
  }

  @Get()
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.User,
    UserRole.Supervisor,
    UserRole.Admin,
  )
  findAll() {
    return this.chatService.findAll();
  }

  @Get(':id')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.User,
    UserRole.Admin,
    UserRole.Supervisor,
  )
  findOne(@Param('id') id: string) {
    return this.chatService.findOne(id);
  }

  @Get('/team/:teamId')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.User,
    UserRole.Admin,
    UserRole.Supervisor,
  )
  findTeamChat(@Param('teamId') teamId: string) {
    return this.chatService.findTeamChat(teamId);
  }

  @Get('/admin/:userId')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.User,
    UserRole.Supervisor,
  )
  findAdminChat(@Param('userId') userId: string) {
    return this.chatService.findAdminChat(userId);
  }

  @Patch(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  update(@Param('id') id: string, @Body() dto: UpdateChatDto) {
    return this.chatService.update(id, dto);
  }

  @Delete(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  remove(@Param('id') id: string) {
    return this.chatService.remove(id);
  }

}