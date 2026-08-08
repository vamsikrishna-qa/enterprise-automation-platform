/**
 * SecretsManager
 *
 * Prevents credentials and tokens from leaking into console output,
 * log files, or HTML reports. Page objects and API clients should
 * route sensitive values through here before logging request/response
 * payloads.
 */
export class SecretsManager {
  private static readonly SENSITIVE_KEYS = [
    'password',
    'token',
    'authorization',
    'apiKey',
    'secret',
    'ssn',
    'cardNumber',
  ];

  /** Returns a redacted copy of an object; original is left untouched. */
  static mask<T extends Record<string, unknown>>(payload: T): T {
    const clone: Record<string, unknown> = { ...payload };
    for (const key of Object.keys(clone)) {
      if (this.SENSITIVE_KEYS.some((sensitive) => key.toLowerCase().includes(sensitive))) {
        clone[key] = '***REDACTED***';
      } else if (clone[key] && typeof clone[key] === 'object') {
        clone[key] = this.mask(clone[key] as Record<string, unknown>);
      }
    }
    return clone as T;
  }

  /** Masks a single sensitive string value (e.g. bearer tokens in headers) for logging. */
  static maskValue(value: string): string {
    if (!value || value.length <= 4) return '***';
    return `${value.slice(0, 2)}***${value.slice(-2)}`;
  }

  static fromEnv(key: string): string {
    const value = process.env[key];
    if (!value) {
      throw new Error(`Required secret "${key}" is not set in the environment`);
    }
    return value;
  }
}
