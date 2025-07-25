import { Controller, Post, Get, Patch, Delete, Param, Body } from '@nestjs/common';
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
  findOne(@Param('id') id: string) {
    return this.teamService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTeamDto) {
    return this.teamService.update(id, dto);
  }

  @Delete(':id')
  deactivate(@Param('id') id: string) {
    return this.teamService.deactivate(id);
  }

  @Patch(':id/add-member/:userId')
  addMember(@Param('id') id: string, @Param('userId') userId: string) {
    return this.teamService.addMember(id, userId);
  }

  @Patch(':id/remove-member/:userId')
  removeMember(@Param('id') id: string, @Param('userId') userId: string) {
    return this.teamService.removeMember(id, userId);
  }

  @Patch(':id/assign-supervisor/:supervisorId')
  assignSupervisor(@Param('id') id: string, @Param('supervisorId') supervisorId: string) {
    return this.teamService.assignSupervisor(id, supervisorId);
  }
}
