import { IsMongoId, IsOptional, IsString } from 'class-validator';

export class UpdateTeamDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsMongoId()
  supervisorId?: string;

  @IsOptional()
  @IsMongoId({ each: true })
  members?: string[];

  @IsOptional()
  @IsMongoId()
  projectId?: string;
}