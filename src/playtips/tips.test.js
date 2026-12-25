import { describe, expect, it } from 'vitest';
import { CLASS_TIPS, GENERAL, RACE_TIPS, SUBCLASS_TIPS, tipsFor } from './tips.js';
import { ru } from '../i18n/locales/ru.js';
import { en } from '../i18n/locales/en.js';

describe('tipsFor', () => {
    it('gives a third-level arcane trickster tabaxi their own advice', () => {
        expect(tipsFor({ class: 'rogue', level: 3, race: 'tabaxi', subclass: { id: 'arcane-trickster' } }))
            .toEqual(['sneakAttack', 'expertise', 'cunningAction', 'mageHand', 'trickSpells', 'feline', 'climb', ...GENERAL]);
    });

    it('counts each class by its own levels', () => {
        const tips = tipsFor({ class: 'rogue', level: 3, classLevels: { rogue: 1, wizard: 2 } });
        expect(tips).toContain('rituals');
        expect(tips).not.toContain('cunningAction');
    });

    it('holds back advice for features not reached yet', () => {
        expect(tipsFor({ class: 'rogue', level: 1 })).not.toContain('cunningAction');
    });

    it('has both texts in both languages for every tip', () => {
        const ids = [...GENERAL, ...Object.values(RACE_TIPS).flat(),
            ...[...Object.values(CLASS_TIPS), ...Object.values(SUBCLASS_TIPS)].flat().map(([id]) => id)];
        for (const id of ids) for (const dictionary of [ru, en]) for (const part of ['title', 'text']) {
            expect(dictionary[`playtips.${id}.${part}`], `${id}.${part}`).toBeTruthy();
        }
    });
});
