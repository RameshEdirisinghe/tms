import { IsBoolean, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Types } from 'mongoose';
import { ChatType } from '../../common/enums/chatType.enum';

export class CreateChatDto{
  @IsEnum(ChatType)
  @IsNotEmpty()
  chatType: ChatType;

  @IsNotEmpty()
  users: Types.ObjectId[];

  @IsOptional()
  teamId: Types.ObjectId;

  @IsBoolean()
  @IsOptional()
  isDeleted?: boolean;

}
