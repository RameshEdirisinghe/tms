import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ActivityLogService } from './activity-log.service';
import { CreateActivityLogDto } from './dto/create-activity-log.dto';
import { UpdateActivityLogDto } from './dto/update-activity-log.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../common/enums/role.enum';

@Controller('activity-logs')
@UseGuards(RolesGuard)
export class ActivityLogController {
  constructor(private readonly service: ActivityLogService) {}

  @Post()
  @Roles(UserRole.User)
  create(@Body() dto: CreateActivityLogDto) {
    return this.service.create(dto);
  }

  @Get('user/:userId')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.Supervisor,
    UserRole.User,
    UserRole.UniversityCoordinator,
  )
  findByUserId(@Param('userId') userId: string) {
    return this.service.findByUserId(userId);
  }

  @Patch(':id')
  @Roles(UserRole.User)
  update(@Param('id') id: string, @Body() dto: UpdateActivityLogDto) {
    return this.service.update(id, dto);
  }
}
