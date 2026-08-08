/**
 * Base error type for the framework. Every custom exception extends this
 * so callers can catch `FrameworkError` to handle all framework-raised
 * failures distinctly from unexpected runtime errors.
 */
export class FrameworkError extends Error {
  constructor(
    message: string,
    public readonly cause?: unknown,
  ) {
    super(message);
    this.name = this.constructor.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
