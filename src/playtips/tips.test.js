import { describe, expect, it } from 'vitest';
import { TIPS, tipsFor } from './tips.js';
import { ru } from '../i18n/locales/ru.js';
import { en } from '../i18n/locales/en.js';

describe('tipsFor', () => {
    it('gives a third-level arcane trickster tabaxi combos and cues', () => {
        const tips = tipsFor({ class: 'rogue', level: 3, race: 'tabaxi', subclass: { id: 'arcane-trickster' } });
        expect(tips.combo).toEqual(['hitAndRun', 'ambush', 'fakeCover', 'sleepStrike', 'longLeap', 'highGround']);
        expect(tips.if).toContain('manyFoes');
    });

    it('holds back advice for features not reached yet', () => {
        expect(tipsFor({ class: 'rogue', level: 1 }).combo).toEqual([]);
    });

    it('counts each class by its own levels', () => {
        const tips = tipsFor({ class: 'rogue', level: 3, classLevels: { rogue: 1, wizard: 2 } });
        expect(tips.combo).toEqual(['controlHide']);
    });

    it('has both texts in both languages for every tip', () => {
        for (const [, id] of Object.values(TIPS).flat()) for (const dictionary of [ru, en]) for (const part of ['title', 'text']) {
            expect(dictionary[`playtips.${id}.${part}`], `${id}.${part}`).toBeTruthy();
        }
    });
});
