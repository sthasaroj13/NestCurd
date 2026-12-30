import { Module } from '@nestjs/common';
import { StudentsController } from './student.controller';
import { StudentService } from './student.service';


@Module({
  controllers: [StudentsController],
  providers: [StudentService],
})
export class StudentsModule {}