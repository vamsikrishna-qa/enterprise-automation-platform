/**
 * TestDataProvider
 *
 * Loads static fixture data (src/data/*.json) so specs reference named
 * scenarios ("validUser", "adminUser") instead of hard-coding literals
 * inline, and can layer randomly generated data on top when a test
 * needs a fresh/unique record.
 */
import users from './users.json';
import { User } from '../models';
import { RandomDataUtil } from '../utils';

export class TestDataProvider {
  static get validUser(): User {
    return { ...users.validUser } as User;
  }

  static get invalidUser(): User {
    return { ...users.invalidUser } as User;
  }

  static get adminUser(): User {
    return { ...users.adminUser } as User;
  }

  /** Builds a unique, never-before-used user for tests that must not collide (e.g. registration). */
  static freshUser(): User {
    return {
      username: RandomDataUtil.username(),
      email: RandomDataUtil.email(),
      password: RandomDataUtil.password(),
    };
  }
}
