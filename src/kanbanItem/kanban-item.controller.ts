import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { KanbanItemService } from './kanban-item.service';
import { CreateKanbanItemDto } from './dto/create-kanban-item.dto';
import { UpdateKanbanItemDto } from './dto/update-kanban-item.dto';
import { ChangeStatusDto } from './dto/change-status.dto';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/enums/role.enum';

@Controller('kanban-items')
@UseGuards(RolesGuard)
@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
export class KanbanItemController {
  constructor(private readonly service: KanbanItemService) {}

  @Post()
  @Roles(UserRole.SuperAdmin, UserRole.Moderator, UserRole.Supervisor, UserRole.User)
  create(@Body() dto: CreateKanbanItemDto) {
    return this.service.create(dto);
  }

  @Get('/:id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator, UserRole.Supervisor, UserRole.User)
  findOne(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Get('team/:teamId')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator, UserRole.Admin, UserRole.Supervisor, UserRole.User)
  findAllByTeam(@Param('teamId') teamId: string) {
    return this.service.findByTeam(teamId);
  }

  @Patch('assign/:id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator, UserRole.Supervisor, UserRole.User)
  assignMembers(
    @Param('id') id: string,
    @Body('assignedTo') assignedTo: string[],
  ) {
    return this.service.assignMembers(id, assignedTo);
  }

  @Patch('status/:id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator, UserRole.Supervisor, UserRole.User)
  async changeStatus(
    @Param('id') id: string,
    @Body() changeStatusDto: ChangeStatusDto,
  ) {
    const { status, changerId } = changeStatusDto;
    return this.service.changeStatus(id, status, changerId);
  }

  @Patch(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator, UserRole.Supervisor, UserRole.User)
  update(@Param('id') id: string, @Body() dto: UpdateKanbanItemDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  softDelete(@Param('id') id: string) {
    return this.service.softDelete(id);
  }
}
