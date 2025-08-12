import { IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';
import { LeaveType } from '../../common/enums/leaveType.enum';

export class CreateLeaveDto {
  @IsString()
  userId: string;

  @IsEnum(LeaveType)
  leaveType: LeaveType;

  @IsString()
  cause: string;

  @IsDateString()
  dateFrom: string;

  @IsDateString()
  dateTo: string;

  @IsOptional()
  @IsString()
  timeFrom?: string;

  @IsOptional()
  @IsString()
  timeTo?: string;
}
