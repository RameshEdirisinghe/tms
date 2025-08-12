import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type LeaveDocument = Leave & Document;

@Schema({ timestamps: true })
export class Leave {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ enum: ['Sick Leave', 'Casual Leave', 'Emergency', 'Half Day'], required: true })
  leaveType: string;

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

  @Prop({ enum: ['Pending', 'Approved', 'Rejected', 'Withdrawn'], default: 'Pending' })
  leaveStatus: string;
}

export const LeaveSchema = SchemaFactory.createForClass(Leave);
