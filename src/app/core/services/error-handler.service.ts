import { Injectable, ErrorHandler } from '@angular/core';
import { LoggerService } from './logger.service';

/**
 * Global Error Handler Service
 * Catches and handles unhandled errors in the application
 */
@Injectable({
  providedIn: 'root'
})
export class ErrorHandlerService implements ErrorHandler {
  constructor(private logger: LoggerService) {}

  handleError(error: Error): void {
    // Log the error
    this.logger.error('Unhandled error occurred', error);

    // You can add additional error handling logic here:
    // - Send errors to monitoring service (Sentry, LogRocket, etc.)
    // - Display user-friendly error messages
    // - Track error analytics

    // For now, also log to console in development
    if (!environment.production) {
      console.error('Error details:', error);
    }
  }
}

import { environment } from '../../../environments/environment';
