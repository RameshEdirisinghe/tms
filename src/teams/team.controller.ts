import { Controller, Post, Body, Get, Param, Patch, Delete } from '@nestjs/common';
import { TeamService } from './team.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

@Controller('teams')
export class TeamController {
  constructor(private readonly teamService: TeamService) {}

  @Post()
  create(@Body() dto: CreateTeamDto) {
    return this.teamService.create(dto);
  }

  @Get()
  findAll() {
    return this.teamService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.teamService.findById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTeamDto) {
    return this.teamService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.teamService.remove(id);
  }

  // Members
  @Patch(':id/add-member/:memberId')
  addMember(@Param('id') id: string, @Param('memberId') memberId: string) {
    return this.teamService.addMember(id, memberId);
  }

  @Patch(':id/remove-member/:memberId')
  removeMember(@Param('id') id: string, @Param('memberId') memberId: string) {
    return this.teamService.removeMember(id, memberId);
  }

  // Supervisor
  @Patch(':id/assign-supervisor/:supervisorId')
  assignSupervisor(@Param('id') id: string, @Param('supervisorId') supervisorId: string) {
    return this.teamService.assignSupervisor(id, supervisorId);
  }

  @Patch(':id/remove-supervisor')
  removeSupervisor(@Param('id') id: string) {
    return this.teamService.removeSupervisor(id);
  }

  // Project
  @Patch(':id/assign-project/:projectId')
  assignProject(@Param('id') id: string, @Param('projectId') projectId: string) {
    return this.teamService.assignProject(id, projectId);
  }

  @Patch(':id/remove-project')
  removeProject(@Param('id') id: string) {
    return this.teamService.removeProject(id);
  }
}
