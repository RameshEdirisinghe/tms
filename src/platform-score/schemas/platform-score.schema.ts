import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: { createdAt: true, updatedAt: true } })
export class PlatformScore extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: Date, required: true })
  date: Date;

  @Prop({ type: Number, default: 0 })
  loggedCount: number;

  @Prop({ type: Number, default: 0 })
  kanbanMoveCount: number;

  @Prop({ type: Number, default: 0 })
  activityLogsCount: number;

  @Prop({ type: Number, default: 0 })
  performancePercentage: number;

  createdAt?: Date;
  updatedAt?: Date;
}

export const PlatformScoreSchema = SchemaFactory.createForClass(PlatformScore);
