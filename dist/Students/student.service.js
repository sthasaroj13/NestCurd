"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentService = void 0;
const common_1 = require("@nestjs/common");
const database_module_1 = require("../database/database.module");
let StudentService = class StudentService {
    db;
    constructor(db) {
        this.db = db;
    }
    async create(dto) {
        try {
            const [result] = await this.db.execute('INSERT INTO students (name , rollNo, class , facultyId) VALUES (?,?,?,?)', [dto.name, dto.rollNo, dto.class, dto.facultyId]);
            return await this.findOne(result.insertId);
        }
        catch (error) {
            this.handleDuplicate(error);
        }
    }
    async findAll() {
        const [rows] = await this.db.query('SELECT * FROM students');
        return rows;
    }
    async findOne(id) {
        const [rows] = await this.db.execute('SELECT s.*, f.name AS faculty FROM students s JOIN faculties f ON s.facultyId = f.id WHERE s.id = ?', [id]);
        if (!rows.length)
            throw new common_1.NotFoundException('Student not found');
        return rows[0];
    }
    async Update(id, dto) {
        const data = Object.fromEntries(Object.entries(dto).filter((values) => values != undefined));
        try {
            if (Object.keys(data).length) {
                await this.db.query('UPDATE students set ? where id = ?', [data, id]);
            }
            return await this.findOne(id);
        }
        catch (error) {
            this.handleDuplicate(error);
        }
    }
    async remove(id) {
        const [result] = await this.db.execute('DELETE FROM students WHERE id = ?', [id]);
        if (!result.affectedRows)
            throw new common_1.NotFoundException('Student not found');
        return { message: 'Student deleted' };
    }
    handleDuplicate(error) {
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            throw new common_1.BadRequestException('Faculty does not exist');
        }
        throw error;
    }
};
exports.StudentService = StudentService;
exports.StudentService = StudentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(database_module_1.DB)),
    __metadata("design:paramtypes", [Object])
], StudentService);
