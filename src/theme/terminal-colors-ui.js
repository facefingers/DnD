// Terminal version: applies the chosen text colour to the page and drives the picker in Settings (see terminal-colors.js).
import { t } from '../i18n/i18n.js';
import { PALETTES, backgroundOf, checkCustom, effectiveInk, inkOf, isHex, paletteOf, terminalColorVars } from './terminal-colors.js';

const ENABLED = import.meta.env.VITE_LOOK === 'terminal';
const VARIABLES = ['--bg', '--color-bg', '--color-card', '--scan', '--a', '--a2', '--a3', '--acc', '--color-primary', '--color-highlight', '--color-text', '--color-text-secondary',
    '--color-text-muted', '--color-border', '--color-green', '--hover', '--hover2'];

const modeName = dark => (dark ? 'dark' : 'light');

// The light mode sets its variables on <body>, so both <html> and <body> get the choice.
function paint(vars) {
    for (const element of [document.documentElement, document.body]) {
        if (!element) continue;
        VARIABLES.forEach(name => element.style.removeProperty(name));
        Object.entries(vars).forEach(([name, value]) => element.style.setProperty(name, value));
    }
}

function renderField(settings, dark) {
    const field = document.getElementById('setting-terminal-color');
    if (!field) return;
    field.hidden = false;
    const mode = modeName(dark);
    const choice = settings.terminalColors?.[mode];
    const select = document.getElementById('setting-terminal-palette');
    select.innerHTML = [...PALETTES[mode].map(palette => `<option value="${palette.id}">${t(`settings.textColor.palette.${palette.id}`)}</option>`),
        `<option value="custom">${t('settings.textColor.custom')}</option>`].join('');
    select.value = paletteOf(mode, choice);
    // Both colour inputs always show the colours in use.
    document.getElementById('setting-terminal-custom').value = effectiveInk(mode, choice);
    document.getElementById('setting-terminal-bg').value = backgroundOf(mode, settings.terminalBackgrounds?.[mode]);
    document.getElementById('terminal-color-hint').textContent = '';
}

function applyTerminalColors(settings, dark) {
    if (!ENABLED) return;
    const mode = modeName(dark);
    paint(terminalColorVars(mode, settings.terminalColors?.[mode], settings.terminalBackgrounds?.[mode]));
    renderField(settings, dark);
}

// `value` is a palette id, 'custom' or a '#rrggbb' colour from the picker. Returns true when the choice changed.
function chooseTerminalColor(settings, dark, value) {
    const mode = modeName(dark);
    const hint = document.getElementById('terminal-color-hint');
    let next = value;
    if (value === 'custom') next = document.getElementById('setting-terminal-custom').value;
    // A choice must stay readable on the background in use.
    const ink = inkOf(mode, next) || effectiveInk(mode, next);
    if (checkCustom(mode, ink, backgroundOf(mode, settings.terminalBackgrounds?.[mode]))) {
        hint.textContent = t('settings.textColor.hint.contrast', { ratio: '4,5' });
        return false;
    }
    settings.terminalColors = { ...settings.terminalColors, [mode]: next };
    return true;
}

// `hex` is a '#rrggbb' from the background colour input. Returns true when the background changed.
function chooseTerminalBackground(settings, dark, hex) {
    const mode = modeName(dark);
    const hint = document.getElementById('terminal-color-hint');
    if (checkCustom(mode, effectiveInk(mode, settings.terminalColors?.[mode]), hex)) {
        hint.textContent = t('settings.background.hint.contrast', { ratio: '4,5' });
        return false;
    }
    settings.terminalBackgrounds = { ...settings.terminalBackgrounds, [mode]: hex.toLowerCase() };
    return true;
}

function resetTerminalColor(settings, dark) {
    const mode = modeName(dark);
    const { [mode]: removedInk, ...colors } = settings.terminalColors || {};
    const { [mode]: removedBackground, ...backgrounds } = settings.terminalBackgrounds || {};
    settings.terminalColors = colors;
    settings.terminalBackgrounds = backgrounds;
}

export { applyTerminalColors, chooseTerminalBackground, chooseTerminalColor, resetTerminalColor };
