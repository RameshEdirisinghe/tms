import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  NotFoundException,
} from '@nestjs/common';
import { UserService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  async getAllUsers() {
    return this.userService.getAll();
  }

  @Get('deleted')
  async getDeletedUsers() {
    return this.userService.getDeletedUsers();
  }

  @Get(':userId')
  async getUserByUserId(@Param('userId') userId: string) {
    const user = await this.userService.findByUserId(userId);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  @Patch(':userId')
  async updateUser(
    @Param('userId') userId: string,
    @Body() updateData: Partial<CreateUserDto>,
  ) {
    return this.userService.update(userId, updateData);
  }

  @Patch(':userId/reactivate')
  async reactivateUser(@Param('userId') userId: string) {
    return this.userService.reactivateUser(userId);
  }

  @Delete(':userId')
  async softDeleteUser(@Param('userId') userId: string) {
    return this.userService.softDelete(userId);
  }
}
