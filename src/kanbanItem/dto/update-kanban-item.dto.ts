import { IsArray, IsBoolean, IsDate, IsEnum, IsMongoId, IsOptional, IsString } from 'class-validator';
import { KanbanItemStatus } from '../../common/enums/kanbanItemStatus.enum';
import { KanbanItemPriority } from '../../common/enums/kanbanItemPriority.enum';
import { Type } from 'class-transformer';

export class UpdateKanbanItemDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true })
  assignedTo?: string[];

  @IsOptional()
  @IsMongoId()
  supervisorId?: string;

  @IsOptional()
  @IsEnum(KanbanItemStatus)
  status?: KanbanItemStatus;

  @IsOptional()
  @IsArray()
  tags?: string[];

  @IsOptional()
  @IsEnum(KanbanItemPriority)
  priority?: KanbanItemPriority;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  dueDate?: Date;

  @IsOptional()
  @IsBoolean()
  isDeleted?: boolean;
}
