import { ChatType } from '../schemas/chat.schema';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Types } from 'mongoose';

export class CreateChatDto{
  @IsString()
  @IsNotEmpty()
  type: ChatType;

  @IsString()
  @IsOptional()
  teamId: Types.ObjectId;

  @IsString()
  @IsNotEmpty()
  senderId: Types.ObjectId;

  @IsString()
  @IsNotEmpty()
  content: string;

  @IsString()
  @IsOptional()
  attachment:string;

  @IsBoolean()
  @IsOptional()
  isDeleted?: boolean;

}
