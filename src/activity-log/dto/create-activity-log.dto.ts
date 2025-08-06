import { IsArray, IsDateString, IsMongoId, IsNotEmpty } from 'class-validator';

export class CreateActivityLogDto {
  @IsMongoId()
  userId: string;

  @IsDateString()
  date: string;

  @IsMongoId()
  projectId: string;

  @IsArray()
  @IsNotEmpty({ each: true })
  tasks: string[];
}
