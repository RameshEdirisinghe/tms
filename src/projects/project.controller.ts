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
import { ProjectService } from './project.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { AuthGuard } from '@nestjs/passport';
import { UserRole } from '../common/enums/role.enum';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Post()
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  create(@Body() dto: CreateProjectDto) {
    return this.projectService.create(dto);
  }

  @Get()
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.Admin,
    UserRole.Supervisor,
    UserRole.User,
  )
  findAll() {
    return this.projectService.findAll();
  }

  @Get(':id')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.Admin,
    UserRole.Supervisor,
    UserRole.User,
  )
  findOne(@Param('id') id: string) {
    return this.projectService.findOne(id);
  }

  @Get('team/:teamId')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.Admin,
    UserRole.Supervisor,
    UserRole.User,
  )
  findByTeam(@Param('teamId') teamId: string) {
    return this.projectService.findByTeam(teamId);
  }

  @Patch(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  update(@Param('id') id: string, @Body() dto: UpdateProjectDto) {
    return this.projectService.update(id, dto);
  }

  @Patch(':id/teams')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  addTeams(@Param('id') projectId: string, @Body('teamIds') teamIds: string[]) {
    return this.projectService.addTeamsToProject(projectId, teamIds);
  }

  @Patch(':projectId/remove-team')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  async removeTeamFromProject(
    @Param('projectId') projectId: string,
    @Body('teamId') teamId: string,
  ) {
    return this.projectService.removeTeamFromProject(projectId, teamId);
  }

  @Delete(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  remove(@Param('id') id: string) {
    return this.projectService.remove(id);
  }
}
