import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { StudentsModule } from './Students/students.module';
import { FacultiesModule } from './faculties/faculties.module';

@Module({ imports: [DatabaseModule , StudentsModule ,FacultiesModule]  })
export class AppModule {}