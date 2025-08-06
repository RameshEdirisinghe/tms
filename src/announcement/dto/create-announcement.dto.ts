import { IsString, IsOptional, IsDateString, IsArray, IsEnum } from 'class-validator';
import { Types } from 'mongoose';

export class CreateAnnouncementDto {
  @IsString()
  type: string;

  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsDateString()
  heldOnDate?: Date;

  @IsEnum(['All Members', 'Teams'])
  toWhom: 'All Members' | 'Teams';

  @IsOptional()
  @IsArray()
  teams?: Types.ObjectId[];
}
