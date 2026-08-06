// src/config/context.ts
import { AsyncLocalStorage } from 'node:async_hooks';

interface LogContext {
  traceId?: string;
}

export const asyncLocalStorage = new AsyncLocalStorage<LogContext>();

export function getStore(): LogContext {
  return asyncLocalStorage.getStore() || {};
}