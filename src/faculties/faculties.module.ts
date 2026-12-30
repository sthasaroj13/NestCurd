import { Module } from "@nestjs/common";
import { FacultyController } from "./faculties.controller";
import { FacultiesService } from "./faculties.service";

@Module({controllers:[FacultyController] , providers:[FacultiesService]})
export class FacultiesModule{}