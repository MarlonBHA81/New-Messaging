export interface CalendarEvent {
  /** Event title */
  title: string;
  /** Start date/time in ISO 8601 format (e.g. "2024-06-15T10:00:00") or "YYYY-MM-DD" for all-day */
  start: string;
  /** End date/time in ISO 8601 format or "YYYY-MM-DD" for all-day */
  end: string;
  /** Optional event description */
  description?: string;
  /** Optional event location */
  location?: string;
  /**
   * IANA timezone name (e.g. "America/New_York").
   * Omit or set to "UTC" for UTC times.
   * Set to "floating" for events without a specific timezone.
   */
  timezone?: string;
  /** Optional organizer name */
  organizer?: string;
  /** Optional organizer email */
  organizerEmail?: string;
  /** Whether this is an all-day event */
  allDay?: boolean;
}

export type CalendarType = 'google' | 'apple' | 'outlook' | 'office365' | 'yahoo' | 'ical';

export interface CalendarOption {
  type: CalendarType;
  label: string;
  icon: string;
}

export interface AddToCalendarConfig {
  /** Button label text */
  label?: string;
  /** Which calendar options to show */
  options?: CalendarType[];
  /** Button style variant */
  buttonStyle?: 'default' | 'flat' | 'round' | 'neumorphism' | 'text';
  /** Trigger: 'click' (default) or 'hover' */
  trigger?: 'click' | 'hover';
  /** Light or dark theme */
  theme?: 'light' | 'dark' | 'auto';
  /** Custom CSS class */
  customClass?: string;
  /** Dropdown opens upward */
  dropdownDirection?: 'down' | 'up';
}
