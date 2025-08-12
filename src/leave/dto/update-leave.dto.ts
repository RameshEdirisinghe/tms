import { PartialType } from '@nestjs/mapped-types';
import { CreateLeaveDto } from './create-leave.dto';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateLeaveDto extends PartialType(CreateLeaveDto) {
  @IsNotEmpty()
  @IsString()
  userId: string;
}
