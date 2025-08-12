import { IsDate, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Types } from 'mongoose';

export class CreateMessageDto {
  @IsNotEmpty()
  sender: Types.ObjectId;

  @IsString()
  @IsNotEmpty()
  content: string;

  @IsNotEmpty()
  chat: Types.ObjectId;

  @IsNotEmpty()
  readBy: Types.ObjectId[];

  @IsOptional()
  @IsDate()
  sendAt: Date;
}