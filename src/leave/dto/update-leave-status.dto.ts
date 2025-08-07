import { IsEnum } from 'class-validator';
import { LeaveStatus } from '../../common/enums/LeaveStatus.enum';

export class UpdateLeaveStatusDto {
  @IsEnum(LeaveStatus)
  leaveStatus: LeaveStatus;
}
