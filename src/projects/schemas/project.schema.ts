import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ProjectDocument = Project & Document;

export enum ProjectStatus {
  Ongoing = 'Ongoing',
  Completed = 'Completed',
  OnHold = 'On Hold',
}

@Schema({ timestamps: true })
export class Project {
  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  supervisorId: Types.ObjectId;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Team' }], default: [] })
  teams: Types.ObjectId[];

  @Prop()
  assignedDate: Date;

  @Prop()
  dueDate: Date;

  @Prop({ type: String, enum: ProjectStatus, default: ProjectStatus.Ongoing })
  status: ProjectStatus;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
