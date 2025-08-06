import { ChatType } from '../schemas/chat.schema';
import { IsBoolean, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Types } from 'mongoose';

export class CreateChatDto{
  @IsEnum(ChatType)
  @IsNotEmpty()
  type: ChatType;

  @IsOptional()
  teamId: Types.ObjectId;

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
