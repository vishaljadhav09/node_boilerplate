// src/config/logger.ts
import pino from 'pino';
import { getStore } from '../context/log';

const isProduction = process.env.NODE_ENV === 'production';

export const logger = pino({
  level: process.env.LOG_LEVEL || (isProduction ? 'info' : 'debug'),

  formatters: {
    level(label) {
      return { level: label };
    },
  },

  redact: {
    paths: [
      'req.headers.authorization',
      'req.headers.cookie',
      'password',
      'token',
      'creditCard',
    ],
    censor: '[REDACTED]',
  },

  mixin() {
    const store = getStore();
    return store.traceId ? { traceId: store.traceId } : {};
  },
  // Notice: no transport config needed here!
});