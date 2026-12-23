// Hjälpfunktioner för tid.

// En timme i millisekunder.
export const HOUR = 3600_000;

// Skapar en tidpunkt ett antal timmar från nu.
export const slot = (hours: number) => new Date(Date.now() + hours * HOUR);

// Gör om ett datum till text, till exempel "tors 19:00".
export const format = (d: Date) =>
  d.toLocaleString('sv-SE', { weekday: 'short', hour: '2-digit', minute: '2-digit' });

// Gör om återstående millisekunder till "47:59:59".
export const countdown = (ms: number) =>
  [ms / HOUR, (ms / 60000) % 60, (ms / 1000) % 60]
    .map(n => String(Math.floor(n)).padStart(2, '0'))
    .join(':');
