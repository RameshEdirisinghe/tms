import { IsString, IsOptional, IsArray, IsMongoId } from 'class-validator';

export class CreateTeamDto {
  @IsString()
  name: string;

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
