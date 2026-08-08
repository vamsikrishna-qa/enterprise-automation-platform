import { FrameworkError } from './FrameworkError';

/** Thrown by BaseAPI when a response falls outside the expected status range. */
export class ApiError extends FrameworkError {
  constructor(
    public readonly method: string,
    public readonly url: string,
    public readonly status: number,
    public readonly body?: unknown,
  ) {
    super(`API call ${method} ${url} failed with status ${status}`);
  }
}
