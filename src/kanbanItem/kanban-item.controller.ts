import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { KanbanItemService } from './kanban-item.service';
import { CreateKanbanItemDto } from './dto/create-kanban-item.dto';
import { UpdateKanbanItemDto } from './dto/update-kanban-item.dto';
import { AssignMembersDto } from './dto/assign-members.dto';
import { ChangeStatusDto } from './dto/change-status.dto';

@Controller('kanban-items')
export class KanbanItemController {
  constructor(private readonly kanbanItemService: KanbanItemService) {}

  @Post()
  create(@Body() createDto: CreateKanbanItemDto) {
    return this.kanbanItemService.create(createDto);
  }

  @Get('team/:teamId')
  findByTeam(@Param('teamId') teamId: string) {
    return this.kanbanItemService.findByTeam(teamId);
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.kanbanItemService.findById(id);
  }

  @Patch(':id/assign')
  assignMembers(
    @Param('id') id: string,
    @Body() assignDto: AssignMembersDto,
  ) {
    return this.kanbanItemService.assignMembers(id, assignDto.assignedTo);
  }

  @Patch(':id/status')
  changeStatus(
    @Param('id') id: string,
    @Body() changeStatusDto: ChangeStatusDto,
  ) {
    const { status, changerId } = changeStatusDto;
    return this.kanbanItemService.changeStatus(id, status, changerId);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateDto: UpdateKanbanItemDto,
  ) {
    return this.kanbanItemService.update(id, updateDto);
  }

  @Delete(':id')
  softDelete(@Param('id') id: string) {
    return this.kanbanItemService.softDelete(id);
  }
}
