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
exports.DatabaseModule = exports.DB = void 0;
const common_1 = require("@nestjs/common");
const promise_1 = require("mysql2/promise");
exports.DB = 'DB_CONNECTION';
let DatabaseModule = class DatabaseModule {
    pool;
    constructor(pool) {
        this.pool = pool;
    }
    async onModuleInit() {
        const conn = await this.pool.getConnection();
        console.log('Database connected');
        conn.release();
    }
};
exports.DatabaseModule = DatabaseModule;
exports.DatabaseModule = DatabaseModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [
            {
                provide: exports.DB,
                useFactory: () => (0, promise_1.createPool)({
                    host: process.env.DB_HOST,
                    user: process.env.DB_USER,
                    password: process.env.DB_PASSWORD,
                    database: process.env.DB_NAME,
                    allowPublicKeyRetrieval: true,
                }),
            },
        ],
        exports: [exports.DB],
    }),
    __param(0, (0, common_1.Inject)(exports.DB)),
    __metadata("design:paramtypes", [Object])
], DatabaseModule);
