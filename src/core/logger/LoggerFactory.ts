import { ILogger } from './ILogger';
import { WinstonLogger } from './WinstonLogger';

/** Creates framework loggers, optionally tagged with their calling component. */
export class LoggerFactory {
  static create(context?: string): ILogger {
    return new WinstonLogger(context);
  }
}
