import { APIRequestContext } from '@playwright/test';
import { BaseAPI } from '../framework/base/BaseAPI';
import { User } from '../models';

export class UserApi extends BaseAPI {
  constructor(request: APIRequestContext) {
    super(request);
  }

  async getUser(id: number): Promise<User> {
    return this.get<User>(`/users/${id}`);
  }

  async listUsers(): Promise<User[]> {
    return this.get<User[]>('/users');
  }

  async createUser(user: User): Promise<User> {
    return this.post<User>('/users', { data: user });
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User> {
    return this.put<User>(`/users/${id}`, { data: updates });
  }

  async deleteUser(id: number): Promise<void> {
    await this.delete<void>(`/users/${id}`);
  }
}
