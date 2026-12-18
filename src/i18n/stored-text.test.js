import { beforeAll, describe, expect, it } from 'vitest';
import { loadFeatureText, loadEquipment } from '../data/catalog/reference.js';
import { loadCatalog } from '../data/catalog/catalog.js';
import { ensureSpellIndex, ensureTextIndex, keepsOriginalText } from './stored-text-loader.js';
import { loadSpellDetails } from '../data/catalog/reference.js';
import { t } from './i18n.js';

let index;
beforeAll(async () => { index = await ensureTextIndex(); }, 60000);

describe('equipment names', () => {
    it('translates a catalog name both ways, whichever language it was saved in', async () => {
        const [ru, en] = await Promise.all([loadEquipment('2014', 'ru'), loadEquipment('2014', 'en')]);
        const nameOf = (set, id) => set.data.find(item => item.index === id).name;
        expect(nameOf(ru, 'dagger')).not.toBe(nameOf(en, 'dagger'));
        expect(index.item('dagger', nameOf(ru, 'dagger'), 'en')).toBe(nameOf(en, 'dagger'));
        expect(index.item('dagger', nameOf(en, 'dagger'), 'ru')).toBe(nameOf(ru, 'dagger'));
    });
    it('leaves a name the player typed, and an unknown item, alone', () => {
        expect(index.item('dagger', 'Мой фамильный кинжал', 'en')).toBe('Мой фамильный кинжал');
        expect(index.item('no-such-item', 'Кинжал', 'en')).toBe('Кинжал');
    });
});

describe('ability names and descriptions', () => {
    it('translates class features by their saved text, name and description separately', async () => {
        const [ru, en] = await Promise.all([loadFeatureText('2014', 'ru'), loadFeatureText('2014', 'en')]);
        const id = Object.keys(en.data).find(key => ru.data[key] && ru.data[key].name !== en.data[key].name && ru.data[key].description.length);
        expect(index.translate(ru.data[id].name, 'en')).toBe(en.data[id].name);
        expect(index.translate(ru.data[id].description.join('\n'), 'en')).toBe(en.data[id].description.join('\n'));
        expect(index.translate(en.data[id].name, 'ru')).toBe(ru.data[id].name);
    });
    it('translates race and background features', async () => {
        const [ru, en] = await Promise.all([loadCatalog('2014', 'ru'), loadCatalog('2014', 'en')]);
        const raceId = Object.keys(ru.races).find(id => ru.races[id].features.length && ru.races[id].features[0].name !== en.races[id].features[0].name);
        expect(index.translate(ru.races[raceId].features[0].name, 'en')).toBe(en.races[raceId].features[0].name);
        const bgId = Object.keys(ru.backgrounds).find(id => ru.backgrounds[id].feature && ru.backgrounds[id].feature.name !== en.backgrounds[id].feature.name);
        expect(index.translate(ru.backgrounds[bgId].feature.description, 'en')).toBe(en.backgrounds[bgId].feature.description);
    });
    it('keeps text the player edited', () => {
        expect(index.translate('Моё собственное умение', 'en')).toBe('Моё собственное умение');
        expect(index.translate('', 'en')).toBe('');
    });
});

describe('sources', () => {
    it('rebuilds the saved template in the target language with the name translated', async () => {
        const [ru, en] = await Promise.all([loadCatalog('2014', 'ru'), loadCatalog('2014', 'en')]);
        const rogueRu = ru.classes.rogue.name; const rogueEn = en.classes.rogue.name;
        expect(index.source(t('levelUp.source', { name: rogueRu, level: 3 }, 'ru'), 'en')).toBe(t('levelUp.source', { name: rogueEn, level: 3 }, 'en'));
        expect(index.source(t('levelUp.source', { name: rogueEn, level: 12 }, 'en'), 'ru')).toBe(t('levelUp.source', { name: rogueRu, level: 12 }, 'ru'));
        const elfRu = ru.races.elf.name; const elfEn = en.races.elf.name;
        expect(index.source(t('creator.ability.sourceRace', { name: elfRu }, 'ru'), 'en')).toBe(t('creator.ability.sourceRace', { name: elfEn }, 'en'));
    });
    it('leaves a source it does not know', () => {
        expect(index.source('Подарок мастера', 'en')).toBe('Подарок мастера');
    });
});

describe('Characters that keep their own text', () => {
    it('the seed Rix and his copy, and any marked Character', () => {
        expect(keepsOriginalText({ id: 'rix-tabaxi' })).toBe(true);
        expect(keepsOriginalText({ id: 'rix-tabaxi-v2' })).toBe(true);
        expect(keepsOriginalText({ id: 'x', keepOriginalText: true })).toBe(true);
        expect(keepsOriginalText({ id: 'char-123' })).toBe(false);
    });
});

