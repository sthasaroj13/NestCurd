import { ConflictException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { DB } from "../database/database.module";
import {  ResultSetHeader, RowDataPacket } from "mysql2";
import { CreateFacultyDto } from "./faculties.dto";
import { Pool } from "mysql2/promise";

@Injectable()
export class    FacultiesService{
    constructor(@Inject(DB) private readonly db:Pool){}

    async create(dto:CreateFacultyDto){
        try {
            
      const [result]  = await this.db.execute<ResultSetHeader>(
    'insert into faculties (name) values (?)', [dto.name]
)
   return { id: result.insertId, name: dto.name };

        } catch (error:any) {
             if (error.code === 'ER_DUP_ENTRY') throw new ConflictException('Faculty already exists');
      throw error;
    }
}
async findAll(){
    const [rows] = await this.db.query<RowDataPacket[]>(
        'select * from faculties'
    )
    return rows
}
async remove(id: number){
    try {
          const [result] = await this.db.execute<ResultSetHeader>(
        'DELETE FROM faculties WHERE id = ?', [id]
    )
    if(!result.affectedRows) throw new NotFoundException('Faculty is not found')
        return {message: "Faculty Deleted"}
        
    } catch (error: any) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        throw new ConflictException('Faculty has students');
      }
      throw error;
        
    }
  
    
}
}