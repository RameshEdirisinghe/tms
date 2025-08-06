import { IsArray, IsMongoId } from 'class-validator';

export class AssignMembersDto {
  @IsArray()
  @IsMongoId({ each: true })
  assignedTo: string[];
}
