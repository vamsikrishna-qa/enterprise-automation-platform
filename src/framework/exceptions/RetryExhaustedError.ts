import { FrameworkError } from './FrameworkError';

/** Thrown by RetryHelper when an operation exhausts all retry attempts. */
export class RetryExhaustedError extends FrameworkError {
  constructor(action: string, attempts: number, lastError?: unknown) {
    super(`Action "${action}" did not succeed after ${attempts} attempt(s)`, lastError);
  }
}
