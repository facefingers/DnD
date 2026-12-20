import { describe, expect, it } from 'vitest';
import { BACKGROUND, DEFAULT_PALETTE, scanOf, MIN_CONTRAST, PALETTES, backgroundOf, checkCustom, contrast, effectiveInk, inkOf, paletteOf, terminalColorVars } from './terminal-colors.js';

describe('terminal text colour', () => {
    it('every ready palette can be read on its background', () => {
        for (const mode of ['dark', 'light']) {
            for (const palette of PALETTES[mode].filter(entry => entry.ink)) {
                expect(contrast(palette.ink, BACKGROUND[mode]), `${mode} ${palette.id}`).toBeGreaterThanOrEqual(MIN_CONTRAST);
            }
        }
    });

    it('the stylesheet palettes (amber, classic) set nothing; no choice means the mode default', () => {
        expect(terminalColorVars('dark', 'amber')).toEqual({});
        expect(terminalColorVars('dark', undefined)).toEqual({});
        expect(terminalColorVars('dark', 'no-such-palette')).toEqual({});
        expect(terminalColorVars('light', 'classic')).toEqual({});
        expect(DEFAULT_PALETTE).toEqual({ dark: 'amber', light: 'amber' });
        expect(terminalColorVars('light', undefined)['--a']).toBe('#855600');
        expect(paletteOf('light', 'green')).toBe('amber');
        expect(paletteOf('dark', '#aabbcc')).toBe('custom');
    });

    it('a palette or custom colour sets one family of variables derived from the ink', () => {
        const vars = terminalColorVars('dark', 'green');
        expect(vars['--a']).toBe('#4cf56a');
        expect(vars['--acc']).toBe('#4cf56a');
        expect(vars['--color-primary']).toBe('#4cf56a');
        expect(vars['--hover']).toMatch(/^rgba\(76,245,106,/);
        expect(contrast(vars['--a2'], BACKGROUND.dark)).toBeLessThan(contrast(vars['--a'], BACKGROUND.dark));
        expect(terminalColorVars('dark', '#4CF56A')['--a']).toBe('#4cf56a');
    });

    it('in light mode the dimmer shades and borders still read as text', () => {
        for (const palette of PALETTES.light.filter(entry => entry.ink)) {
            const vars = terminalColorVars('light', palette.id);
            for (const name of ['--a', '--a2', '--a3', '--color-text-muted']) {
                expect(contrast(vars[name], BACKGROUND.light), `${palette.id} ${name}`).toBeGreaterThanOrEqual(MIN_CONTRAST);
            }
        }
        // a custom colour right at the limit: the shades are strengthened, never below the limit
        const edge = terminalColorVars('light', '#6a6a6a');
        expect(contrast(edge['--a3'], BACKGROUND.light)).toBeGreaterThanOrEqual(MIN_CONTRAST);
    });

    it('refuses a custom colour that cannot be read, and bad input', () => {
        expect(checkCustom('dark', '#101010')).toBe('contrast');
        expect(checkCustom('light', '#f0e8d0')).toBe('contrast');
        expect(checkCustom('dark', 'amber')).toBe('format');
        expect(checkCustom('dark', '#fff')).toBe('format');
        expect(checkCustom('dark', '#ffb000')).toBe('');
        expect(terminalColorVars('dark', '#101010')).toEqual({});
    });

    it('a palette id of the other mode is not a choice', () => {
        expect(inkOf('dark', 'blueBlack')).toBeNull();
        expect(inkOf('light', 'green')).toBe('#855600');
        expect(inkOf('dark', 'ice')).toBe('#7fd4ff');
        expect(PALETTES.dark.map(entry => entry.id)).toEqual(['amber', 'green', 'ice', 'violet', 'rose', 'lime', 'orange']);
    });

    it('the background can be chosen: it is set, the shades follow it, an unreadable pair is refused', () => {
        const vars = terminalColorVars('dark', 'green', '#102030');
        expect(vars['--bg']).toBe('#102030');
        expect(vars['--color-bg']).toBe('#102030');
        expect(vars['--color-card']).toBe('#102030');
        expect(vars['--a']).toBe('#4cf56a');
        // only the background changed: the stylesheet's ink is used for the shades
        expect(terminalColorVars('dark', 'amber', '#102030')['--a']).toBe('#ffb000');
        expect(effectiveInk('light', 'classic')).toBe('#2a1c0d');
        expect(backgroundOf('light', undefined)).toBe(BACKGROUND.light);
        expect(backgroundOf('light', '#FFFFFF')).toBe('#ffffff');
        // text and background of nearly the same brightness: nothing is applied
        expect(terminalColorVars('dark', 'green', '#4cf56a')).toEqual({});
        expect(checkCustom('dark', '#4cf56a', '#40e060')).toBe('contrast');
        expect(checkCustom('dark', '#4cf56a', '#000000')).toBe('');
    });

    it('a light background in the dark theme (and the other way round) gets shades that read', () => {
        const onLight = terminalColorVars('dark', '#14213d', '#ffffff');
        for (const name of ['--a', '--a2', '--a3', '--color-text-muted']) expect(contrast(onLight[name], '#ffffff'), name).toBeGreaterThanOrEqual(MIN_CONTRAST);
        const onDark = terminalColorVars('light', '#ffd27a', '#101820');
        expect(contrast(onDark['--a'], '#101820')).toBeGreaterThanOrEqual(MIN_CONTRAST);
        expect(contrast(onDark['--a2'], '#101820')).toBeLessThan(contrast(onDark['--a'], '#101820'));
    });

    it('Classic keeps its orange accent when only the background changes', () => {
        const vars = terminalColorVars('light', 'classic', '#ffffff');
        expect(vars['--a']).toBe('#2a1c0d');
        expect(vars['--color-primary']).toBe('#b3400d');
    });

    it('a chosen background keeps the stripes, in a shade that shows on it', () => {
        expect(terminalColorVars('dark', 'green', '#102030')['--scan']).toContain('rgba(0,0,0,.28)');
        expect(terminalColorVars('dark', 'green', '#000000')['--scan']).toContain('rgba(255,255,255');
        expect(terminalColorVars('light', undefined, '#fffdf5')['--scan']).toContain('rgba(0,0,0,.05)');
        expect(scanOf('#ffffff')).toMatch(/^repeating-linear-gradient\(0deg, /);
        // no chosen background: the stylesheet's own stripes stay (nothing is set)
        expect(terminalColorVars('dark', 'green')['--scan']).toBeUndefined();
    });
});
