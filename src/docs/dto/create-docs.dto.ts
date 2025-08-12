import { IsBoolean, IsDate, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { DocsStatus } from '../schemas/docs.schema';
import { Types } from 'mongoose';


export class CreateDocsDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsDate()
  date: Date;

  @IsBoolean()
  @IsOptional()
  isDownloadable: boolean;

  @IsEnum(DocsStatus)
  @IsNotEmpty()
  status: DocsStatus;

  @IsNotEmpty()
  uploadedBy: Types.ObjectId;

  @IsOptional()
  sendTo: Types.ObjectId;

  @IsBoolean()
  @IsNotEmpty()
  documentPath: string;


}