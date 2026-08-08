/**
 * Sample API spec demonstrating BaseAPI/UserApi usage independent of
 * any browser — runs against the `apiBaseUrl` configured per environment.
 */
import { test, expect } from '../../src/fixtures/pageFixtures';
import { TestDataProvider } from '../../src/data/TestDataProvider';

test.describe('User API @api', () => {
  test('creates and fetches a user', async ({ userApi }) => {
    const newUser = TestDataProvider.freshUser();

    const created = await userApi.createUser(newUser);
    expect(created.username).toBe(newUser.username);

    const fetched = await userApi.getUser(created.id!);
    expect(fetched.email).toBe(newUser.email);
  });
});
