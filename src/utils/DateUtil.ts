/** Date helpers used across specs for consistent formatting and comparisons. */
export class DateUtil {
  static isoToday(): string {
    return new Date().toISOString().split('T')[0];
  }

  static addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  static format(date: Date, locale = 'en-US'): string {
    return date.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: '2-digit' });
  }
}
