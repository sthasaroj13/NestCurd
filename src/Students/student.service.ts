import { BadRequestException, ConflictException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { Pool, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { DB } from "../database/database.module";
import { CreateStudentDto, UpdateStudentDto } from "./student.dto";

@Injectable()
export class StudentService{
    constructor(@Inject(DB) private readonly db: Pool){}
async create(dto:CreateStudentDto){

    
    try {
        const [result ] = await this.db.execute<ResultSetHeader>(
            'INSERT INTO students (name , rollNo, class , facultyId) VALUES (?,?,?,?)', [dto.name , dto.rollNo ,dto.class , dto.facultyId],
        )
        return await this.findOne(result.insertId)
    } catch (error) {
        this.handleDuplicate(error);
    }
}
  async findAll() {
    const [rows] = await this.db.query<RowDataPacket[]>('SELECT * FROM students');
    return rows;
  }
    async findOne(id: number) {
    const [rows] = await this.db.execute<RowDataPacket[]>(
   'SELECT s.*, f.name AS faculty FROM students s JOIN faculties f ON s.facultyId = f.id WHERE s.id = ?',
      [id],
    );
    if (!rows.length) throw new NotFoundException('Student not found');
    return rows[0];
  }

  async Update(id: number , dto:UpdateStudentDto){
    const data = Object.fromEntries(
        Object.entries(dto).filter((values)=> values != undefined)
    )
    try {
        if (Object.keys(data).length) {
            await this.db.query('UPDATE students set ? where id = ?', [data , id])
            
        }
        return await this.findOne(id)
    } catch (error) {
        this.handleDuplicate(error)
        
    }
  }
  async remove(id:number){
    const [result]= await this.db.execute<ResultSetHeader>(
      'DELETE FROM students WHERE id = ?', [id]
    )
    if (!result.affectedRows) throw new NotFoundException('Student not found')
  return {message:'Student deleted'}
    }
    
  private handleDuplicate(error: unknown): never {
    if ((error as { code?: string }).code === 'ER_NO_REFERENCED_ROW_2') {
  throw new BadRequestException('Faculty does not exist');
}
    throw error;
  }


}