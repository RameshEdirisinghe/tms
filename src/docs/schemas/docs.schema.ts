import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type DocsDocument = Docs & Document;

export enum DocsStatus {
   Active= 'Active',
  Expired = 'Expired',
}
@Schema({ timestamps: true })
export class Docs {
  @Prop({ required: true })
  title: string;

  @Prop({ type: Date, required: true })
  date: Date;

  @Prop({ default: true })
  isDownloadable: boolean;

  @Prop({
    type: String,
    required: true,
    enum: DocsStatus,
  })
  status: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  uploadedBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User'})
  sendTo: Types.ObjectId;

  @Prop({ required: true })
  documentPath: string;
}

export const DocsSchema = SchemaFactory.createForClass(Docs);
