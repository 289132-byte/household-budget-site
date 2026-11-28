// Appearance: skins and custom colours for the whole site. Every colour
// the stylesheet uses is a CSS variable, so a skin is just a table of
// variable values applied to <html>. The choice is remembered in local
// storage (key "hearth-theme") together with the resolved variable map,
// which the tiny inline script in index.html re-applies before first
// paint so a returning visitor never sees the default skin flash.

export const THEME_KEY = 'hearth-theme';

const LIGHT_SIDE = {
  '--side-card-bg': 'rgba(255, 255, 255, 0.09)',
  '--side-card-line': 'rgba(255, 255, 255, 0.16)',
  '--side-hover': 'rgba(255, 255, 255, 0.1)',
  '--side-value-bg': '#ffffff',
  '--card': '#ffffff',
};

export const SKINS = {
  ocean: {
    name: 'Ocean',
    blurb: 'Airy blue and white, deep navy ink — the original look.',
    vars: {
      ...LIGHT_SIDE,
      '--paper': '#f2f7fd',
      '--bg-top': '#eef5fc',
      '--card-bg': 'rgba(255, 255, 255, 0.88)',
      '--ink': '#16324f',
      '--ink-soft': '#5d7d9c',
      '--line': '#d8e7f4',
      '--blue': '#2563eb',
      '--money': '#4f46e5',
      '--navy': '#0f2a4a',
      '--sky': '#0ea5e9',
      '--rose': '#e05252',
      '--amber': '#eda33c',
      '--track': '#e2edf8',
      '--side-ink': '#d7e8f7',
      '--side-strong': '#ffffff',
      '--side-muted': '#a9c6e2',
      '--side-faint': '#7fa3c8',
      '--side-link': '#7dd3fc',
      '--nav-active-bg': '#ffffff',
      '--nav-active-ink': '#0f2a4a',
      '--brand-mark-ink': '#0f2a4a',
      '--shadow': '0 1px 2px rgba(22, 50, 79, 0.05), 0 8px 24px rgba(37, 99, 235, 0.07)',
    },
  },
  forest: {
    name: 'Forest',
    blurb: 'Soft greens and warm paper, bronze money figures.',
    vars: {
      ...LIGHT_SIDE,
      '--paper': '#f4f8f0',
      '--bg-top': '#edf4e6',
      '--card-bg': 'rgba(255, 255, 255, 0.9)',
      '--ink': '#22301f',
      '--ink-soft': '#5a6a58',
      '--line': '#dce6d2',
      '--blue': '#1d6a4f',
      '--money': '#b45309',
      '--navy': '#14532d',
      '--sky': '#2a9d8f',
      '--rose': '#d64545',
      '--amber': '#e0a526',
      '--track': '#e4edda',
      '--side-ink': '#dcebd4',
      '--side-strong': '#ffffff',
      '--side-muted': '#bcd6b2',
      '--side-faint': '#9db894',
      '--side-link': '#a3d9a5',
      '--nav-active-bg': '#ffffff',
      '--nav-active-ink': '#14532d',
      '--brand-mark-ink': '#14532d',
      '--shadow': '0 1px 2px rgba(34, 48, 31, 0.05), 0 8px 24px rgba(20, 83, 45, 0.09)',
    },
  },
  sunset: {
    name: 'Sunset',
    blurb: 'Warm cream, terracotta and a deep berry money accent.',
    vars: {
      ...LIGHT_SIDE,
      '--paper': '#fdf6ec',
      '--bg-top': '#fdeeda',
      '--card-bg': 'rgba(255, 255, 255, 0.9)',
      '--ink': '#4a2c1a',
      '--ink-soft': '#9a6a4f',
      '--line': '#f3ddc4',
      '--blue': '#ea580c',
      '--money': '#be185d',
      '--navy': '#7c2d12',
      '--sky': '#f59e0b',
      '--rose': '#dc2626',
      '--amber': '#f0a13c',
      '--track': '#f7e8d5',
      '--side-ink': '#fdeeda',
      '--side-strong': '#ffffff',
      '--side-muted': '#f0c39a',
      '--side-faint': '#d99a6c',
      '--side-link': '#fcd34d',
      '--nav-active-bg': '#ffffff',
      '--nav-active-ink': '#7c2d12',
      '--brand-mark-ink': '#7c2d12',
      '--shadow': '0 1px 2px rgba(74, 44, 26, 0.05), 0 8px 24px rgba(124, 45, 18, 0.1)',
    },
  },
  violet: {
    name: 'Violet',
    blurb: 'Lavender whites and royal purple, fuchsia money figures.',
    vars: {
      ...LIGHT_SIDE,
      '--paper': '#f6f3fd',
      '--bg-top': '#efe9fb',
      '--card-bg': 'rgba(255, 255, 255, 0.9)',
      '--ink': '#2e1a4f',
      '--ink-soft': '#7a68a6',
      '--line': '#ddd2f2',
      '--blue': '#7c3aed',
      '--money': '#c026d3',
      '--navy': '#3b1470',
      '--sky': '#a78bfa',
      '--rose': '#e05252',
      '--amber': '#eda33c',
      '--track': '#e9e2f8',
      '--side-ink': '#e6dcfb',
      '--side-strong': '#ffffff',
      '--side-muted': '#c4b0ea',
      '--side-faint': '#9d86cc',
      '--side-link': '#c4b5fd',
      '--nav-active-bg': '#ffffff',
      '--nav-active-ink': '#3b1470',
      '--brand-mark-ink': '#3b1470',
      '--shadow': '0 1px 2px rgba(46, 26, 79, 0.05), 0 8px 24px rgba(124, 58, 237, 0.1)',
    },
  },
  rose: {
    name: 'Rose',
    blurb: 'Blush pink and white with a deep berry sidebar.',
    vars: {
      ...LIGHT_SIDE,
      '--paper': '#fdf3f5',
      '--bg-top': '#fdeef1',
      '--card-bg': 'rgba(255, 255, 255, 0.9)',
      '--ink': '#4f1a2a',
      '--ink-soft': '#a05a70',
      '--line': '#f4d3dc',
      '--blue': '#db2777',
      '--money': '#6d28d9',
      '--navy': '#831843',
      '--sky': '#fb7185',
      '--rose': '#dc2626',
      '--amber': '#eda33c',
      '--track': '#f9e2e9',
      '--side-ink': '#fbdce6',
      '--side-strong': '#ffffff',
      '--side-muted': '#eda9bd',
      '--side-faint': '#cf7f9c',
      '--side-link': '#fda4af',
      '--nav-active-bg': '#ffffff',
      '--nav-active-ink': '#831843',
      '--brand-mark-ink': '#831843',
      '--shadow': '0 1px 2px rgba(79, 26, 42, 0.05), 0 8px 24px rgba(190, 24, 93, 0.09)',
    },
  },
  midnight: {
    name: 'Midnight',
    blurb: 'Dark navy and slate surfaces, light text, gold money figures.',
    vars: {
      '--paper': '#0b1220',
      '--bg-top': '#0e1628',
      '--card-bg': 'rgba(21, 32, 51, 0.92)',
      '--card': '#152033',
      '--ink': '#e6eef8',
      '--ink-soft': '#93a7c0',
      '--line': '#263650',
      '--blue': '#38bdf8',
      '--money': '#fbbf24',
      '--navy': '#060b16',
      '--sky': '#22d3ee',
      '--rose': '#fb7185',
      '--amber': '#fb923c',
      '--track': '#1e2c44',
      '--side-ink': '#dbe7f5',
      '--side-strong': '#ffffff',
      '--side-muted': '#7d94b3',
      '--side-faint': '#5b718f',
      '--side-card-bg': 'rgba(255, 255, 255, 0.06)',
      '--side-card-line': 'rgba(255, 255, 255, 0.12)',
      '--side-hover': 'rgba(255, 255, 255, 0.08)',
      '--side-value-bg': '#152033',
      '--side-link': '#7dd3fc',
      '--nav-active-bg': '#e6eef8',
      '--nav-active-ink': '#0b1220',
      '--brand-mark-ink': '#082f49',
      '--shadow': '0 1px 2px rgba(0, 0, 0, 0.4), 0 8px 24px rgba(0, 0, 0, 0.35)',
    },
  },
};

