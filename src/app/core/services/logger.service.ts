import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

/**
 * Logger Service
 * Provides centralized logging functionality
 * Can be extended to send logs to external services
 */
@Injectable({
  providedIn: 'root'
})
export class LoggerService {
  /**
   * Log informational message
   */
  log(message: string, ...args: any[]): void {
    if (!environment.production) {
      console.log(`[INFO] ${message}`, ...args);
    }
  }

  /**
   * Log warning message
   */
  warn(message: string, ...args: any[]): void {
    if (!environment.production) {
      console.warn(`[WARN] ${message}`, ...args);
    }
  }

  /**
   * Log error message
   */
  error(message: string, error?: any): void {
    if (!environment.production) {
      console.error(`[ERROR] ${message}`, error);
    }
    // In production, you might want to send errors to a monitoring service
    // Example: this.sendToMonitoringService(message, error);
  }

  /**
   * Log debug message (only in development)
   */
  debug(message: string, ...args: any[]): void {
    if (!environment.production) {
      console.debug(`[DEBUG] ${message}`, ...args);
    }
  }
}
