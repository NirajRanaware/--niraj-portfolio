import { useMemo } from 'react';
import type { ContributionCalendarData, ContributionDay } from '../../types/portfolio';
import { Icon } from '../ui/Icon';

interface GitHubContributionCalendarProps {
  username: string;
  profileUrl: string;
  status: 'loading' | 'success' | 'error';
  data: ContributionCalendarData | null;
}

/**
 * Authentic GitHub dark-mode contribution palette (distinct from portfolio neon lime).
 */
const GITHUB_GREEN_COLORS: Record<ContributionDay['level'], string> = {
  0: '#161b22',
  1: '#0e4429',
  2: '#006d32',
  3: '#26a641',
  4: '#39d353',
};

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

interface WeekColumn {
  days: (ContributionDay | null)[];
  monthLabel: string | null;
}

function buildWeeks(contributions: ContributionDay[]): WeekColumn[] {
  if (contributions.length === 0) return [];

  const sorted = [...contributions].sort((a, b) => a.date.localeCompare(b.date));
  const firstDate = new Date(`${sorted[0].date}T00:00:00Z`);
  const leadingPad = firstDate.getUTCDay(); // 0 (Sun) .. 6 (Sat)

  const padded: (ContributionDay | null)[] = [
    ...Array.from({ length: leadingPad }, () => null),
    ...sorted,
  ];

  const weeks: WeekColumn[] = [];
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7);
    while (slice.length < 7) slice.push(null);
    weeks.push({ days: slice, monthLabel: null });
  }

  let lastMonth = -1;
  for (let w = 0; w < weeks.length; w += 1) {
    const firstValid = weeks[w].days.find((d): d is ContributionDay => d !== null);
    if (!firstValid) continue;
    const month = new Date(`${firstValid.date}T00:00:00Z`).getUTCMonth();
    if (month !== lastMonth) {
      // Avoid crowding the very first column if the next month starts right after
      if (w === 0 && weeks.length > 1) {
        const nextValid = weeks[1].days.find((d): d is ContributionDay => d !== null);
        if (nextValid && new Date(`${nextValid.date}T00:00:00Z`).getUTCMonth() !== month) {
          lastMonth = month;
          continue;
        }
      }
      weeks[w].monthLabel = MONTH_NAMES[month];
      lastMonth = month;
    }
  }

  return weeks;
}

function formatTooltip(day: ContributionDay): string {
  const formatted = new Date(`${day.date}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  if (day.count === 0) return `No contributions on ${formatted}`;
  return `${day.count} contribution${day.count === 1 ? '' : 's'} on ${formatted}`;
}

export function GitHubContributionCalendar({
  username,
  profileUrl,
  status,
  data,
}: GitHubContributionCalendarProps) {
  const weeks = useMemo(
    () => (data ? buildWeeks(data.contributions) : []),
    [data],
  );

  return (
    <div className="bg-surface-container border border-outline rounded-lg p-5 md:p-6 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="font-label text-label-sm text-on-surface uppercase tracking-wider">
            {status === 'success' && data
              ? `${data.total.toLocaleString()} contribution${data.total === 1 ? '' : 's'} in the last year`
              : 'CONTRIBUTION CALENDAR'}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            Public GitHub contribution history for @{username}
          </span>
        </div>

        <span className="font-label text-label-sm text-on-surface-variant uppercase">
          {status === 'loading'
            ? 'LOADING...'
            : status === 'success'
              ? 'LIVE DATA'
              : 'UNAVAILABLE'}
        </span>
      </div>

      {status === 'loading' ? (
        <div className="py-8 border border-outline rounded-md bg-surface-container-low flex items-center justify-center">
          <span className="font-label text-label-sm text-on-surface-variant uppercase">
            Fetching contribution calendar...
          </span>
        </div>
      ) : status === 'success' && data && weeks.length > 0 ? (
        <div className="border border-outline rounded-md bg-[#0d1117] p-3.5 md:p-4 flex flex-col gap-3">
          {/* Scrollable Calendar Grid on Narrow Screens */}
          <div className="overflow-x-auto pb-1">
            <div className="inline-flex flex-col gap-1 min-w-max">
              {/* Month Labels Row */}
              <div className="flex items-end gap-[3px] pl-8 h-4">
                {weeks.map((week, wIdx) => (
                  <div
                    key={`m-${wIdx}`}
                    className="w-[11px] relative font-label text-[10px] leading-none text-[#8b949e]"
                  >
                    {week.monthLabel ? (
                      <span className="absolute left-0 bottom-0 whitespace-nowrap">
                        {week.monthLabel}
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>

              {/* Weekday Labels + Cells */}
              <div className="flex gap-1.5">
                <div className="flex flex-col gap-[3px] w-6 shrink-0" aria-hidden="true">
                  {WEEKDAY_LABELS.map((label, rIdx) => (
                    <span
                      key={`wd-${rIdx}`}
                      className="h-[11px] flex items-center font-label text-[10px] leading-none text-[#8b949e]"
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <div
                  className="flex gap-[3px]"
                  role="img"
                  aria-label={`GitHub contribution calendar showing ${data.total} contributions in the last year for ${username}`}
                >
                  {weeks.map((week, wIdx) => (
                    <div key={`w-${wIdx}`} className="flex flex-col gap-[3px]">
                      {week.days.map((day, dIdx) =>
                        day ? (
                          <span
                            key={day.date}
                            title={formatTooltip(day)}
                            style={{
                              backgroundColor: GITHUB_GREEN_COLORS[day.level],
                              borderColor:
                                day.level === 0
                                  ? 'rgba(240, 246, 252, 0.05)'
                                  : 'rgba(255, 255, 255, 0.06)',
                            }}
                            className="w-[11px] h-[11px] rounded-[2px] border block"
                          />
                        ) : (
                          <span
                            key={`pad-${wIdx}-${dIdx}`}
                            aria-hidden="true"
                            className="w-[11px] h-[11px] block"
                          />
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-label text-[#8b949e]">
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f0f6fc] transition-colors"
            >
              github.com/{username}
            </a>
            <div className="inline-flex items-center gap-[3px]" aria-label="Contribution intensity legend from Less to More">
              <span className="mr-1">Less</span>
              {([0, 1, 2, 3, 4] as const).map((level) => (
                <span
                  key={level}
                  style={{
                    backgroundColor: GITHUB_GREEN_COLORS[level],
                    borderColor:
                      level === 0
                        ? 'rgba(240, 246, 252, 0.05)'
                        : 'rgba(255, 255, 255, 0.06)',
                  }}
                  className="w-[11px] h-[11px] rounded-[2px] border block"
                />
              ))}
              <span className="ml-1">More</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 border border-dashed border-outline-variant rounded-md bg-surface-container-low flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-body text-body-sm text-on-surface-variant">
            Contribution calendar data is temporarily unavailable. You can view the full contribution graph directly on GitHub.
          </p>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-auto min-h-[44px] sm:min-h-0 inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-container border border-outline font-label text-label-sm text-on-surface uppercase hover:border-primary hover:text-primary transition-colors shrink-0"
          >
            <span>OPEN GITHUB</span>
            <Icon name="arrow_outward" className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      )}
    </div>
  );
}
