// src/middlewares/logger.middleware.ts
import { Request, Response, NextFunction } from 'express';
import pinoHttp from 'pino-http';
import crypto from 'node:crypto';
import { logger } from '../config/utils/logger';
import { asyncLocalStorage } from '../config/context/log';

// 1. Context Middleware: Assigns a unique traceId per request
export function contextMiddleware(req: Request, res: Response, next: NextFunction) {
  const traceId = (req.headers['x-trace-id'] as string) || crypto.randomUUID();

  // Send header back to the client
  res.setHeader('X-Trace-ID', traceId);

  // Store traceId across all async execution blocks for this request
  asyncLocalStorage.run({ traceId }, () => {
    next();
  });
}

// 2. HTTP Logging Middleware
export const httpLoggerMiddleware = pinoHttp({
  logger,
  serializers: {
    req: (req) => ({
      method: req.method,
      url: req.url,
    }),
    res: (res) => ({
      statusCode: res.statusCode,
    }),
  },
  customSuccessMessage(req, res, responseTime) {
    return `${req.method} ${req.url} finished with status ${res.statusCode} in ${responseTime}ms`;
  },
});