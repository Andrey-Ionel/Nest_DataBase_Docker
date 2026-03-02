import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private pool: Pool;

  onModuleInit() {
    this.pool = new Pool({
      host: 'localhost',
      port: 5432,
      user: 'nest_user',
      password: 'nest_password',
      database: 'nest_db',
    });
    console.log('Database connected ✓');
  }

  async query(sql: string, params: any[] = []) {
    return this.pool.query(sql, params);
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
