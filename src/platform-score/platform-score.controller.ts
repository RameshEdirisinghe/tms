import { Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { PlatformScoreService } from './platform-score.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/enums/role.enum';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('platform-score')
export class PlatformScoreController {
  constructor(private readonly service: PlatformScoreService) {}

  @Get(':userId')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Admin,
    UserRole.Moderator,
    UserRole.Supervisor,
    UserRole.User,
    UserRole.UniversityCoordinator,
  )
  getAllByUser(@Param('userId') userId: string) {
    return this.service.getByUser(userId);
  }
}