export const SKIN_ORDER = ['ocean', 'forest', 'sunset', 'violet', 'rose', 'midnight'];
export const DEFAULT_THEME = { skin: 'ocean', accent: null, money: null };

function loadSaved() {
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    if (!raw) return { ...DEFAULT_THEME };
    const parsed = JSON.parse(raw);
    if (!parsed || !SKINS[parsed.skin]) return { ...DEFAULT_THEME };
    return {
      skin: parsed.skin,
      accent: typeof parsed.accent === 'string' ? parsed.accent : null,
      money: typeof parsed.money === 'string' ? parsed.money : null,
    };
  } catch {
    return { ...DEFAULT_THEME };
  }
}

let theme = loadSaved();

// The full variable map a theme state resolves to: the skin's palette
// with any custom accent / money colours laid over it.
export function resolvedVars(state = theme) {
  const vars = { ...SKINS[state.skin].vars };
  if (state.accent) vars['--blue'] = state.accent;
  if (state.money) vars['--money'] = state.money;
  return vars;
}

export function getTheme() {
  return { ...theme };
}

export function isCustom() {
  return Boolean(theme.accent || theme.money);
}

// Apply the current theme to the document and remember it, including
// the resolved map the pre-paint inline script re-applies next visit.
export function applyTheme() {
  const vars = resolvedVars();
  const root = document.documentElement;
  for (const [name, value] of Object.entries(vars)) root.style.setProperty(name, value);
  try {
    window.localStorage.setItem(THEME_KEY, JSON.stringify({ ...theme, vars }));
  } catch {
    // Storage unavailable (private mode): the theme still applies live.
  }
}

export function setSkin(skinId) {
  if (!SKINS[skinId]) return;
  theme = { skin: skinId, accent: null, money: null };
  applyTheme();
}

export function setCustomColor(which, value) {
  if (which === 'accent') theme = { ...theme, accent: value };
  if (which === 'money') theme = { ...theme, money: value };
  applyTheme();
}

export function resetCustomColors() {
  theme = { ...theme, accent: null, money: null };
  applyTheme();
}

// Called once on load: the inline script already painted the saved
// variables; this re-applies from the same state so both always agree.
export function initTheme() {
  applyTheme();
}
