import { createLogger, format, Logger, transports } from 'winston';
import { ILogger, LogMetadata } from './ILogger';
import { LoggerLevel } from './LoggerLevel';

/** Winston-backed logger that writes readable console output and JSON log files. */
export class WinstonLogger implements ILogger {
  private readonly logger: Logger;

  constructor(context?: string, level: LoggerLevel = WinstonLogger.resolveLevel()) {
    this.logger = createLogger({
      level,
      defaultMeta: context ? { context } : undefined,
      format: format.combine(format.timestamp(), format.errors({ stack: true }), format.json()),
      transports: [
        new transports.Console({
          format: format.combine(format.colorize(), format.simple()),
        }),
        new transports.File({ filename: 'logs/error.log', level: LoggerLevel.Error }),
        new transports.File({ filename: 'logs/application.log' }),
      ],
    });
  }

  debug(message: string, metadata?: LogMetadata): void {
    this.log(LoggerLevel.Debug, message, metadata);
  }

  info(message: string, metadata?: LogMetadata): void {
    this.log(LoggerLevel.Info, message, metadata);
  }

  warn(message: string, metadata?: LogMetadata): void {
    this.log(LoggerLevel.Warn, message, metadata);
  }

  error(message: string, error?: Error | LogMetadata): void {
    if (error instanceof Error) {
      this.logger.error(message, { error, stack: error.stack });
      return;
    }

    this.log(LoggerLevel.Error, message, error);
  }

  log(level: LoggerLevel, message: string, metadata?: LogMetadata): void {
    this.logger.log(level, message, metadata);
  }

  private static resolveLevel(): LoggerLevel {
    const configuredLevel = process.env.LOG_LEVEL?.toLowerCase();
    return Object.values(LoggerLevel).includes(configuredLevel as LoggerLevel)
      ? (configuredLevel as LoggerLevel)
      : LoggerLevel.Info;
  }
}
