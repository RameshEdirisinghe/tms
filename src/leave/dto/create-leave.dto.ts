import { IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';

export class CreateLeaveDto {
  @IsString()
  userId: string;

  @IsEnum(['Sick Leave', 'Casual Leave', 'Emergency', 'Half Day'])
  leaveType: string;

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
