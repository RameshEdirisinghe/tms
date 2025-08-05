import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ActivityLog } from './schemas/activity-log.schema';
import { CreateActivityLogDto } from './dto/create-activity-log.dto';
import { UpdateActivityLogDto } from './dto/update-activity-log.dto';

@Injectable()
export class ActivityLogService {
  constructor(
    @InjectModel(ActivityLog.name)
    private activityLogModel: Model<ActivityLog>,
  ) {}

  async create(dto: CreateActivityLogDto): Promise<ActivityLog> {
    return this.activityLogModel.create(dto);
  }

  findByUserId(userId: string): Promise<ActivityLog[]> {
    return this.activityLogModel.find({ userId }).exec();
  }

  async update(id: string, dto: UpdateActivityLogDto): Promise<ActivityLog> {
    const updated = await this.activityLogModel.findByIdAndUpdate(id, dto, { new: true });
    if (!updated) throw new NotFoundException('ActivityLog not found');
    return updated;
  }
}
