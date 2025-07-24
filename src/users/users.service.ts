import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { GetUserDto } from './dto/get-user.dto';
import { User, UserDocument } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  private async generateCustomUserId(): Promise<string> {
    const lastUser = await this.userModel
      .findOne()
      .sort({ createdAt: -1 })
      .exec();
    const lastNumber = lastUser?.userId?.match(/\d+/)?.[0];
    const newNumber = lastNumber ? Number(lastNumber) + 1 : 1;
    return 'RSEM' + newNumber.toString().padStart(4, '0');
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email, isDeleted: false });
  }

  async create(createUserDto: CreateUserDto): Promise<GetUserDto> {
    const existing = await this.userModel.findOne({
      email: createUserDto.email,
    });
    if (existing) throw new ConflictException('Email already exists');

    const userId = await this.generateCustomUserId();
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const createdUser = new this.userModel({
      ...createUserDto,
      passwordHash: hashedPassword,
      userId,
      isTeamLeader: createUserDto.isTeamLeader || false,
      isDeleted: false,
      availableLeaves: 23,
      userRole: createUserDto.userRole || 'User',
    });

    const saved = await createdUser.save();
    return this.toGetUserDto(saved);
  }

  async getAll(): Promise<GetUserDto[]> {
    const users = await this.userModel.find({ isDeleted: false }).exec();
    return users.map((user) => this.toGetUserDto(user));
  }

  async findByUserId(userId: string): Promise<GetUserDto> {
    let user = await this.userModel.findOne({ userId, isDeleted: false });
    if (!user) {
      user = await this.userModel.findOne({ _id: userId, isDeleted: false });
    }
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.toGetUserDto(user);
  }

  async update(
    userId: string,
    updateData: Partial<CreateUserDto>,
  ): Promise<GetUserDto> {
    if (updateData.password) {
      updateData['passwordHash'] = await bcrypt.hash(updateData.password, 10);
      delete updateData.password;
    }

    let updated = await this.userModel.findOneAndUpdate(
      { userId, isDeleted: false },
      { ...updateData, updatedAt: new Date() },
      { new: true },
    );

    if (!updated) {
      updated = await this.userModel.findOneAndUpdate(
        { _id: userId, isDeleted: false },
        { ...updateData, updatedAt: new Date() },
        { new: true },
      );
    }

    if (!updated) {
      throw new NotFoundException('User not found to update');
    }

    return this.toGetUserDto(updated);
  }

  async softDelete(userId: string): Promise<{ message: string }> {
    const result = await this.userModel.findOneAndUpdate(
      { userId },
      { isDeleted: true, updatedAt: new Date() },
      { new: true },
    );

    if (!result) throw new NotFoundException('User not found to delete');

    return { message: `User ${userId} has been soft deleted.` };
  }

  async reactivateUser(userId: string): Promise<{ message: string }> {
    const updated = await this.userModel.findOneAndUpdate(
      { userId, isDeleted: true },
      { isDeleted: false, updatedAt: new Date() },
      { new: true },
    );

    if (!updated)
      throw new NotFoundException('Deleted user not found to reactivate');

    return { message: `User ${userId} has been reactivated.` };
  }

  async getDeletedUsers(): Promise<GetUserDto[]> {
    const users = await this.userModel.find({ isDeleted: true }).exec();
    return users.map((user) => this.toGetUserDto(user));
  }

  private toGetUserDto(user: UserDocument): GetUserDto {
    return {
      _id: user.id.toString(),
      userId: user.userId,
      email: user.email,
      fullName: user.fullName,
      jobRole: user.jobRole,
      university: user.university,
      position: user.position,
      teamId: user.teamId,
      isTeamLeader: user.isTeamLeader,
      isDeleted: user.isDeleted,
      profilePic: user.profilePic,
      contactNumber: user.contactNumber,
      availableLeaves: user.availableLeaves,
      userRole: user.userRole,
    };
  }
}
