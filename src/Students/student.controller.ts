import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { StudentService } from "./student.service";
import { CreateStudentDto, UpdateStudentDto } from "./student.dto";

@Controller('students')
export class StudentsController{
    constructor(private readonly studentsService: StudentService){}

    @Post()
    create (@Body() dto:CreateStudentDto){
        return this.studentsService.create(dto)
    }
    @Get()
    findAll(){
        return this.studentsService.findAll()
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe)id: number){
        return this.studentsService.findOne(id)
    }
    @Patch(':id')
    update(@Param('id' , ParseIntPipe) id:number , @Body() dto:UpdateStudentDto){
        return this.studentsService.Update(id , dto)
    }
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number){
        return this.studentsService.remove(id)
    }
}
