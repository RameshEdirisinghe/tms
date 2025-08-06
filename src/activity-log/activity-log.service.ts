import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ActivityLog } from './schemas/activity-log.schema';
import { CreateActivityLogDto } from './dto/create-activity-log.dto';
import { UpdateActivityLogDto } from './dto/update-activity-log.dto';
import { PlatformScoreService } from '../platform-score/platform-score.service';

@Injectable()
export class ActivityLogService {
  constructor(
    @InjectModel(ActivityLog.name)
    private activityLogModel: Model<ActivityLog>,
    private platformScoreService: PlatformScoreService,
  ) {}

  async create(dto: CreateActivityLogDto): Promise<ActivityLog> {
    await this.platformScoreService.increaseActivityLogScore(dto.userId, dto.tasks.length)
    return this.activityLogModel.create(dto);
  }

  findByUserId(userId: string): Promise<ActivityLog[]> {
    return this.activityLogModel.find({ userId }).exec();
  }

  async update(id: string, dto: UpdateActivityLogDto): Promise<ActivityLog> {
    const updated = await this.activityLogModel.findByIdAndUpdate(id, dto, { new: true });
    if (!updated) throw new NotFoundException('ActivityLog not found');
    if (dto.userId) {
      await this.platformScoreService.increaseActivityLogScore(dto.userId, dto.tasks?.length || 0);
    }
    return updated;
  }
}
