import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { PlatformScore } from './schemas/platform-score.schema';
import { Model } from 'mongoose';
import * as moment from 'moment-timezone';

@Injectable()
export class PlatformScoreService {
  constructor(
    @InjectModel(PlatformScore.name)
    private readonly model: Model<PlatformScore>,
  ) {}

  async getByUser(userId: string) {
    return this.model.find({ userId }).sort({ date: -1 }).exec();
  }

  async getTodayScore(userId: string) {
    const todayStart = moment().startOf('day').toDate();
    const todayEnd = moment().endOf('day').toDate();

    const record = await this.model.findOne({
      userId,
      date: { $gte: todayStart, $lte: todayEnd },
    });

    if (!record) return { loggedCount: 0 };
    return {
      ...record.toObject(),
      loggedCount: Math.min(record.loggedCount, 4),
    };
  }

  async increaseScore(userId: string) {
    const now = moment().tz('Asia/Colombo');
    const start = now.clone().set({ hour: 8, minute: 45 });
    const end = now.clone().set({ hour: 17, minute: 15 });

    if (now.isBefore(start) || now.isAfter(end)) {
      return { message: 'Outside scoring time' };
    }

    const todayStart = now.clone().startOf('day').toDate();
    const todayEnd = now.clone().endOf('day').toDate();

    const today = await this.model.findOne({
      userId,
      date: { $gte: todayStart, $lte: todayEnd },
    });

    if (today) {
      const lastUpdate = today.updatedAt ? moment(today.updatedAt) : moment(today.date);

      const hoursSinceLastUpdate = now.diff(lastUpdate, 'hours', true);

      if (hoursSinceLastUpdate < 1) {
        return { message: 'Score recently updated, wait before increasing again' };
      }

      today.loggedCount = Math.min(today.loggedCount + 1, 4);
      await today.save();
      return today;
    } else {
      const newRecord = new this.model({
        userId,
        date: now.toDate(),
        loggedCount: 1,
      });
      return newRecord.save();
    }
  }

}
