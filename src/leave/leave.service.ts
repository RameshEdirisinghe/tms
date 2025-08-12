import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Leave, LeaveDocument } from './schemas/leave.schema';
import { CreateLeaveDto } from './dto/create-leave.dto';
import { UpdateLeaveDto } from './dto/update-leave.dto';
import { UpdateLeaveStatusDto } from './dto/update-leave-status.dto';
import { LeaveType } from '../common/enums/leaveType.enum';
import { LeaveStatus } from '../common/enums/LeaveStatus.enum';

@Injectable()
export class LeaveService {
  constructor(
    @InjectModel(Leave.name) private leaveModel: Model<LeaveDocument>,
  ) {}

  async create(dto: CreateLeaveDto): Promise<Leave> {
    return this.leaveModel.create(dto);
  }

  async findAll(): Promise<Leave[]> {
    return this.leaveModel
      .find()
      .populate('userId', '_id userId email fullName');
  }

  async findByUser(userId: string): Promise<Leave[]> {
    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }
    return this.leaveModel.find({ userId });
  }

  async update(id: string, dto: UpdateLeaveDto): Promise<Leave> {
    if (!Types.ObjectId.isValid(id) || !Types.ObjectId.isValid(dto.userId)) {
      throw new BadRequestException('Invalid ID');
    }

    const leave = await this.leaveModel.findById(id);
    if (!leave) throw new NotFoundException('Leave not found');

    if (!new Types.ObjectId(leave.userId).equals(dto.userId)) {
      throw new BadRequestException("You can only update your own leave");
    }

    if (leave.leaveStatus !== LeaveStatus.PENDING) {
      throw new BadRequestException('Only pending leaves can be updated');
    }

    const updated = await this.leaveModel
      .findByIdAndUpdate(id, dto, { new: true })
      .populate('userId', '_id userId email fullName');

    if (!updated) throw new NotFoundException('Leave not found during update');

    return updated;
  }

  async updateStatus(id: string, dto: UpdateLeaveStatusDto): Promise<Leave> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid leave ID');
    }

    const leave = await this.leaveModel.findById(id).populate('userId', '_id userId email fullName');
    if (!leave) throw new NotFoundException('Leave not found');


    leave.leaveStatus = dto.leaveStatus;
    return leave.save();
  }

  async withdrawLeave(id: string, userId: string): Promise<Leave> {
    if (!Types.ObjectId.isValid(id) || !Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid ID');
    }

    const leave = await this.leaveModel.findById(id).populate('userId', '_id userId email fullName');
    if (!leave) throw new NotFoundException('Leave not found');

    if (!new Types.ObjectId(leave.userId).equals(userId)) {
      throw new BadRequestException("Cannot withdraw someone else's leave");
    }

    if (leave.leaveStatus === LeaveStatus.WITHDRAWN) {
      throw new BadRequestException('Leave already withdrawn');
    }

    const now = new Date();
    if (leave.dateFrom <= now) {
      throw new BadRequestException('Cannot withdraw leave that has already started');
    }

    leave.leaveStatus = LeaveStatus.WITHDRAWN;

    return leave.save();
  }
}
