// Terminal version: applies the chosen text colour to the page and drives the picker in Settings (see terminal-colors.js).
import { t } from '../i18n/i18n.js';
import { BACKGROUND, PALETTES, checkCustom, inkOf, isHex, paletteOf, terminalColorVars } from './terminal-colors.js';

const ENABLED = import.meta.env.VITE_LOOK === 'terminal';
const VARIABLES = ['--a', '--a2', '--a3', '--acc', '--color-primary', '--color-highlight', '--color-text', '--color-text-secondary',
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
    const custom = document.getElementById('terminal-color-custom');
    const input = document.getElementById('setting-terminal-custom');
    custom.hidden = select.value !== 'custom';
    input.value = isHex(choice) ? choice : (inkOf(mode, choice) || (dark ? '#ffb000' : '#2a1c0d'));
    document.getElementById('terminal-color-hint').textContent = '';
}

function applyTerminalColors(settings, dark) {
    if (!ENABLED) return;
    paint(terminalColorVars(modeName(dark), settings.terminalColors?.[modeName(dark)]));
    renderField(settings, dark);
}

// `value` is a palette id, 'custom' or a '#rrggbb' colour from the picker. Returns true when the choice changed.
function chooseTerminalColor(settings, dark, value) {
    const mode = modeName(dark);
    const hint = document.getElementById('terminal-color-hint');
    let next = value;
    if (value === 'custom') next = document.getElementById('setting-terminal-custom').value;
    if (isHex(next)) {
        const problem = checkCustom(mode, next);
        if (problem) {
            hint.textContent = t('settings.textColor.hint.contrast', { ratio: '4,5' });
            return false;
        }
    }
    settings.terminalColors = { ...settings.terminalColors, [mode]: next };
    return true;
}

function resetTerminalColor(settings, dark) {
    const { [modeName(dark)]: removed, ...rest } = settings.terminalColors || {};
    settings.terminalColors = rest;
}

export { BACKGROUND, applyTerminalColors, chooseTerminalColor, resetTerminalColor };
