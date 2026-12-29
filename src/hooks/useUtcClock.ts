import { useEffect, useState } from 'react';

function formatUtcTime(date: Date): string {
  const hh = String(date.getUTCHours()).padStart(2, '0');
  const mm = String(date.getUTCMinutes()).padStart(2, '0');
  const ss = String(date.getUTCSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss} UTC`;
}

export function useUtcClock(): string {
  const [clock, setClock] = useState<string>(() => formatUtcTime(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatUtcTime(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
}
