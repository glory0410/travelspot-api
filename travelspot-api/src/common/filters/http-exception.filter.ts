import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ThrottlerException } from '@nestjs/throttler';
import { Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>();
    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error.';
    let errors: string[] = ['Something went wrong on the server.'];

    if (exception instanceof ThrottlerException) {
      statusCode = HttpStatus.TOO_MANY_REQUESTS;
      message = 'Too many requests.';
      errors = ['Too many attempts. Please try again after a minute.'];
    } else if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const body = exception.getResponse();
      if (typeof body === 'string') {
        message = body;
        errors = [body];
      } else {
        const b = body as any;
        if (b.errors) {
          message = b.message;
          errors = Array.isArray(b.errors) ? b.errors : [b.errors];
        } else if (Array.isArray(b.message)) {
          message = 'Invalid request data.';
          errors = b.message;
        } else {
          message = this.defaultMessage(statusCode);
          errors = [b.message || message];
        }
      }
    } else {
      console.error(exception);
    }

    res.status(statusCode).json({
      success: false,
      statusCode,
      message,
      errors,
      timestamp: new Date().toISOString(),
    });
  }

  private defaultMessage(status: number): string {
    switch (status) {
      case 400:
        return 'Invalid request data.';
      case 401:
        return 'Authentication required.';
      case 403:
        return 'Access denied.';
      case 404:
        return 'Resource not found.';
      case 409:
        return 'Conflict.';
      default:
        return 'Request failed.';
    }
  }
}
