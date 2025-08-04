import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { TeamService } from './team.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/enums/role.enum';

@Controller('teams')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TeamController {
  constructor(private readonly teamService: TeamService) {}

  @Post()
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  create(@Body() dto: CreateTeamDto) {
    return this.teamService.create(dto);
  }

  @Get()
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.Admin,
    UserRole.Supervisor,
  )
  findAll() {
    return this.teamService.findAll();
  }

  @Get(':id')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.Admin,
    UserRole.Supervisor,
  )
  findOne(@Param('id') id: string) {
    return this.teamService.findOne(id);
  }

  @Patch(':id/supervisor')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  assignSupervisor(
    @Param('id') id: string,
    @Body() body: { supervisorId: string },
  ) {
    return this.teamService.assignSupervisor(id, body.supervisorId);
  }

  @Delete(':id/supervisor')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  removeSupervisor(@Param('id') id: string) {
    return this.teamService.assignSupervisor(id, null);
  }

  @Patch(':id/members/add')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  addMembers(@Param('id') id: string, @Body() body: { members: string[] }) {
    return this.teamService.modifyMembers(id, body.members, 'add');
  }

  @Patch(':id/members/remove')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  removeMembers(@Param('id') id: string, @Body() body: { members: string[] }) {
    return this.teamService.modifyMembers(id, body.members, 'remove');
  }

  @Delete(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  deactivate(@Param('id') id: string) {
    return this.teamService.deactivate(id);
  }
}