describe('saved spells', () => {
    const saved = detail => ({ id: 1, name: detail.name, level: detail.level, time: detail.castingTime, range: detail.range, duration: detail.duration, components: detail.components, material: detail.material, roll: '', description: [...detail.description, ...detail.higherLevel].join('\n') });

    it.each(['2014', '2024'])('%s: a spell saved with its details in one language shows in the other', async edition => {
        const [ru, en] = await Promise.all([loadSpellDetails(edition, 'ru'), loadSpellDetails(edition, 'en')]);
        const spells = await ensureSpellIndex(edition);
        const slug = Object.keys(en.data).find(key => ru.data[key] && en.data[key].material && en.data[key].higherLevel.length && ru.data[key].name !== en.data[key].name);
        const shown = spells.spell(saved(ru.data[slug]), 'en');
        const expected = saved(en.data[slug]);
        for (const field of ['name', 'time', 'range', 'duration', 'material', 'description']) expect(shown[field]).toBe(expected[field]);
        expect(shown.id).toBe(1);
        expect(spells.spell(saved(en.data[slug]), 'ru').name).toBe(ru.data[slug].name);
    });

    it('translates a name typed in the creator, and leaves edited fields and custom spells alone', async () => {
        const [ru, en] = await Promise.all([loadSpellDetails('2014', 'ru'), loadSpellDetails('2014', 'en')]);
        const spells = await ensureSpellIndex('2014');
        const typed = spells.spell({ id: 2, name: ru.data['mage-hand'].name, level: 0, time: '', range: '', duration: '', description: '' }, 'en');
        expect(typed.name).toBe(en.data['mage-hand'].name);
        expect(typed.time).toBe('');
        const edited = spells.spell({ ...saved(ru.data['mage-hand']), description: 'Моя версия.' }, 'en');
        expect(edited.description).toBe('Моя версия.');
        expect(edited.name).toBe(en.data['mage-hand'].name);
        expect(spells.spell({ id: 3, name: 'Гомебрю', level: 1, time: 'Две минуты ритуала', description: 'Текст' }, 'en')).toMatchObject({ name: 'Гомебрю', time: 'Две минуты ритуала' });
    });
});

describe('2024 background feats', () => {
    it('a feat saved as a learned ability (name and text) shows in the other language', async () => {
        const [ru, en] = await Promise.all([loadCatalog('2024', 'ru'), loadCatalog('2024', 'en')]);
        const feats = ru.rules.feats.filter(feat => feat.description && en.rules.feats.find(other => other.index === feat.index)?.description);
        expect(feats.length).toBeGreaterThan(10);
        for (const feat of feats) {
            const other = en.rules.feats.find(entry => entry.index === feat.index);
            expect(index.translate(feat.name, 'en')).toBe(other.name);
            expect(index.translate(feat.description, 'en')).toBe(other.description);
            expect(index.translate(other.description, 'ru')).toBe(feat.description);
        }
    });
    it('text saved with other line breaks or spacing (older versions) still translates', async () => {
        const [ru, en] = await Promise.all([loadCatalog('2024', 'ru'), loadCatalog('2024', 'en')]);
        const feat = ru.rules.feats.find(entry => entry.index === 'magic-initiate');
        const other = en.rules.feats.find(entry => entry.index === 'magic-initiate');
        expect(feat.description).toContain('\n');
        expect(index.translate(feat.description.replace(/\n/g, ' '), 'en')).toBe(other.description);
        expect(index.translate(`  ${feat.description.replace(/\n/g, '\n\n')}`, 'en')).toBe(other.description);
        expect(index.translate('Вы получаете. Свой текст.', 'en')).toBe('Вы получаете. Свой текст.');
    });
    it('the Sage example: Magic Initiate', async () => {
        const ru = (await loadCatalog('2024', 'ru')).rules.feats.find(feat => feat.index === 'magic-initiate');
        expect(index.translate(ru.name, 'en')).toBe('Magic Initiate');
    });
});

describe('damage text and 2024 names', () => {
    it('translates "1к4 колющий" both ways', () => {
        expect(index.detail('1к4 колющий', 'en')).toBe('1d4 piercing');
        expect(index.detail('1d8 slashing', 'ru')).toBe('1к8 рубящий');
        expect(index.detail('Мой клинок 2к6', 'en')).toBe('Мой клинок 2к6');
    });
    it('translates the fixed gear phrases and leaves typed details alone', () => {
        expect(index.detail(t('creator.inventory.startingGear', {}, 'ru'), 'en')).toBe(t('creator.inventory.startingGear', {}, 'en'));
        expect(index.detail('Подарок деда', 'en')).toBe('Подарок деда');
    });
    it('translates items saved without an id, and the older detail shapes', () => {
        expect(index.item(undefined, 'Кинжал', 'en')).toBe('Dagger');
        expect(index.item('', 'Dagger', 'ru')).toBe('Кинжал');
        expect(index.item(undefined, 'Мой клинок', 'en')).toBe('Мой клинок');
        expect(index.detail('Урон: 1к4 колющий', 'en')).toBe('Damage: 1d4 piercing');
        expect(index.detail('Damage: 1d6 bludgeoning', 'ru')).toBe('Урон: 1к6 дробящий');
        expect(index.detail(t('creator.inventory.weaponDetail', { detail: t('creator.inventory.startingGear', {}, 'ru') }, 'ru'), 'en'))
            .toBe(t('creator.inventory.weaponDetail', { detail: t('creator.inventory.startingGear', {}, 'en') }, 'en'));
    });
    it('translates 2024 species and background names, also inside sources', async () => {
        const [ru, en] = await Promise.all([loadCatalog('2024', 'ru'), loadCatalog('2024', 'en')]);
        const ruName = ru.rules.species.find(s => s.index === 'dwarf').name; const enName = en.rules.species.find(s => s.index === 'dwarf').name;
        expect(ruName).not.toBe(enName);
        expect(index.translate(ruName, 'en')).toBe(enName);
        expect(index.source(t('creator.ability.sourceRace', { name: ruName }, 'ru'), 'en')).toBe(t('creator.ability.sourceRace', { name: enName }, 'en'));
    });
});
