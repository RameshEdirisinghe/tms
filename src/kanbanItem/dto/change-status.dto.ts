import { IsEnum, IsString } from 'class-validator';
import { KanbanItemStatus } from '../../common/enums/kanbanItemStatus.enum';

export class ChangeStatusDto {
  @IsEnum(KanbanItemStatus, { message: 'Invalid status value' })
  status: KanbanItemStatus;

  @IsString({ message: 'changerId must be a string' })
  changerId: string;
}
