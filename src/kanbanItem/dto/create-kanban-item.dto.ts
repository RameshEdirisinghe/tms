import { IsString, IsNotEmpty, IsEnum, IsOptional, IsArray, IsDateString } from 'class-validator';
import { Types } from 'mongoose';
import { KanbanItemStatus } from '../../common/enums/kanbanItemStatus.enum';
import { KanbanItemPriority } from '../../common/enums/kanbanItemPriority.enum';

export class CreateKanbanItemDto {
  @IsNotEmpty()
  teamId: Types.ObjectId;

  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  assignedTo?: Types.ObjectId[];

  @IsOptional()
  @IsEnum(KanbanItemStatus)
  status?: KanbanItemStatus;

  @IsOptional()
  @IsArray()
  tags?: string[];

  @IsOptional()
  @IsEnum(KanbanItemPriority)
  priority?: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @IsNotEmpty()
  createdBy: Types.ObjectId;
}
