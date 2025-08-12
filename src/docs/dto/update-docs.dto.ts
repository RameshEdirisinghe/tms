import { PartialType } from '@nestjs/mapped-types';
import { CreateDocsDto } from './create-docs.dto';

export class UpdateDocsDto extends PartialType(CreateDocsDto){}