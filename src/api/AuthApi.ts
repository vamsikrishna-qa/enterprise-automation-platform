/**
 * AuthApi
 *
 * API-layer client for authentication endpoints. Services/tests depend
 * on this instead of building request payloads inline, so an endpoint
 * or contract change is a one-file update.
 */
import { APIRequestContext } from '@playwright/test';
import { BaseAPI } from '../framework/base/BaseAPI';
import { AuthToken, User } from '../models';

export class AuthApi extends BaseAPI {
  constructor(request: APIRequestContext) {
    super(request);
  }

  async login(username: string, password: string): Promise<AuthToken> {
    return this.post<AuthToken>('/auth/login', { data: { username, password } });
  }

  async register(user: User): Promise<User> {
    return this.post<User>('/auth/register', { data: user });
  }

  async logout(token: string): Promise<void> {
    await this.post<void>('/auth/logout', { headers: { Authorization: `Bearer ${token}` } });
  }
}
