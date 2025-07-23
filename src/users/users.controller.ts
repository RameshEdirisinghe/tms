import { Controller, Post, Body, Get, Param, Patch, Delete, NotFoundException, UseGuards, } from '@nestjs/common';
import { UserService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { UserRole } from '../common/enums/role.enum';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  async createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  async getAllUsers() {
    return this.userService.getAll();
  }

  @Get('deleted')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  async getDeletedUsers() {
    return this.userService.getDeletedUsers();
  }

  @Get(':userId')
  @Roles(
    UserRole.SuperAdmin,
    UserRole.Moderator,
    UserRole.Admin,
    UserRole.Supervisor,
  )
  async getUserByUserId(@Param('userId') userId: string) {
    const user = await this.userService.findByUserId(userId);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  @Patch(':userId')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  async updateUser(
    @Param('userId') userId: string,
    @Body() updateData: Partial<CreateUserDto>,
  ) {
    return this.userService.update(userId, updateData);
  }

  @Patch(':userId/reactivate')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  async reactivateUser(@Param('userId') userId: string) {
    return this.userService.reactivateUser(userId);
  }

  @Delete(':userId')
  @Roles(UserRole.SuperAdmin, UserRole.Moderator)
  async softDeleteUser(@Param('userId') userId: string) {
    return this.userService.softDelete(userId);
  }
}
