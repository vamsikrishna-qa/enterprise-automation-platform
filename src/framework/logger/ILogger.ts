/**
 * Logger Contract
 *
 * Defines the logging operations used across the framework.
 * The framework depends on this interface instead of any
 * specific logging library.
 */
export interface ILogger {

    info(message: string): void;

    warn(message: string): void;

    error(message: string, error?: Error): void;

    debug(message: string): void;
}