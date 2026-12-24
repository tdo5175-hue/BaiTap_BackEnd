import type { ErrorRequestHandler } from 'express';
import { AppError } from '../utils/AppError.js';

const laLoiParseJson = (error: unknown): boolean => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'type' in error &&
    error.type === 'entity.parse.failed'
  );
};

export const errorMiddleware: ErrorRequestHandler = (
  error: unknown,
  _req,
  res,
  _next,
): void => {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
    return;
  }

  if (laLoiParseJson(error)) {
    res.status(400).json({
      success: false,
      message: 'JSON không hợp lệ',
    });
    return;
  }

  console.error('Lỗi máy chủ:', error);
  res.status(500).json({
    success: false,
    message: 'Lỗi máy chủ nội bộ',
  });
};
