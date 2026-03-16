/** SVG icons for each calendar service */
export const ICONS: Record<string, string> = {
  google: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>`,

  apple: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <rect width="24" height="24" rx="4" fill="#fff" stroke="#d0d5dd" stroke-width="1"/>
    <rect x="2" y="2" width="20" height="5" rx="2" fill="#e74c3c"/>
    <text x="12" y="17" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="9" font-weight="700" fill="#1a1a2e">iCal</text>
  </svg>`,

  outlook: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <path d="M24 7.387v13.626a.99.99 0 0 1-.99.987H8.99A.99.99 0 0 1 8 21.013V18H2.01A1.01 1.01 0 0 1 1 16.99V7.01C1 6.452 1.452 6 2.01 6H8V2.987A.99.99 0 0 1 8.99 2h6.405L24 7.387z" fill="#0078d4"/>
    <path d="M15.396 2 24 7.387h-7.61A.99.99 0 0 1 15.397 6.4V2z" fill="#005ba1"/>
    <path d="M8 6v12h13v-9h-5.6A1.4 1.4 0 0 1 14 7.6V6H8z" fill="#fff" opacity=".1"/>
    <rect x="2" y="9" width="10" height="7" rx="1" fill="#fff"/>
    <text x="7" y="14" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="5" font-weight="700" fill="#0078d4">OL</text>
  </svg>`,

  office365: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <path d="M21.2 3H8.8C7.8 3 7 3.8 7 4.8V8L14 10l7-2V4.8C21 3.8 21.2 3 21.2 3z" fill="#eb3c00"/>
    <path d="M7 8v4l7 1.5L21 12V8l-7 2-7-2z" fill="#fff" opacity=".3"/>
    <path d="M7 12v4l7 1 7-1v-4l-7 2-7-2z" fill="#fff" opacity=".2"/>
    <path d="M7 16v3.2C7 20.2 7.8 21 8.8 21h12.4c1 0 1.8-.8 1.8-1.8V16l-7 2-7-2z" fill="#eb3c00" opacity=".7"/>
    <path d="M14 3 3 5.5v13L14 21V3z" fill="#eb3c00"/>
    <path d="M10.8 8.8C10 8.8 9.4 9 9 9.5c-.4.5-.6 1.2-.6 2.1 0 .9.2 1.6.6 2.1.4.5 1 .7 1.7.7.7 0 1.3-.2 1.7-.7.4-.5.6-1.2.6-2.1 0-.9-.2-1.6-.6-2.1-.3-.4-.8-.7-1.6-.7zm0 1c.4 0 .7.2.9.5.2.3.3.8.3 1.3 0 .5-.1 1-.3 1.3-.2.3-.5.5-.9.5s-.7-.2-.9-.5c-.2-.3-.3-.8-.3-1.3 0-.5.1-1 .3-1.3.2-.3.5-.5.9-.5z" fill="#fff"/>
  </svg>`,

  yahoo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <rect width="24" height="24" rx="4" fill="#6001d2"/>
    <text x="12" y="16" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="11" font-weight="900" fill="#fff">Y!</text>
  </svg>`,

  ical: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
    <text x="12" y="19" text-anchor="middle" font-size="6" font-weight="700" stroke="none" fill="currentColor">.ics</text>
  </svg>`,

  /** Calendar icon for the trigger button */
  calendarPlus: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
    <line x1="12" y1="14" x2="12" y2="20"/>
    <line x1="9" y1="17" x2="15" y2="17"/>
  </svg>`,

  chevronDown: `<svg class="atcb-chevron" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>`,
};

export const CALENDAR_LABELS: Record<string, string> = {
  google: 'Google Calendar',
  apple: 'Apple Calendar',
  outlook: 'Outlook',
  office365: 'Office 365',
  yahoo: 'Yahoo Calendar',
  ical: 'Download .ics',
};
