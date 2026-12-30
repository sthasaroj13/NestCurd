import { Global, Inject, Module, OnModuleInit } from '@nestjs/common';
import { createPool } from 'mysql2/promise';
import type { Pool } from 'mysql2/promise';

export const DB = 'DB_CONNECTION';

@Global()
@Module({
  providers: [
    {
      provide: DB,
      useFactory: () =>
        createPool({
          host: process.env.DB_HOST,
          user: process.env.DB_USER,
          password: process.env.DB_PASSWORD,
          database: process.env.DB_NAME,
          allowPublicKeyRetrieval: true,
        }),
    },
  ],
  exports: [DB],
})
export class DatabaseModule implements OnModuleInit {
  constructor(@Inject(DB) private readonly pool: Pool) {}

  async onModuleInit() {
    const conn = await this.pool.getConnection();
    console.log('Database connected');
    conn.release();
  }
}