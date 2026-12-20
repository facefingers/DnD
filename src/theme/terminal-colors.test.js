import { describe, expect, it } from 'vitest';
import { BACKGROUND, DEFAULT_PALETTE, MIN_CONTRAST, PALETTES, checkCustom, contrast, inkOf, paletteOf, terminalColorVars } from './terminal-colors.js';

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
        expect(DEFAULT_PALETTE).toEqual({ dark: 'amber', light: 'blueBlack' });
        expect(terminalColorVars('light', undefined)['--a']).toBe('#14213d');
        expect(paletteOf('light', 'green')).toBe('blueBlack');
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
        expect(inkOf('light', 'green')).toBe('#14213d');
        expect(inkOf('dark', 'ice')).toBe('#7fd4ff');
        expect(PALETTES.dark.map(entry => entry.id)).toEqual(['amber', 'green', 'ice', 'violet', 'rose', 'lime', 'orange']);
    });
});
