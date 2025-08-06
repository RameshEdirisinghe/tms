import { IsArray, IsDate, IsEnum, IsMongoId, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { KanbanItemStatus } from '../../common/enums/kanbanItemStatus.enum';
import { KanbanItemPriority } from '../../common/enums/kanbanItemPriority.enum';
import { Type } from 'class-transformer';

export class CreateKanbanItemDto {
  @IsMongoId()
  teamId: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsArray()
  @IsMongoId({ each: true })
  @IsOptional()
  assignedTo?: string[];

  @IsMongoId()
  assignedBy: string;

  @IsMongoId()
  supervisorId: string;

  @IsEnum(KanbanItemStatus)
  @IsOptional()
  status?: KanbanItemStatus;

  @IsArray()
  @IsOptional()
  tags?: string[];

  @IsEnum(KanbanItemPriority)
  @IsOptional()
  priority?: KanbanItemPriority;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  dueDate?: Date;

  @IsMongoId()
  createdBy: string;
}