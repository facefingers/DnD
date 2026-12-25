import { describe, expect, it } from 'vitest';
import { loadClassProgression, loadFeatureText } from '../data/catalog/reference.js';
import { getProficiencyBonus } from '../domain/calculations.js';
import { levelUpPreview, maxSpellLevel, slotsForLevel } from './progression.js';

const CLASSES = ['barbarian', 'bard', 'cleric', 'druid', 'fighter', 'monk', 'paladin', 'ranger', 'rogue', 'sorcerer', 'warlock', 'wizard'];
const CASTERS = ['bard', 'cleric', 'druid', 'paladin', 'ranger', 'sorcerer', 'warlock', 'wizard'];
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

async function load(edition, locale = 'en') {
    const [progression, text] = await Promise.all([loadClassProgression(edition), loadFeatureText(edition, locale)]);
    return { progression, featureText: text.data, textLocale: text.locale };
}
const preview = async (edition, classId, level, locale) => levelUpPreview({ edition, classId, level, ...await load(edition, locale) });

for (const edition of ['2014', '2024']) {
    describe(`every SRD class, levels 2-20, ${edition}`, () => {
        for (const classId of CLASSES) {
            it(classId, async () => {
                const data = await load(edition);
                expect(data.progression[classId]).toHaveLength(20);
                let subclassChoices = 0;
                let asi = 0;
                for (const level of range(2, 20)) {
                    const p = levelUpPreview({ edition, classId, level, ...data });
                    expect(p.profBonus.to, `${classId} ${level}`).toBe(getProficiencyBonus(level));
                    expect(p.profBonus.changed).toBe(getProficiencyBonus(level) !== getProficiencyBonus(level - 1));
                    for (const feature of p.features) {
                        expect(feature.name, feature.id).not.toBe(feature.id);
                        expect(feature.description.length, feature.id).toBeGreaterThan(0);
                    }
                    subclassChoices += p.choices.filter(c => c.type === 'subclass').length;
                    asi += p.choices.filter(c => c.type === 'asi').length;
                    if (!CASTERS.includes(classId) || (classId === 'paladin' || classId === 'ranger') && level < 2) continue;
                    // Slots never shrink as a caster levels (Warlock pact slots swap in place and are checked separately).
                    if (classId !== 'warlock') expect(p.slots.to.reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(p.slots.from.reduce((a, b) => a + b, 0));
                }
                // Level 1 gives the Cleric, Sorcerer and Warlock (2014) their subclass at creation, so only later levels count here.
                const atCreation = edition === '2014' && ['cleric', 'sorcerer', 'warlock'].includes(classId);
                expect(subclassChoices).toBe(atCreation ? 0 : 1);
                expect(asi).toBeGreaterThanOrEqual(4);
            });
        }
    });
}

describe('the 2014 ability score improvement count matches the class table', () => {
    it('one ASI feature per +1 in ability_score_bonuses', async () => {
        const { progression } = await load('2014');
        // The SRD table counts 5 for the Rogue, which also has an ASI at 10: its 6 features are right, so it is skipped.
        for (const classId of CLASSES.filter(id => id !== 'rogue')) {
            const rows = progression[classId];
            const features = rows.reduce((n, row) => n + row.features.filter(id => /ability-score-improvement/.test(id)).length, 0);
            expect(features, classId).toBe(rows[19].abilityScoreImprovements);
        }
    });
});

describe('known levels', () => {
    it('2014 Wizard level 3: second-level slots and spells arrive', async () => {
        const p = await preview('2014', 'wizard', 3);
        expect(p.slots).toMatchObject({ from: [3, 0, 0, 0, 0, 0, 0, 0, 0], to: [4, 2, 0, 0, 0, 0, 0, 0, 0], changed: true });
        expect(p.newSpellLevel).toBe(2);
        expect(p.cantrips).toEqual({ from: 3, to: 3 });
    });

    it('2014 Wizard level 2 asks for the arcane tradition', async () => {
        const p = await preview('2014', 'wizard', 2);
        expect(p.features.map(f => [f.id, f.kind])).toContainEqual(['arcane-tradition', 'subclass']);
        expect(p.choices).toEqual([{ type: 'subclass' }, { type: 'spells' }]); // a wizard also copies two spells every level
    });

    it('2014 Wizard level 4: an ability score improvement and a fourth cantrip', async () => {
        const p = await preview('2014', 'wizard', 4);
        expect(p.choices).toEqual([{ type: 'asi' }, { type: 'spells' }]);
        expect(p.cantrips).toEqual({ from: 3, to: 4 });
    });

    it('2014 Barbarian: path at 3, a path feature at 6, Extra Attack at 5, proficiency bonus at 5', async () => {
        expect((await preview('2014', 'barbarian', 3)).choices).toEqual([{ type: 'subclass' }]);
        expect((await preview('2014', 'barbarian', 6)).features.find(f => f.id === 'primal-path-improvement-1').kind).toBe('subclassFeature');
        const five = await preview('2014', 'barbarian', 5);
        expect(five.features.map(f => f.id)).toContain('barbarian-extra-attack');
        expect(five.profBonus).toEqual({ from: 2, to: 3, changed: true });
    });

    it('2024 Fighter level 3 picks a subclass and level 5 gets Extra Attack', async () => {
        expect((await preview('2024', 'fighter', 3)).choices).toEqual([{ type: 'subclass' }]);
        expect((await preview('2024', 'fighter', 5)).features.map(f => f.id)).toContain('fighter-extra-attack');
    });

    it('2024 Wizard prepares more spells as levels pass', async () => {
        const p = await preview('2024', 'wizard', 2);
        expect(p.spells).toEqual({ kind: 'prepared', from: 4, to: 5 });
    });

    it('2024 level 19 offers an epic boon', async () => {
        expect((await preview('2024', 'cleric', 19)).choices).toEqual([{ type: 'epic-boon' }, { type: 'spells' }]);
    });

    it('2024 later subclass features are placeholders, not new choices', async () => {
        const p = await preview('2024', 'barbarian', 6);
        expect(p.choices).toEqual([]);
        expect(p.features.find(f => f.id === 'barbarian-subclass').kind).toBe('subclassFeature');
    });

    it('a Warlock keeps a few slots and raises their level (pact magic)', async () => {
        const p = await preview('2014', 'warlock', 3);
        expect(maxSpellLevel(p.slots.to)).toBe(2);
        expect(p.newSpellLevel).toBe(2);
    });

    it('a Fighter level-up owes no spells, a 2014 Cleric only at new cantrips', async () => {
        expect((await preview('2014', 'fighter', 4)).choices).toEqual([{ type: 'asi' }]);
        expect((await preview('2014', 'cleric', 2)).choices.map(c => c.type)).not.toContain('spells');
        expect((await preview('2014', 'cleric', 4)).choices.map(c => c.type)).toContain('spells');
    });

    it('a non-caster has no slots, cantrips or spells', async () => {
        const p = await preview('2014', 'fighter', 5);
        expect(p.slots.changed).toBe(false);
        expect(p.cantrips).toBeNull();
        expect(p.spells).toBeNull();
    });

    it('refuses a level the class does not have', async () => {
        await expect(preview('2014', 'wizard', 21)).rejects.toThrow();
    });
});

describe('slots as the sheet stores them', () => {
    it('keeps used slots up to the new total', async () => {
        const { progression } = await load('2014');
        expect(slotsForLevel(progression, 'wizard', 3, { 1: { total: 3, used: 3 } })).toEqual({ 1: { total: 4, used: 3 }, 2: { total: 2, used: 0 } });
        expect(slotsForLevel(progression, 'fighter', 5)).toEqual({});
    });
});

describe('Russian feature text', () => {
    for (const edition of ['2014', '2024']) {
        it(`covers every feature of every class with the same paragraphs, ${edition}`, async () => {
            const en = await load(edition, 'en');
            const ru = await load(edition, 'ru');
            expect(ru.textLocale).toBe('ru');
            expect(Object.keys(ru.featureText).sort()).toEqual(Object.keys(en.featureText).sort());
            for (const [id, text] of Object.entries(en.featureText)) {
                expect(ru.featureText[id].description.length, id).toBe(text.description.length);
                text.description.forEach((paragraph, i) => expect(ru.featureText[id].description[i].startsWith('- '), id).toBe(paragraph.startsWith('- ')));
                const digits = value => value.join(' ').match(/\d+/g)?.sort().join(',') ?? '';
                expect(digits(ru.featureText[id].description), id).toBe(digits(text.description));
            }
        });
    }
    it('a Russian level-up preview names the feature in Russian', async () => {
        const p = await preview('2014', 'barbarian', 5, 'ru');
        expect(p.features.map(f => f.name)).toContain('Дополнительная атака');
    });
});

// The Player's Handbook level 4 rows, per Rules Edition: proficiency bonus, features, cantrips, spells and slots.
// [class, cantrips, spells known (2014) / prepared (2024), slots by spell level]
const LEVEL_4 = {
    '2014': {
        barbarian: [null], bard: [3, 7, [4, 3]], cleric: [4, null, [4, 3]], druid: [3, null, [4, 3]], fighter: [null], monk: [null],
        paladin: [0, null, [3]], ranger: [0, 3, [3]], rogue: [null], sorcerer: [5, 5, [4, 3]], warlock: [3, 5, [0, 2]], wizard: [4, null, [4, 3]]
    },
    '2024': {
        barbarian: [null], bard: [3, 7, [4, 3]], cleric: [4, 7, [4, 3]], druid: [3, 7, [4, 3]], fighter: [null], monk: [null],
        paladin: [0, 5, [3]], ranger: [0, 5, [3]], rogue: [null], sorcerer: [5, 7, [4, 3]], warlock: [3, 5, [0, 2]], wizard: [4, 7, [4, 3]]
    }
};

describe('level 4 matches the Player\'s Handbook for every class', () => {
    for (const edition of ['2014', '2024']) {
        for (const classId of CLASSES) {
            it(`${edition} ${classId}`, async () => {
                const p = await preview(edition, classId, 4);
                const [cantrips, spells, slots] = LEVEL_4[edition][classId];
                expect(p.profBonus.to).toBe(2);
                expect(p.profBonus.changed).toBe(false);
                // every class gets an ability score improvement (or feat) at level 4
                expect(p.choices.map(c => c.type)).toContain('asi');
                if (cantrips === null) {
                    expect(p.cantrips).toBeNull();
                    expect(p.slots.to.every(n => n === 0)).toBe(true);
                    return;
                }
                expect(p.cantrips.to).toBe(cantrips);
                if (spells !== null) expect(p.spells.to).toBe(spells);
                expect(p.slots.to.slice(0, slots.length)).toEqual(slots);
                expect(p.slots.to.slice(slots.length).every(n => n === 0)).toBe(true);
            });
        }
    }
});

describe('third casters get their slots from the subclass', () => {
    const subclassPreview = async (edition, classId, subclassId, level) => levelUpPreview({ edition, classId, level, subclassId, ...await load(edition) });

    for (const edition of ['2014', '2024']) {
        it(`${edition} Arcane Trickster: 2 first-level slots at 3, 3 at 4, second-level slots at 7`, async () => {
            const at3 = await subclassPreview(edition, 'rogue', 'arcane-trickster', 3);
            expect(at3.slots.to[0]).toBe(2);
            expect(at3.cantrips.to).toBe(3);
            expect(at3.spells.to).toBe(3);
            const at4 = await subclassPreview(edition, 'rogue', 'arcane-trickster', 4);
            expect(at4.slots.from[0]).toBe(2);
            expect(at4.slots.to[0]).toBe(3);
            expect(at4.slots.changed).toBe(true);
            expect(at4.spells).toEqual({ kind: 'known', from: 3, to: 4 });
            expect(at4.choices.map(c => c.type)).toEqual(['asi']);
            const at7 = await subclassPreview(edition, 'rogue', 'arcane-trickster', 7);
            expect(at7.slots.to.slice(0, 2)).toEqual([4, 2]);
            expect(at7.newSpellLevel).toBe(2);
        });
    }

    it('an Eldritch Knight has 2 cantrips (3 from level 10) and the same slots', async () => {
        expect((await subclassPreview('2014', 'fighter', 'eldritch-knight', 4)).cantrips.to).toBe(2);
        expect((await subclassPreview('2014', 'fighter', 'eldritch-knight', 10)).cantrips.to).toBe(3);
        expect((await subclassPreview('2014', 'fighter', 'eldritch-knight', 4)).slots.to[0]).toBe(3);
    });

    it('no subclass, another subclass or the wrong class adds no spellcasting', async () => {
        expect((await subclassPreview('2014', 'rogue', null, 4)).slots.changed).toBe(false);
        expect((await subclassPreview('2014', 'rogue', 'thief', 4)).slots.changed).toBe(false);
        expect((await subclassPreview('2014', 'fighter', 'arcane-trickster', 4)).slots.changed).toBe(false);
        expect((await subclassPreview('2014', 'rogue', 'arcane-trickster', 2)).slots.changed).toBe(false);
    });
});

describe('a subclass that was never picked', () => {
    const types = async (level, needsSubclass, classId = 'sorcerer') =>
        levelUpPreview({ edition: '2014', classId, level, needsSubclass, ...await load('2014') }).choices.map(choice => choice.type);

    it('is asked at the next level-up', async () => {
        expect(await types(2, true)).toContain('subclass');
        expect(await types(2, false)).not.toContain('subclass');
        expect(await types(2, true, 'fighter')).not.toContain('subclass'); // picked at level 3
    });
});
