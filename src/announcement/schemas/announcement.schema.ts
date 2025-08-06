import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AnnouncementDocument = Announcement & Document;

@Schema({ timestamps: true })
export class Announcement {
  @Prop({ required: true })
  type: string;

  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  @Prop()
  heldOnDate: Date;

  @Prop({ required: true })
  toWhom: 'All Members' | 'Teams';

  @Prop({ type: [Types.ObjectId], ref: 'Team', default: [] })
  teams?: Types.ObjectId[];

  @Prop({ default: false })
  isRead: boolean;

  @Prop({ default: false })
  isDeleted: boolean;
}

export const AnnouncementSchema = SchemaFactory.createForClass(Announcement);
