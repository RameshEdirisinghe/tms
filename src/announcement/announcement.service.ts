import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Announcement, AnnouncementDocument } from './schemas/announcement.schema';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';

@Injectable()
export class AnnouncementService {
  constructor(
    @InjectModel(Announcement.name)
    private readonly announcementModel: Model<AnnouncementDocument>,
  ) {}

  async create(dto: CreateAnnouncementDto): Promise<Announcement> {
    const announcement = new this.announcementModel(dto);
    return announcement.save();
  }

  async findAll(): Promise<Announcement[]> {
    return this.announcementModel.find({ isDeleted: false }).sort({ createdAt: -1 }).exec();
  }

  async findAllAnnouncementsByTeamId(teamId: string) {
    return this.announcementModel.find({
      isDeleted: false,
      $or: [
        { toWhom: 'All Members' },
        { toWhom: 'Teams', teams: teamId }
      ]
    }).sort({ createdAt: -1 });
  }

  async update(id: string, dto: UpdateAnnouncementDto): Promise<Announcement> {
    const announcement = await this.announcementModel.findByIdAndUpdate(id, dto, { new: true });
    if (!announcement) throw new NotFoundException('Announcement not found');
    return announcement;
  }

  async softDelete(id: string): Promise<{ message: string }> {
    const announcement = await this.announcementModel.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true },
    );
    if (!announcement) throw new NotFoundException('Announcement not found');
    return { message: 'Announcement soft-deleted successfully' };
  }
}
