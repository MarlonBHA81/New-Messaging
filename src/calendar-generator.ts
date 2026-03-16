import type { CalendarEvent, CalendarType } from './types.js';

// ─── Date helpers ────────────────────────────────────────────────────────────

/**
 * Format a date string to a compact "YYYYMMDDTHHmmssZ" UTC stamp or
 * "YYYYMMDD" for all-day events.
 */
function toICalDate(dateStr: string, allDay: boolean): string {
  if (allDay) {
    // Strip any time portion and dashes
    return dateStr.replace(/-/g, '').slice(0, 8);
  }
  const d = new Date(dateStr);
  return (
    d.getUTCFullYear().toString() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

function pad(n: number): string {
  return n.toString().padStart(2, '0');
}

/** Convert an ISO date string to the format Google/Yahoo expect: "YYYYMMDDTHHmmssZ" */
function toGoogleDate(dateStr: string, allDay: boolean): string {
  return toICalDate(dateStr, allDay);
}

/** Convert to ISO format used by Outlook */
function toOutlookDate(dateStr: string): string {
  return new Date(dateStr).toISOString();
}

// ─── URL generators ──────────────────────────────────────────────────────────

export function buildGoogleUrl(event: CalendarEvent): string {
  const allDay = event.allDay ?? !event.start.includes('T');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${toGoogleDate(event.start, allDay)}/${toGoogleDate(event.end, allDay)}`,
  });
  if (event.description) params.set('details', event.description);
  if (event.location) params.set('location', event.location);
  if (event.timezone) params.set('ctz', event.timezone);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildYahooUrl(event: CalendarEvent): string {
  const allDay = event.allDay ?? !event.start.includes('T');
  const startDate = toGoogleDate(event.start, allDay);

  // Yahoo needs duration in HHmm
  let dur = '0100'; // default 1h
  if (!allDay) {
    const startMs = new Date(event.start).getTime();
    const endMs = new Date(event.end).getTime();
    const diffMin = Math.round((endMs - startMs) / 60000);
    dur = pad(Math.floor(diffMin / 60)) + pad(diffMin % 60);
  }

  const params = new URLSearchParams({
    v: '60',
    title: event.title,
    st: startDate,
    dur,
  });
  if (event.description) params.set('desc', event.description);
  if (event.location) params.set('in_loc', event.location);
  return `https://calendar.yahoo.com/?${params.toString()}`;
}

export function buildOutlookUrl(event: CalendarEvent, office365 = false): string {
  const allDay = event.allDay ?? !event.start.includes('T');
  const params = new URLSearchParams({
    subject: event.title,
    startdt: allDay ? event.start.slice(0, 10) : toOutlookDate(event.start),
    enddt: allDay ? event.end.slice(0, 10) : toOutlookDate(event.end),
    allday: allDay ? 'true' : 'false',
  });
  if (event.description) params.set('body', event.description);
  if (event.location) params.set('location', event.location);

  const base = office365
    ? 'https://outlook.office.com/calendar/0/deeplink/compose'
    : 'https://outlook.live.com/calendar/0/deeplink/compose';
  return `${base}?${params.toString()}`;
}

// ─── ICS file generator ──────────────────────────────────────────────────────

function escapeICS(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

/** Fold long lines per RFC 5545 (max 75 octets per line) */
function foldLine(line: string): string {
  if (line.length <= 75) return line;
  const chunks: string[] = [];
  chunks.push(line.slice(0, 75));
  let i = 75;
  while (i < line.length) {
    chunks.push(' ' + line.slice(i, i + 74));
    i += 74;
  }
  return chunks.join('\r\n');
}

export function buildICSContent(event: CalendarEvent): string {
  const allDay = event.allDay ?? !event.start.includes('T');
  const uid = `${Date.now()}-${Math.random().toString(36).slice(2)}@add-to-calendar`;
  const now = toICalDate(new Date().toISOString(), false);

  const dtStart = allDay
    ? `DTSTART;VALUE=DATE:${toICalDate(event.start, true)}`
    : event.timezone && event.timezone !== 'UTC'
      ? `DTSTART;TZID=${event.timezone}:${event.start.replace(/[-:]/g, '').replace('T', 'T').slice(0, 15)}`
      : `DTSTART:${toICalDate(event.start, false)}`;

  const dtEnd = allDay
    ? `DTEND;VALUE=DATE:${toICalDate(event.end, true)}`
    : event.timezone && event.timezone !== 'UTC'
      ? `DTEND;TZID=${event.timezone}:${event.end.replace(/[-:]/g, '').replace('T', 'T').slice(0, 15)}`
      : `DTEND:${toICalDate(event.end, false)}`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Add to Calendar Button//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    foldLine(`SUMMARY:${escapeICS(event.title)}`),
    dtStart,
    dtEnd,
    `DTSTAMP:${now}`,
    `UID:${uid}`,
  ];

  if (event.description) lines.push(foldLine(`DESCRIPTION:${escapeICS(event.description)}`));
  if (event.location) lines.push(foldLine(`LOCATION:${escapeICS(event.location)}`));
  if (event.organizer && event.organizerEmail) {
    lines.push(`ORGANIZER;CN=${escapeICS(event.organizer)}:MAILTO:${event.organizerEmail}`);
  }

  lines.push('END:VEVENT', 'END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadICS(event: CalendarEvent): void {
  const content = buildICSContent(event);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${event.title.replace(/[^a-z0-9]/gi, '_')}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ─── Dispatcher ──────────────────────────────────────────────────────────────

export function getCalendarUrl(type: CalendarType, event: CalendarEvent): string | null {
  switch (type) {
    case 'google':
      return buildGoogleUrl(event);
    case 'yahoo':
      return buildYahooUrl(event);
    case 'outlook':
      return buildOutlookUrl(event, false);
    case 'office365':
      return buildOutlookUrl(event, true);
    case 'apple':
    case 'ical':
      return null; // triggers ICS download
  }
}
