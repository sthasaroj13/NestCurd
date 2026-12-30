import { PartialType } from '@nestjs/mapped-types';
import { IsInt, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';

export class CreateStudentDto {
  @IsString() @IsNotEmpty() @MaxLength(100)
  name!: string;

  @IsInt() @Min(1)
  rollNo!: number;

  @IsString() @IsNotEmpty() @MaxLength(20)
  class!: string;

@IsInt() @Min(1)
facultyId!: number;
}

export class UpdateStudentDto extends PartialType(CreateStudentDto) {}