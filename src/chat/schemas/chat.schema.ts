import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ChatType } from '../../common/enums/chatType.enum';

export type ChatDocument = Chat & Document;

@Schema({ timestamps: true })
export class Chat {
  @Prop({ type: String, enum: ChatType, required: true, trim: true })
  chatType: ChatType;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }], default: [] })
  users: Types.ObjectId[];

  @Prop({ type:Types.ObjectId, ref: 'Team' })
  teamId: Types.ObjectId;

  @Prop({ type: Boolean })
  isDeleted: boolean;
}

export const ChatSchema = SchemaFactory.createForClass(Chat);