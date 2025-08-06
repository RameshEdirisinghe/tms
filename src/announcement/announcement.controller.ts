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
import { AnnouncementService } from './announcement.service';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';
import { RolesGuard } from '../auth/guards/roles.guard';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/enums/role.enum';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('announcements')
export class AnnouncementController {
  constructor(private readonly service: AnnouncementService) {}

  @Post()
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  create(@Body() dto: CreateAnnouncementDto) {
    return this.service.create(dto);
  }

  @Get()
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  findAll() {
    return this.service.findAll();
  }

  @Get('by-team/:teamId')
  @Roles(UserRole.User)
  findAllByTeamId(@Param('teamId') teamId: string) {
    return this.service.findAllAnnouncementsByTeamId(teamId);
  }

  @Patch(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  update(@Param('id') id: string, @Body() dto: UpdateAnnouncementDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  softDelete(@Param('id') id: string) {
    return this.service.softDelete(id);
  }
}
