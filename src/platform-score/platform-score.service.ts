import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { PlatformScore } from './schemas/platform-score.schema';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class PlatformScoreService {
  constructor(
    @InjectModel(PlatformScore.name)
    private readonly platformScoreModel: Model<PlatformScore>,
  ) {}

  async increaseLoginScore(userId: string) {
    const userObjectId = new Types.ObjectId(userId);
    const now = new Date();
    const startOfDay = new Date(now.setHours(0, 0, 0, 0));
    const endOfDay = new Date(now.setHours(23, 59, 59, 999));

    const score = await this.platformScoreModel.findOne({
      userId: userObjectId,
      date: { $gte: startOfDay, $lte: endOfDay },
    });

    if (!score) {
      await this.platformScoreModel.create({
        userId: userObjectId,
        date: new Date(),
        loggedCount: 1,
      });
    } else {
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);

      if (
        score.loggedCount < 4 &&
        (!score.updatedAt || score.updatedAt < oneHourAgo)
      ) {
        score.loggedCount = Math.min(score.loggedCount + 1, 4);
        await score.save();
      }
    }
  }

  async increaseKanbanScore(userId: string) {
    const userObjectId = new Types.ObjectId(userId);
    const today = new Date();

    const score = await this.platformScoreModel.findOne({
      userId: userObjectId,
      date: {
        $gte: new Date(today.setHours(0, 0, 0, 0)),
        $lte: new Date(today.setHours(23, 59, 59, 999)),
      },
    });

    if (!score) {
      await this.platformScoreModel.create({
        userId: userObjectId,
        date: new Date(),
        kanbanMoveCount: 0.5,
      });
    } else {
      if (score.kanbanMoveCount < 1) {
        score.kanbanMoveCount = Math.min(score.kanbanMoveCount + 0.5, 1);
        await score.save();
      }
    }
  }

  async increaseActivityLogScore(userId: string, count: number) {
    const userObjectId = new Types.ObjectId(userId);
    const now = new Date();
    const startOfDay = new Date(now.setHours(0, 0, 0, 0));
    const endOfDay = new Date(now.setHours(23, 59, 59, 999));

    let score = await this.platformScoreModel.findOne({
      userId: userObjectId,
      date: { $gte: startOfDay, $lte: endOfDay },
    });

    const cappedCount = Math.min(count, 5);

    if (!score) {
      await this.platformScoreModel.create({
        userId: userObjectId,
        date: new Date(),
        activityLogsCount: cappedCount,
      });
    } else {
      score.activityLogsCount = cappedCount;
      await score.save();
    }
  }

  @Cron('30 17 * * *') // Runs every day at 5:30 PM
  async calculatePerformancePercentage() {
    const now = new Date();
    const startOfDay = new Date(now.setHours(0, 0, 0, 0));
    const endOfDay = new Date(now.setHours(23, 59, 59, 999));

    const todayScores = await this.platformScoreModel.find({
      date: { $gte: startOfDay, $lte: endOfDay },
    });

    for (const score of todayScores) {
      if (score.performancePercentage === 0) {
        const total =
          (score.loggedCount ?? 0) +
          (score.kanbanMoveCount ?? 0) +
          (score.activityLogsCount ?? 0);

        score.performancePercentage = Math.min(
          Math.round((total / 10) * 100),
          100,
        );

        await score.save();
      }
    }

    console.log(
      "Performance percentages updated for today's records at 5.30 PM",
    );
  }

  async getByUser(userId: string) {
    const userObjectId = new Types.ObjectId(userId);
    return this.platformScoreModel
      .find({ userId: userObjectId })
      .sort({ date: -1 })
      .select('_id userId date performancePercentage');
  }
}
