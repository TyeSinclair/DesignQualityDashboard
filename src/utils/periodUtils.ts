export function parsePeriod(period: string): { year: number; month: number } {
  const [yearStr, monthStr] = period.split('-');
  return { year: parseInt(yearStr, 10), month: parseInt(monthStr, 10) };
}

export function comparePeriods(a: string, b: string): number {
  const pa = parsePeriod(a);
  const pb = parsePeriod(b);
  if (pa.year !== pb.year) return pa.year - pb.year;
  return pa.month - pb.month;
}

export function sortPeriods(periods: string[]): string[] {
  return [...periods].sort(comparePeriods);
}

export function getPreviousPeriod(period: string): string {
  const { year, month } = parsePeriod(period);
  if (month === 1) {
    return `${year - 1}-12`;
  }
  return `${year}-${String(month - 1).padStart(2, '0')}`;
}

export function getLastNPeriods(periods: string[], n: number): string[] {
  const sorted = sortPeriods(periods);
  return sorted.slice(-n);
}

export function formatPeriodLabel(period: string): string {
  const { year, month } = parsePeriod(period);
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  return `${monthNames[month - 1]} ${year}`;
}
