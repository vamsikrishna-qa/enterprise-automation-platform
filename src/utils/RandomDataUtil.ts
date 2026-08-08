/** Generates lightweight, dependency-free random test data (no faker needed for basic cases). */
export class RandomDataUtil {
  static email(prefix = 'qa'): string {
    return `${prefix}.${Date.now()}.${Math.floor(Math.random() * 10000)}@test-automation.dev`;
  }

  static username(prefix = 'user'): string {
    return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
  }

  static password(length = 12): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$';
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  }

  static numericId(): number {
    return Math.floor(Math.random() * 1_000_000);
  }
}
