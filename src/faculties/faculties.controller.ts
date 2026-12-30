import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { FacultiesService } from "./faculties.service";
import { CreateFacultyDto } from "./faculties.dto";

@Controller('faculties')
export class FacultyController {
    constructor(private  readonly facultiesService: FacultiesService){}
    @Post()
    create(@Body() dto:CreateFacultyDto){
        return this.facultiesService.create(dto)
    }

    @Get()
    findAll(){
return this.facultiesService.findAll()
    }
    @Delete(':id')
    remove(@Param ('id', ParseIntPipe) id: number){
        return this.facultiesService.remove(id)
    }
}