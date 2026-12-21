// Terminal version: the player picks the text colour, separately for dark and light mode (issue #90).
//
// One colour (the "ink") decides everything: the two dimmer shades, the borders, the hover tints and the accent are
// derived from it by mixing it with the background. The background of each mode can be chosen too (a '#rrggbb').
// A text or background colour that makes the pair unreadable (contrast below 4.5:1) is refused.
//
// A choice is a palette id ('green') or a custom colour ('#aabbcc'). No choice means the mode's default palette.
// A palette without an ink ('amber', 'classic') is the stylesheet's own colours and sets nothing.
// Pure: no DOM here, the page code in terminal-colors-ui.js applies the result.

const BACKGROUND = { dark: '#0b0905', light: '#f3ecdc' };
const MIN_CONTRAST = 4.5;

// Share of the ink in each shade (the rest is background). Taken from the amber and paper palettes of the stylesheet.
// 'dark' and 'light' here describe the background's brightness, not the theme: a light background gets the light shades.
const SHADES = {
    dark: { second: 0.77, third: 0.55 },
    light: { second: 0.79, third: 0.66 }
};
// The colours of theme-terminal.css, used when only the background is changed.
const STYLESHEET_INK = { dark: '#ffb000', light: '#2a1c0d' };
const CLASSIC_ACCENT = '#b3400d';

const PALETTES = {
    dark: [
        { id: 'amber', ink: null },
        { id: 'green', ink: '#4cf56a' },
        { id: 'ice', ink: '#7fd4ff' },
        { id: 'violet', ink: '#c4a0ff' },
        { id: 'rose', ink: '#ff7a90' },
        { id: 'lime', ink: '#c8f542' },
        { id: 'orange', ink: '#ff8a3d' }
    ],
    light: [
        { id: 'amber', ink: '#855600' },
        { id: 'blueBlack', ink: '#14213d' },
        { id: 'classic', ink: null },
        { id: 'greenBlack', ink: '#14301f' },
        { id: 'graphite', ink: '#2b2b2b' }
    ]
};
const DEFAULT_PALETTE = { dark: 'amber', light: 'amber' };

// The palette id a choice stands for: a valid id of the mode, 'custom' for a colour, otherwise the mode's default.
const paletteOf = (mode, choice) => (isHex(choice) ? 'custom'
    : (PALETTES[mode].some(palette => palette.id === choice) ? choice : DEFAULT_PALETTE[mode]));

const isHex = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);

function toRgb(hex) {
    return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
}

function toHex(rgb) {
    return '#' + rgb.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}

// share of `a` in the mix, the rest is `b`
function mix(a, b, share) {
    const [ra, rb] = [toRgb(a), toRgb(b)];
    return toHex(ra.map((v, i) => v * share + rb[i] * (1 - share)));
}

function luminance(hex) {
    const [r, g, b] = toRgb(hex).map(v => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

// The ink of a choice, or null for the stylesheet's own colours.
function inkOf(mode, choice) {
    if (isHex(choice)) return choice.toLowerCase();
    return PALETTES[mode].find(entry => entry.id === paletteOf(mode, choice)).ink;
}

// The background of a mode: the chosen colour, or the stylesheet's.
const backgroundOf = (mode, bgChoice) => (isHex(bgChoice) ? bgChoice.toLowerCase() : BACKGROUND[mode]);

// The text colour in use: the choice's ink, or the stylesheet's own for a palette without an ink.
const effectiveInk = (mode, choice) => inkOf(mode, choice) || STYLESHEET_INK[mode];

// Why a colour pair is refused, or '' when it is fine. `bg` is a '#rrggbb' (default: the mode's stylesheet background).
function checkCustom(mode, hex, bg = BACKGROUND[mode]) {
    if (!isHex(hex) || !isHex(bg)) return 'format';
    return contrast(hex, bg) >= MIN_CONTRAST ? '' : 'contrast';
}

const isLight = background => luminance(background) > 0.35;

// The faint horizontal stripes of the Terminal background, for a background the player chose: a slightly different
// shade of it. Near black they are lighter (black stripes would not show), on a light colour they are very faint.
function scanOf(background) {
    const level = luminance(background);
    const stripe = level < 0.002 ? 'rgba(255,255,255,.035)' : level > 0.35 ? 'rgba(0,0,0,.05)' : 'rgba(0,0,0,.28)';
    return `repeating-linear-gradient(0deg, ${stripe} 0 1px, transparent 1px 3px)`;
}

// Shade of the ink. On a light background it is strengthened until it reads as text (on a dark one it is used for borders).
function shade(ink, share, background) {
    if (!isLight(background)) return mix(ink, background, share);
    let value = share;
    while (value < 1 && contrast(mix(ink, background, value), background) < MIN_CONTRAST) value += 0.02;
    return mix(ink, background, Math.min(value, 1));
}

// The CSS variables a choice sets, or {} when both the text and the background are the stylesheet's own.
function terminalColorVars(mode, choice, bgChoice) {
    const background = backgroundOf(mode, bgChoice);
    const customBackground = isHex(bgChoice);
    const chosen = inkOf(mode, choice);
    if (!chosen && !customBackground) return {};
    const ink = chosen || STYLESHEET_INK[mode];
    if (checkCustom(mode, ink, background)) return {};
    const kind = isLight(background) ? 'light' : 'dark';
    const second = shade(ink, SHADES[kind].second, background);
    const third = shade(ink, SHADES[kind].third, background);
    // Classic keeps its orange accent when only the background changes.
    const accent = !chosen && mode === 'light' ? CLASSIC_ACCENT : ink;
    const [r, g, b] = toRgb(ink);
    return {
        ...(customBackground ? { '--bg': background, '--color-bg': background, '--color-card': background, '--scan': scanOf(background) } : {}),
        '--a': ink,
        '--a2': second,
        '--a3': third,
        '--acc': accent,
        '--color-primary': accent,
        '--color-highlight': accent,
        '--color-text': ink,
        '--color-text-secondary': second,
        '--color-text-muted': kind === 'dark' ? second : third,
        '--color-border': third,
        '--color-green': ink,
        '--hover': `rgba(${r},${g},${b},.08)`,
        '--hover2': `rgba(${r},${g},${b},.12)`
    };
}

export { BACKGROUND, DEFAULT_PALETTE, MIN_CONTRAST, PALETTES, backgroundOf, scanOf, checkCustom, contrast, effectiveInk, inkOf, isHex, paletteOf, terminalColorVars };
