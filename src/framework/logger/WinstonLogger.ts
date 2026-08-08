/**
 * Enterprise Winston Logger
 *
 * Responsible for:
 * - Creating Winston logger
 * - Writing logs to console
 * - Writing logs to file
 * - Implementing ILogger contract
 */

import { createLogger, Logger } from 'winston';
import { ILogger } from './ILogger';
import { loggerConfig } from './LoggerConfig';

export class WinstonLogger implements ILogger {
  private readonly logger: Logger;

  constructor() {
    this.logger = createLogger(loggerConfig);
  }

  info(message: string): void {
    this.logger.info(message);
  }

  warn(message: string): void {
    this.logger.warn(message);
  }

  error(message: string, error?: Error): void {
    this.logger.error(message, {
      stack: error?.stack,
    });
  }

  debug(message: string): void {
    this.logger.debug(message);
  }
}
