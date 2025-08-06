import { IsEnum } from 'class-validator';

export class UpdateLeaveStatusDto {
  @IsEnum(['Pending', 'Approved', 'Rejected'])
  leaveStatus: string;
}
