import { FrameworkError } from './FrameworkError';

/** Thrown by the wait engine when an element never reaches the expected state. */
export class ElementNotFoundError extends FrameworkError {
  constructor(selector: string, timeoutMs: number) {
    super(`Element "${selector}" was not found or visible within ${timeoutMs}ms`);
  }
}
