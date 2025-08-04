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
import { UserRole } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller('projects')
@UseGuards(JwtAuthGuard, RolesGuard)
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
  )
  findOne(@Param('id') id: string) {
    return this.projectService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  update(@Param('id') id: string, @Body() dto: UpdateProjectDto) {
    return this.projectService.update(id, dto);
  }

  @Delete(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  remove(@Param('id') id: string) {
    return this.projectService.remove(id);
  }
}
