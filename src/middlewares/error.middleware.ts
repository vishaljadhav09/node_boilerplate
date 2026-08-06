import { ErrorRequestHandler, Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "../config/utils/AppError";
import { logger } from "../config/utils/logger";
export const globalErrorHandler: ErrorRequestHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const isProduction = process.env.NODE_ENV === "production";
  let statusCode = 500;
  let message = "Internal Server Error";
  let details: unknown = null;
  console.log(err ,'error')
  // 1. Handle Known Operational Custom Errors
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }
  // 2. Schema Validation Errors (Zod)
  else if (err instanceof ZodError) {
    statusCode = 400;
    message = "Validation Error";
    details = err.flatten().fieldErrors;
  }
  // 3. Abstract Database Errors
  else if (err.name === "PrismaClientKnownRequestError") {
    statusCode = 409;
    message = "Database operation conflict";
  }
  // Log using pino-http request logger context
//   if (req.log) {
//     req.log.error(
//       { err, statusCode, url: req.originalUrl },
//       `Handled: ${err.message}`,
//     );
//   }
logger.error({ err, path: req.url, method: req.method }, err.message || 'Internal Server Error');
  res.status(statusCode).json({
    // status: statusCode >= 500 ? "error" : "fail",
    message:
      statusCode === 500 && isProduction ? "Internal Server Error" : message,
    //...(details && { details }),
    // ...(!isProduction && { stack: err.stack }),
    //correlationId: req.id, // Bound from pino-http
  });
};
