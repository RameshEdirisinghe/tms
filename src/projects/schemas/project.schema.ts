import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ProjectStatus } from '../../common/enums/projectstatus.enum';

export type ProjectDocument = Project & Document;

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
