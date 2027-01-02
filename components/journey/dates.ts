const long = new Intl.DateTimeFormat(undefined, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
export const longDate = (t: number) => long.format(t);

const time = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' });
export const clockTime = (t: number) => time.format(t);

/** A date input's YYYY-MM-DD as local midnight, so it is due on that day where you are. */
export function fromDateInput(value: string): number | undefined {
  const [y, m, d] = value.split('-').map(Number);
  // While a year is being typed the browser reports 0002, then 0020. Date reads those as 1902.
  return y && y >= 1000 && m && d ? new Date(y, m - 1, d).getTime() : undefined;
}

export function toDateInput(t: number): string {
  const date = new Date(t);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
