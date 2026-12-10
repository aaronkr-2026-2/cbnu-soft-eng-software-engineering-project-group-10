import { Catch, HttpException, Logger } from '@nestjs/common';
import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import type { Response } from 'express';
import { randomUUID } from 'node:crypto';
@Catch()
export class SafeErrorFilter implements ExceptionFilter {
  private readonly logger = new Logger(SafeErrorFilter.name);
  catch(error: unknown, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>();
    if (res.headersSent) {
      res.end();
      return;
    }
    if (error instanceof HttpException) {
      const body = error.getResponse();
      res
        .status(error.getStatus())
        .json(
          typeof body === 'string'
            ? { statusCode: error.getStatus(), message: body }
            : body,
        );
      return;
    }
    if (error && typeof error === 'object' && 'type' in error) {
      if (error.type === 'entity.too.large') {
        res
          .status(413)
          .json({
            statusCode: 413,
            message: 'Request body too large',
            error: 'Payload Too Large',
          });
        return;
      }
      if (
        error.type === 'encoding.unsupported' ||
        error.type === 'charset.unsupported'
      ) {
        res
          .status(415)
          .json({
            statusCode: 415,
            message: 'Unsupported body encoding',
            error: 'Unsupported Media Type',
          });
        return;
      }
      if (error.type === 'entity.parse.failed') {
        res
          .status(400)
          .json({
            statusCode: 400,
            message: 'Invalid JSON',
            error: 'Bad Request',
          });
        return;
      }
    }
    // Do not log raw database errors, request bodies, SQL parameters or tokens.
    const requestId = randomUUID();
    const code = error && typeof error === 'object' && 'code' in error
      ? error.code : undefined;
    // Only fixed diagnostic categories reach logs, never arbitrary error fields.
    const categories: Record<string, string> = {
      '42P01': 'database_table_missing',
      '42703': 'database_column_missing',
      '42501': 'database_permission_denied',
      '53300': 'database_connections_exhausted',
      '57014': 'database_query_cancelled',
      ECONNREFUSED: 'connection_refused',
      ETIMEDOUT: 'connection_timeout',
    };
    const category = typeof code === 'string' && Object.hasOwn(categories, code)
      ? categories[code] : 'unexpected_error';
    this.logger.error(`Unhandled request failure requestId=${requestId} category=${category}`);
    res.status(500).json({ statusCode: 500, message: 'Internal server error', requestId });
  }
}
