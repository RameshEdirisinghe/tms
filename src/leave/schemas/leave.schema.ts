import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { LeaveType } from '../../common/enums/leaveType.enum';
import { LeaveStatus } from '../../common/enums/LeaveStatus.enum';

export type LeaveDocument = Leave & Document;

@Schema({ timestamps: true })
export class Leave {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ enum: Object.values(LeaveType), required: true })
  leaveType: LeaveType;

  @Prop({ required: true })
  cause: string;

  @Prop({ type: Date, required: true })
  dateFrom: Date;

  @Prop({ type: Date, required: true })
  dateTo: Date;

  @Prop()
  timeFrom?: string;

  @Prop()
  timeTo?: string;

  @Prop({ enum: Object.values(LeaveStatus), default: LeaveStatus.PENDING })
  leaveStatus: LeaveStatus;
}

export const LeaveSchema = SchemaFactory.createForClass(Leave);
