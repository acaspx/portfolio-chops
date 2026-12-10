/**
 * GitHub activity for the "Design Engineer" tile: the last year of contributions,
 * read from GitHub's public contributions page and refreshed once a day.
 *
 * If GitHub can't be reached or the page changes shape, this returns null and the
 * tile falls back to a plain link. The grid never shows made-up data.
 */

export type Activity = {
  /** One array per week, Sunday first. 0 to 4 is the contribution level; -1 is a day outside the range. */
  weeks: number[][];
  /** Month labels and the week column each one starts on. */
  months: { label: string; col: number }[];
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY = 86_400_000;

export function parseActivity(html: string): Activity | null {
  const days = new Map<number, number>();
  for (const [tag] of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
    const date = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    const level = tag.match(/data-level="(\d)"/);
    if (date && level) days.set(Date.parse(`${date[1]}T00:00:00Z`), Math.min(4, Number(level[1])));
  }
  if (days.size < 300) return null;

  const stamps = [...days.keys()].sort((a, b) => a - b);
  const first = stamps[0];
  const last = stamps[stamps.length - 1];
  const start = first - new Date(first).getUTCDay() * DAY; // back up to that week's Sunday

  const weeks: number[][] = [];
  const months: Activity["months"] = [];
  let seenMonth = -1;
  for (let t = start; t <= last; t += 7 * DAY) {
    const week: number[] = [];
    for (let d = 0; d < 7; d++) week.push(days.get(t + d * DAY) ?? -1);
    const firstDay = week.findIndex((level) => level >= 0);
    if (firstDay >= 0) {
      const month = new Date(t + firstDay * DAY).getUTCMonth();
      if (month !== seenMonth) {
        seenMonth = month;
        const prev = months[months.length - 1];
        if (!prev || weeks.length - prev.col >= 3) months.push({ label: MONTHS[month], col: weeks.length });
      }
    }
    weeks.push(week);
  }
  return { weeks: weeks.slice(-53), months: months.map((m) => ({ ...m, col: m.col - Math.max(0, weeks.length - 53) })).filter((m) => m.col >= 0) };
}

export async function getActivity(user = "acaspx"): Promise<Activity | null> {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, {
      headers: { "X-Requested-With": "XMLHttpRequest" },
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    return parseActivity(await res.text());
  } catch {
    return null;
  }
}
