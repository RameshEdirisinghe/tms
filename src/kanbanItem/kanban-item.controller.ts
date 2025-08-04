import {
  Controller,
  Post,
  Get,
  Patch,
  Param,
  Body,
  Delete,
  Req,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { KanbanItemService } from './kanban-item.service';
import { CreateKanbanItemDto } from './dto/create-kanban-item.dto';
import { UpdateKanbanItemDto } from './dto/update-kanban-item.dto';
import { ChangeStatusDto } from './dto/change-status.dto';

@Controller('kanban-items')
@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
export class KanbanItemController {
  constructor(private readonly service: KanbanItemService) {}

  @Post()
  create(@Body() dto: CreateKanbanItemDto) {
    return this.service.create(dto);
  }

  @Get('/:id')
  findOne(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Get('team/:teamId')
  findAllByTeam(@Param('teamId') teamId: string) {
    return this.service.findByTeam(teamId);
  }

  @Patch('assign/:id')
  assignMembers(
    @Param('id') id: string,
    @Body('assignedTo') assignedTo: string[],
  ) {
    return this.service.assignMembers(id, assignedTo);
  }

  @Patch('status/:id')
  async changeStatus(
    @Param('id') id: string,
    @Body() changeStatusDto: ChangeStatusDto,
  ) {
    const { status, changerId } = changeStatusDto;
    return this.service.changeStatus(id, status, changerId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateKanbanItemDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  softDelete(@Param('id') id: string) {
    return this.service.softDelete(id);
  }
}
