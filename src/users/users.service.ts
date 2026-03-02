import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

@Injectable()
export class UsersService {
  constructor(private db: DatabaseService) {}

  async findAll(): Promise<User[]> {
    const result = await this.db.query('SELECT * FROM users');
    return result.rows;
  }

  async findOne(id: number): Promise<User | undefined> {
    const result = await this.db.query('SELECT * FROM users WHERE id = $1', [
      id,
    ]);
    return result.rows[0];
  }

  async findByEmail(email: string): Promise<User | undefined> {
    const result = await this.db.query('SELECT * FROM users WHERE email = $1', [
      email,
    ]);
    return result.rows[0];
  }

  async create(name: string, email: string, password: string): Promise<User> {
    const result = await this.db.query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *',
      [name, email, password],
    );
    return result.rows[0];
  }

  async update(id: number, data: Partial<User>): Promise<User | undefined> {
    const filtered = Object.fromEntries(
      Object.entries(data).filter(([_, v]) => v !== undefined),
    );

    const keys = Object.keys(filtered);
    if (keys.length === 0) return this.findOne(id);

    const sets = keys.map((k, i) => `${k} = $${i + 1}`).join(', ');
    const values = [...Object.values(filtered), id];

    const result = await this.db.query(
      `UPDATE users SET ${sets} WHERE id = $${keys.length + 1} RETURNING *`,
      values,
    );
    return result.rows[0];
  }

  async remove(id: number): Promise<boolean> {
    const result = await this.db.query('DELETE FROM users WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  }
}
