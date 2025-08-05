import { Controller, Get, Post, Body, Param, Patch } from '@nestjs/common';
import { ActivityLogService } from './activity-log.service';
import { CreateActivityLogDto } from './dto/create-activity-log.dto';
import { UpdateActivityLogDto } from './dto/update-activity-log.dto';

@Controller('activity-logs')
export class ActivityLogController {
  constructor(private readonly service: ActivityLogService) {}

  @Post()
  create(@Body() dto: CreateActivityLogDto) {
    return this.service.create(dto);
  }

  @Get('user/:userId')
  findByUserId(@Param('userId') userId: string) {
    return this.service.findByUserId(userId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateActivityLogDto) {
    return this.service.update(id, dto);
  }
}
