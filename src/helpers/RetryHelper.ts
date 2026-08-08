/**
 * RetryHelper
 *
 * Wraps flaky operations (network calls, eventually-consistent UI state)
 * with a bounded retry-and-backoff loop, instead of each caller writing
 * its own ad-hoc `for` loop with `sleep()`.
 */
import { LoggerFactory } from '../framework/logger';
import { RetryExhaustedError } from '../framework/exceptions';

const logger = LoggerFactory.getLogger();

export interface RetryOptions {
  attempts?: number;
  delayMs?: number;
  backoffFactor?: number;
  actionName?: string;
}

export class RetryHelper {
  static async run<T>(fn: () => Promise<T>, options: RetryOptions = {}): Promise<T> {
    const { attempts = 3, delayMs = 500, backoffFactor = 2, actionName = 'action' } = options;

    let lastError: unknown;
    let currentDelay = delayMs;

    for (let attempt = 1; attempt <= attempts; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        logger.warn(`Attempt ${attempt}/${attempts} for "${actionName}" failed: ${(error as Error).message}`);
        if (attempt < attempts) {
          await new Promise((resolve) => setTimeout(resolve, currentDelay));
          currentDelay *= backoffFactor;
        }
      }
    }

    throw new RetryExhaustedError(actionName, attempts, lastError);
  }
}
