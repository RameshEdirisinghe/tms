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
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('activity-logs')
export class ActivityLogController {
  constructor(private readonly activityLogService: ActivityLogService) {}

  @Post()
  @Roles(UserRole.User)
  createActivityLog(@Body() createDto: CreateActivityLogDto) {
    return this.activityLogService.create(createDto);
  }

  @Get('user/:userId')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Admin,
    UserRole.Moderator,
    UserRole.Supervisor,
    UserRole.User,
    UserRole.UniversityCoordinator,
  )
  getActivityLogsByUserId(@Param('userId') userId: string) {
    return this.activityLogService.findByUserId(userId);
  }

  @Patch(':id')
  @Roles(UserRole.User)
  updateActivityLog(
    @Param('id') id: string,
    @Body() updateDto: UpdateActivityLogDto,
  ) {
    return this.activityLogService.update(id, updateDto);
  }
}
