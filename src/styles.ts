export const CSS = `
:host {
  display: inline-block;
  position: relative;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --atcb-bg: #fff;
  --atcb-bg-hover: #f0f4ff;
  --atcb-fg: #1a1a2e;
  --atcb-border: #d0d5dd;
  --atcb-shadow: 0 4px 16px rgba(0,0,0,.12);
  --atcb-radius: 8px;
  --atcb-accent: #4361ee;
  --atcb-accent-fg: #fff;
  --atcb-dropdown-bg: #fff;
  --atcb-dropdown-border: #e4e7ec;
}

:host([theme="dark"]) {
  --atcb-bg: #1e1e2e;
  --atcb-bg-hover: #2a2a3e;
  --atcb-fg: #e2e8f0;
  --atcb-border: #3a3a5c;
  --atcb-shadow: 0 4px 16px rgba(0,0,0,.4);
  --atcb-accent: #7c8ef7;
  --atcb-accent-fg: #fff;
  --atcb-dropdown-bg: #1e1e2e;
  --atcb-dropdown-border: #3a3a5c;
}

*, *::before, *::after { box-sizing: border-box; }

/* ── Trigger button ── */
.atcb-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: var(--atcb-accent);
  color: var(--atcb-accent-fg);
  border: none;
  border-radius: var(--atcb-radius);
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: filter .15s, transform .1s;
  white-space: nowrap;
  user-select: none;
}

.atcb-button:hover { filter: brightness(1.1); }
.atcb-button:active { transform: scale(.97); }

.atcb-button svg { flex-shrink: 0; }

/* Variants */
.atcb-button--flat {
  background: transparent;
  color: var(--atcb-accent);
  border: 1.5px solid var(--atcb-accent);
}
.atcb-button--flat:hover { background: var(--atcb-bg-hover); filter: none; }

.atcb-button--round { border-radius: 999px; }

.atcb-button--neumorphism {
  background: var(--atcb-bg);
  color: var(--atcb-fg);
  border: none;
  box-shadow: 5px 5px 10px rgba(0,0,0,.12), -5px -5px 10px rgba(255,255,255,.7);
}
.atcb-button--neumorphism:hover { box-shadow: 3px 3px 7px rgba(0,0,0,.12), -3px -3px 7px rgba(255,255,255,.7); filter: none; }

.atcb-button--text {
  background: transparent;
  color: var(--atcb-accent);
  padding: 4px 6px;
  text-decoration: underline;
}
.atcb-button--text:hover { filter: none; opacity: .8; }

/* ── Dropdown ── */
.atcb-dropdown {
  position: absolute;
  left: 0;
  top: calc(100% + 6px);
  min-width: 220px;
  background: var(--atcb-dropdown-bg);
  border: 1px solid var(--atcb-dropdown-border);
  border-radius: var(--atcb-radius);
  box-shadow: var(--atcb-shadow);
  z-index: 9999;
  overflow: hidden;
  transform-origin: top left;
  animation: atcb-open .15s ease;
}

.atcb-dropdown--up {
  top: unset;
  bottom: calc(100% + 6px);
  transform-origin: bottom left;
  animation: atcb-open-up .15s ease;
}

@keyframes atcb-open {
  from { opacity: 0; transform: scaleY(.9); }
  to   { opacity: 1; transform: scaleY(1); }
}
@keyframes atcb-open-up {
  from { opacity: 0; transform: scaleY(.9) translateY(4px); }
  to   { opacity: 1; transform: scaleY(1) translateY(0); }
}

.atcb-dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  font-size: 14px;
  color: var(--atcb-fg);
  cursor: pointer;
  transition: background .1s;
  text-decoration: none;
}

.atcb-dropdown-item:hover { background: var(--atcb-bg-hover); }

.atcb-dropdown-item img,
.atcb-dropdown-item svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

/* ── Overlay ── */
.atcb-overlay {
  position: fixed;
  inset: 0;
  z-index: 9998;
}

/* ── Chevron ── */
.atcb-chevron {
  margin-left: auto;
  transition: transform .2s;
}
.atcb-button[aria-expanded="true"] .atcb-chevron { transform: rotate(180deg); }
`;
