import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { LeaveService } from './leave.service';
import { CreateLeaveDto } from './dto/create-leave.dto';
import { UpdateLeaveDto } from './dto/update-leave.dto';
import { UpdateLeaveStatusDto } from './dto/update-leave-status.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../common/enums/role.enum';
import { Roles } from '../auth/decorators/roles.decorator';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('leaves')
export class LeaveController {
  constructor(private readonly leaveService: LeaveService) {}

  @Post()
  @Roles(UserRole.User)
  create(@Body() dto: CreateLeaveDto) {
    return this.leaveService.create(dto);
  }

  @Get()
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  findAll() {
    return this.leaveService.findAll();
  }

  @Get('user/:userId')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.Admin,
    UserRole.Supervisor,
    UserRole.User,
  )
  findByUser(@Param('userId') userId: string) {
    return this.leaveService.findByUser(userId);
  }

  @Patch(':id')
  @Roles(UserRole.User)
  update(@Param('id') id: string, @Body() dto: UpdateLeaveDto) {
    return this.leaveService.update(id, dto);
  }

  @Patch(':id/status')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  updateStatus(@Param('id') id: string, @Body() dto: UpdateLeaveStatusDto) {
    return this.leaveService.updateStatus(id, dto);
  }

  @Patch(':id/withdraw')
  @Roles(UserRole.User)
  withdraw(@Param('id') id: string, @Body('userId') userId: string) {
    return this.leaveService.withdrawLeave(id, userId);
  }
}
