/**
 * BaseAPI
 *
 * Thin, typed wrapper around Playwright's APIRequestContext so every
 * service class (AuthService, UserService, ...) gets consistent logging,
 * error handling, and response typing instead of calling `request.*`
 * directly in test/service code.
 */
import { APIRequestContext, APIResponse } from '@playwright/test';
import { LoggerFactory } from '../logger';
import { ApiError } from '../exceptions';
import { SecretsManager } from '../security/SecretsManager';
import { ConfigManager } from '../config/ConfigManager';

const logger = LoggerFactory.getLogger();

export interface ApiRequestOptions {
  headers?: Record<string, string>;
  data?: unknown;
  params?: Record<string, string | number>;
}

export abstract class BaseAPI {
  protected readonly request: APIRequestContext;
  protected readonly baseUrl: string;

  constructor(request: APIRequestContext) {
    this.request = request;
    this.baseUrl = ConfigManager.getInstance().get().apiBaseUrl;
  }

  async get<T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> {
    return this.send<T>('GET', endpoint, options);
  }

  async post<T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> {
    return this.send<T>('POST', endpoint, options);
  }

  async put<T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> {
    return this.send<T>('PUT', endpoint, options);
  }

  async delete<T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> {
    return this.send<T>('DELETE', endpoint, options);
  }

  private async send<T>(method: string, endpoint: string, options: ApiRequestOptions): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const loggedBody = options.data
      ? SecretsManager.mask(options.data as Record<string, unknown>)
      : undefined;
    logger.info(`${method} ${url}${loggedBody ? ` body=${JSON.stringify(loggedBody)}` : ''}`);

    const response: APIResponse = await this.request.fetch(url, {
      method,
      headers: options.headers,
      data: options.data,
      params: options.params,
    });

    if (!response.ok()) {
      const body = await this.safeJson(response);
      logger.error(`${method} ${url} returned ${response.status()}`);
      throw new ApiError(method, url, response.status(), body);
    }

    return (await this.safeJson(response)) as T;
  }

  private async safeJson(response: APIResponse): Promise<unknown> {
    try {
      return await response.json();
    } catch {
      return await response.text();
    }
  }
}
