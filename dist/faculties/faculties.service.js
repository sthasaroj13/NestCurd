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
exports.FacultiesService = void 0;
const common_1 = require("@nestjs/common");
const database_module_1 = require("../database/database.module");
let FacultiesService = class FacultiesService {
    db;
    constructor(db) {
        this.db = db;
    }
    async create(dto) {
        try {
            const [result] = await this.db.execute('insert into faculties (name) values (?)', [dto.name]);
            return { id: result.insertId, name: dto.name };
        }
        catch (error) {
            if (error.code === 'ER_DUP_ENTRY')
                throw new common_1.ConflictException('Faculty already exists');
            throw error;
        }
    }
    async findAll() {
        const [rows] = await this.db.query('select * from faculties');
        return rows;
    }
    async remove(id) {
        try {
            const [result] = await this.db.execute('DELETE FROM faculties WHERE id = ?', [id]);
            if (!result.affectedRows)
                throw new common_1.NotFoundException('Faculty is not found');
            return { message: "Faculty Deleted" };
        }
        catch (error) {
            if (error.code === 'ER_ROW_IS_REFERENCED_2') {
                throw new common_1.ConflictException('Faculty has students');
            }
            throw error;
        }
    }
};
exports.FacultiesService = FacultiesService;
exports.FacultiesService = FacultiesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(database_module_1.DB)),
    __metadata("design:paramtypes", [Object])
], FacultiesService);
