import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(@InjectModel('User') private userModel: Model<any>) {}

  async create(createUserDto: CreateUserDto) {
    const hashed = await bcrypt.hash(createUserDto.password, 10);
    const created = new this.userModel({
      ...createUserDto,
      passwordHash: hashed,
    });
    return created.save();
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email, isDeleted: false });
  }

  async findAll() {
    return this.userModel.find({ isDeleted: false });
  }
}
