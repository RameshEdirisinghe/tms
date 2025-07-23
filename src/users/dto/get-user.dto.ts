import { IsEmail, IsOptional, IsString, IsBoolean, IsNumber, IsEnum } from 'class-validator';
import { UserRole } from '../../common/enums/role.enum';

export class GetUserDto {
  @IsString()
  _id: string;

  @IsString()
  userId: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  fullName?: string;

  @IsOptional()
  @IsString()
  jobRole?: string;

  @IsOptional()
  @IsString()
  university?: string;

  @IsOptional()
  @IsString()
  position?: string;

  @IsOptional()
  @IsString()
  teamId?: string;

  @IsOptional()
  @IsBoolean()
  isTeamLeader?: boolean;

  @IsOptional()
  @IsBoolean()
  isDeleted?: boolean;

  @IsOptional()
  @IsString()
  profilePic?: string;

  @IsOptional()
  @IsString()
  contactNumber?: string;

  @IsOptional()
  @IsNumber()
  availableLeaves?: number;

  @IsEnum(UserRole)
  userRole: UserRole;
}
