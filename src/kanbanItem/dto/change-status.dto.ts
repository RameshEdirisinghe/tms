import { IsEnum, IsMongoId } from 'class-validator';
import { KanbanItemStatus } from '../../common/enums/kanbanItemStatus.enum';

export class ChangeStatusDto {
  @IsEnum(KanbanItemStatus)
  status: KanbanItemStatus;

  @IsMongoId()
  changerId: string;
}
