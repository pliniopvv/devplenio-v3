import { PartialType } from '@nestjs/mapped-types';
import { CreateSimplepostDto } from './create-simplepost.dto';

export class UpdateSimplepostDto extends PartialType(CreateSimplepostDto) {}
