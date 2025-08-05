import { ChatService } from './chat.service';
import {
  Body,
  Controller, Delete,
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
  create(@Body() dto: CreateChatDto) {}

  @Get()
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.User,
    UserRole.Supervisor,
    UserRole.Admin,
  )
  findAll() {}

  @Get(':id')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.User,
    UserRole.Admin,
    UserRole.Supervisor,
  )
  findOne(@Param('id') id: string) {}

  @Get('/team/:id')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.User,
    UserRole.Admin,
    UserRole.Supervisor)
  findTeamChat(@Param('id') id: string) {}

  @Patch(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  update(@Param('id') id: string, @Body() dto: UpdateChatDto) {}

  @Delete(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  remove(@Param('id') id: string) {}

}