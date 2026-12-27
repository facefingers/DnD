import { describe, expect, it } from 'vitest';
import { CLASS_FEATURES } from '../en/class-features.js';
import { withExtraSubclasses } from '../extra-subclasses.js';
import { SUBCLASS_FEATURES, subclassFeatures, withSubclassFeatures } from './index.js';

const LEVELS = {
    barbarian: [3, 6, 10, 14], bard: [3, 6, 14], cleric: [1, 2, 6, 8, 17], druid: [2, 6, 10, 14],
    fighter: [3, 7, 10, 15, 18], monk: [3, 6, 11, 17], paladin: [3, 7, 15, 20], ranger: [3, 7, 11, 15],
    rogue: [3, 9, 13, 17], sorcerer: [1, 6, 14, 18], warlock: [1, 6, 10, 14], wizard: [2, 6, 10, 14]
};
const all = withExtraSubclasses(CLASS_FEATURES, 'en', ['xge', 'tce']);

describe('subclass features', () => {
    it('covers every subclass offered, at its class’s levels', () => {
        const offered = [];
        for (const [classId, info] of Object.entries(all)) {
            for (const { index } of info.subclasses) {
                offered.push(index);
                const rows = SUBCLASS_FEATURES[index];
                expect(rows, index).toBeDefined();
                for (const row of rows) {
                    expect(LEVELS[classId], `${index} ${row[1]}`).toContain(row[0]);
                    expect(row.filter(Boolean), index).toHaveLength(5);
                }
                expect(rows[0][0], index).toBe(LEVELS[classId][0]);
                for (const locale of ['ru', 'en']) {
                    const names = subclassFeatures(index, locale, 20, 1).map(feature => feature.name);
                    expect(new Set(names).size, `${index} ${locale} names`).toBe(names.length);
                }
            }
        }
        expect(Object.keys(SUBCLASS_FEATURES).sort()).toEqual(offered.sort());
    });

    it('gives one level or a range', () => {
        expect(subclassFeatures('berserker', 'en', 6).map(f => f.name)).toEqual(['Mindless Rage']);
        expect(subclassFeatures('berserker', 'ru', 6, 1)).toHaveLength(2);
        expect(subclassFeatures(null, 'en', 6)).toEqual([]);
    });

    it('replaces the placeholder in a level preview', () => {
        const preview = { level: 6, features: [{ id: 'x', kind: 'subclassFeature' }] };
        expect(withSubclassFeatures(preview, 'berserker', 'en').features.map(f => f.name)).toEqual(['Mindless Rage']);
        expect(withSubclassFeatures(preview, null, 'en')).toBe(preview);
    });
});
