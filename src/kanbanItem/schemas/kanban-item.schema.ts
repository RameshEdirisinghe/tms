import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { KanbanItemStatus } from '../../common/enums/kanbanItemStatus.enum';
import { KanbanItemPriority } from '../../common/enums/kanbanItemPriority.enum';

export type KanbanItemDocument = KanbanItem & Document;

@Schema({ timestamps: true })
export class KanbanItem {
  @Prop({ type: Types.ObjectId, ref: 'Team', required: true })
  teamId: Types.ObjectId;

  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }], default: [] })
  assignedTo: Types.ObjectId[];

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  assignedBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  supervisorId: Types.ObjectId;

  @Prop({ enum: KanbanItemStatus, default: KanbanItemStatus.TODO })
  status: KanbanItemStatus;

  @Prop({ type: [String], default: [] })
  tags: string[];

  @Prop({ enum: KanbanItemPriority })
  priority: string;

  @Prop()
  dueDate: Date;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;

  @Prop({ default: false })
  isDeleted: boolean;
}

export const KanbanItemSchema = SchemaFactory.createForClass(KanbanItem);
