import { DocsService } from './docs.service';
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
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/enums/role.enum';
import { CreateDocsDto } from './dto/create-docs.dto';
import { UpdateDocsDto } from './dto/update-docs.dto';

@Controller('docs')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DocsController {
  constructor(private readonly docsService: DocsService) {}

  @Post()
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.User,
    UserRole.Supervisor,
  )
  create(@Body() dto: CreateDocsDto) {
    return this.docsService.create(dto);
  }

  @Get()
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.User,
    UserRole.Supervisor,
    UserRole.Admin,
  )
  findAll() {
    return this.docsService.findAll();
  }

  @Get(':id')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.User,
    UserRole.Supervisor,
    UserRole.Admin,
  )
  findOne(@Param('id') id: string) {
    return this.docsService.findOne(id);
  }

  @Get('/receive/:id')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.User,
    UserRole.Supervisor,
  )
  findByReceiveId(@Param('id') id: string) {
    return this.docsService.findReceiveId(id);
  }

  @Patch(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  update(@Param('id') id: string, @Body() dto: UpdateDocsDto) {
    return this.docsService.update(id, dto);
  }

  @Delete(':id')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  remove(@Param('id') id: string) {
    return this.docsService.remove(id);
  }
}