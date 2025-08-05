import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsArray,
  IsMongoId,
} from 'class-validator';
import { ProjectStatus } from '../../common/enums/projectstatus.enum';

export class CreateProjectDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsArray()
  @IsMongoId({ each: true })
  @IsOptional()
  teams?: string[];

  @IsEnum(ProjectStatus)
  @IsOptional()
  status?: ProjectStatus;
}
