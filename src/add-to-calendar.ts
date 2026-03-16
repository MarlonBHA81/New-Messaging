import type { CalendarEvent, CalendarType, AddToCalendarConfig } from './types.js';
import { getCalendarUrl, downloadICS } from './calendar-generator.js';
import { CSS } from './styles.js';
import { ICONS, CALENDAR_LABELS } from './icons.js';

const ALL_OPTIONS: CalendarType[] = ['google', 'apple', 'outlook', 'office365', 'yahoo', 'ical'];

/**
 * <add-to-calendar> Web Component
 *
 * Attributes (all optional except title/start/end):
 *   title, start, end, description, location, timezone, all-day,
 *   organizer, organizer-email,
 *   label, options (comma-separated), button-style, trigger, theme,
 *   dropdown-direction
 */
export class AddToCalendarElement extends HTMLElement {
  static observedAttributes = [
    'title', 'start', 'end', 'description', 'location', 'timezone',
    'all-day', 'organizer', 'organizer-email',
    'label', 'options', 'button-style', 'trigger', 'theme', 'dropdown-direction',
  ];

  private shadow: ShadowRoot;
  private _open = false;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this._applyTheme();
    this._render();
    this._attachListeners();
  }

  disconnectedCallback() {
    this._removeOverlay();
  }

  attributeChangedCallback() {
    if (this.isConnected) {
      this._applyTheme();
      this._render();
      this._attachListeners();
    }
  }

  // ── Helpers ──────────────────────────────────────────────────────────────

  private _getEvent(): CalendarEvent {
    return {
      title: this.getAttribute('title') ?? 'Untitled Event',
      start: this.getAttribute('start') ?? new Date().toISOString(),
      end: this.getAttribute('end') ?? new Date(Date.now() + 3600_000).toISOString(),
      description: this.getAttribute('description') ?? undefined,
      location: this.getAttribute('location') ?? undefined,
      timezone: this.getAttribute('timezone') ?? undefined,
      allDay: this.hasAttribute('all-day') || this.getAttribute('all-day') === 'true',
      organizer: this.getAttribute('organizer') ?? undefined,
      organizerEmail: this.getAttribute('organizer-email') ?? undefined,
    };
  }

  private _getConfig(): AddToCalendarConfig {
    const optionsAttr = this.getAttribute('options');
    const options: CalendarType[] = optionsAttr
      ? (optionsAttr.split(',').map(s => s.trim()) as CalendarType[])
      : ALL_OPTIONS;

    return {
      label: this.getAttribute('label') ?? 'Add to Calendar',
      options,
      buttonStyle: (this.getAttribute('button-style') as AddToCalendarConfig['buttonStyle']) ?? 'default',
      trigger: (this.getAttribute('trigger') as AddToCalendarConfig['trigger']) ?? 'click',
      theme: (this.getAttribute('theme') as AddToCalendarConfig['theme']) ?? 'auto',
      dropdownDirection: (this.getAttribute('dropdown-direction') as AddToCalendarConfig['dropdownDirection']) ?? 'down',
    };
  }

  private _applyTheme() {
    const theme = this.getAttribute('theme') ?? 'auto';
    if (theme === 'auto') {
      this.removeAttribute('theme');
      // Re-set to auto via media query logic
      const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (dark) this.setAttribute('theme', 'dark');
    }
  }

  // ── Rendering ─────────────────────────────────────────────────────────────

  private _render() {
    const config = this._getConfig();
    const styleEl = document.createElement('style');
    styleEl.textContent = CSS;

    const btnClass = [
      'atcb-button',
      config.buttonStyle !== 'default' ? `atcb-button--${config.buttonStyle}` : '',
    ].filter(Boolean).join(' ');

    const btn = document.createElement('button');
    btn.className = btnClass;
    btn.setAttribute('aria-haspopup', 'true');
    btn.setAttribute('aria-expanded', String(this._open));
    btn.innerHTML = `${ICONS.calendarPlus}<span>${config.label}</span>${ICONS.chevronDown}`;

    this.shadow.replaceChildren(styleEl, btn);

    if (this._open) {
      this._renderDropdown(config);
    }
  }

  private _renderDropdown(config: AddToCalendarConfig) {
    const event = this._getEvent();
    const upward = config.dropdownDirection === 'up';

    const dropdown = document.createElement('div');
    dropdown.className = `atcb-dropdown${upward ? ' atcb-dropdown--up' : ''}`;
    dropdown.setAttribute('role', 'menu');

    for (const type of config.options ?? ALL_OPTIONS) {
      const url = getCalendarUrl(type, event);
      const item = document.createElement(url ? 'a' : 'button');
      item.className = 'atcb-dropdown-item';
      item.setAttribute('role', 'menuitem');
      if (url && item instanceof HTMLAnchorElement) {
        item.href = url;
        item.target = '_blank';
        item.rel = 'noopener noreferrer';
      }
      item.innerHTML = `${ICONS[type] ?? ''}<span>${CALENDAR_LABELS[type] ?? type}</span>`;

      if (!url) {
        item.addEventListener('click', () => {
          downloadICS(event);
          this._close();
        });
      } else {
        item.addEventListener('click', () => this._close());
      }

      dropdown.appendChild(item);
    }

    this.shadow.appendChild(dropdown);
  }

  // ── Open / Close ─────────────────────────────────────────────────────────

  private _open_dropdown() {
    if (this._open) return;
    this._open = true;
    this._render();
    // Overlay to close on outside click
    this._createOverlay();
    const btn = this.shadow.querySelector('.atcb-button') as HTMLButtonElement | null;
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  private _close() {
    if (!this._open) return;
    this._open = false;
    this._removeOverlay();
    this._render();
  }

  private _createOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'atcb-overlay';
    overlay.addEventListener('click', () => this._close(), { once: true });
    this.shadow.appendChild(overlay);
  }

  private _removeOverlay() {
    this.shadow.querySelector('.atcb-overlay')?.remove();
  }

  // ── Event listeners ───────────────────────────────────────────────────────

  private _attachListeners() {
    const btn = this.shadow.querySelector('.atcb-button');
    if (!btn) return;

    const config = this._getConfig();

    if (config.trigger === 'hover') {
      btn.addEventListener('mouseenter', () => this._open_dropdown());
      this.addEventListener('mouseleave', () => this._close());
    } else {
      btn.addEventListener('click', () => {
        this._open ? this._close() : this._open_dropdown();
      });
    }

    // Keyboard: Enter/Space to open, Escape to close
    btn.addEventListener('keydown', (e) => {
      const ke = e as KeyboardEvent;
      if (ke.key === 'Enter' || ke.key === ' ') {
        e.preventDefault();
        this._open ? this._close() : this._open_dropdown();
      }
      if (ke.key === 'Escape') this._close();
    });
  }
}

// ── Register custom element ───────────────────────────────────────────────────

if (!customElements.get('add-to-calendar')) {
  customElements.define('add-to-calendar', AddToCalendarElement);
}
