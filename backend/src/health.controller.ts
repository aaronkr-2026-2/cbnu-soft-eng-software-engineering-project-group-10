import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { DatabaseService } from './database/database.service.js';
@Controller('health')
export class HealthController {
  constructor(private readonly db: DatabaseService) {}
  @Get('live') live() {
    return { status: 'ok' };
  }
  @Get('ready') async ready() {
    try {
      const { rows } = await this.db.pool.query<{ ready: boolean }>(
        `SELECT bool_and(to_regclass(name) IS NOT NULL) AS ready
         FROM unnest($1::text[]) AS required(name)`,
        [[
          'users', 'students', 'auth_sessions', 'categories', 'locations',
          'reports', 'report_images', 'conversations', 'conversation_members',
          'messages',
        ]],
      );
      if (rows[0]?.ready !== true) {
        throw new Error('Required application tables are missing');
      }
      return { status: 'ok' };
    } catch {
      throw new ServiceUnavailableException('Database not ready');
    }
  }
}
