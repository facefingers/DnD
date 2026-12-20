// Terminal version: the player picks the text colour, separately for dark and light mode (issue #90).
//
// One colour (the "ink") decides everything: the two dimmer shades, the borders, the hover tints and the accent are
// derived from it by mixing it with the background. The background of each mode stays fixed. A custom colour that
// cannot be read against the background (contrast below 4.5:1) is refused.
//
// A choice is a palette id ('green') or a custom colour ('#aabbcc'). No choice means the mode's default palette.
// A palette without an ink ('amber', 'classic') is the stylesheet's own colours and sets nothing.
// Pure: no DOM here, the page code in terminal-colors-ui.js applies the result.

const BACKGROUND = { dark: '#0b0905', light: '#f3ecdc' };
const MIN_CONTRAST = 4.5;

// Share of the ink in each shade (the rest is background). Taken from the amber and paper palettes of the stylesheet.
const SHADES = {
    dark: { second: 0.77, third: 0.4 },
    light: { second: 0.79, third: 0.66 }
};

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
        { id: 'blueBlack', ink: '#14213d' },
        { id: 'classic', ink: null },
        { id: 'greenBlack', ink: '#14301f' },
        { id: 'graphite', ink: '#2b2b2b' }
    ]
};
const DEFAULT_PALETTE = { dark: 'amber', light: 'blueBlack' };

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

// Why a custom colour is refused, or '' when it is fine.
function checkCustom(mode, hex) {
    if (!isHex(hex)) return 'format';
    return contrast(hex, BACKGROUND[mode]) >= MIN_CONTRAST ? '' : 'contrast';
}

// Shade of the ink in the light mode, strengthened until it reads as text (the dark mode uses it only for borders).
function shade(mode, ink, share) {
    const background = BACKGROUND[mode];
    if (mode === 'dark') return mix(ink, background, share);
    let value = share;
    while (value < 1 && contrast(mix(ink, background, value), background) < MIN_CONTRAST) value += 0.02;
    return mix(ink, background, Math.min(value, 1));
}

// The CSS variables a choice sets, or {} for the default.
function terminalColorVars(mode, choice) {
    const ink = inkOf(mode, choice);
    if (!ink || checkCustom(mode, ink)) return {};
    const second = shade(mode, ink, SHADES[mode].second);
    const third = shade(mode, ink, SHADES[mode].third);
    const [r, g, b] = toRgb(ink);
    return {
        '--a': ink,
        '--a2': second,
        '--a3': third,
        '--acc': ink,
        '--color-primary': ink,
        '--color-highlight': ink,
        '--color-text': ink,
        '--color-text-secondary': second,
        '--color-text-muted': mode === 'dark' ? second : third,
        '--color-border': third,
        '--color-green': ink,
        '--hover': `rgba(${r},${g},${b},.08)`,
        '--hover2': `rgba(${r},${g},${b},.12)`
    };
}

export { BACKGROUND, DEFAULT_PALETTE, MIN_CONTRAST, PALETTES, checkCustom, contrast, inkOf, isHex, paletteOf, terminalColorVars };
