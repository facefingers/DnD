import { describe, expect, it } from 'vitest';
import { LANGUAGES, languageChoices, languagesOf } from './languages.js';
import { splitCreatorNotes } from './creator-notes.js';
import { ru } from '../i18n/locales/ru.js';
import { en } from '../i18n/locales/en.js';

describe('languages', () => {
    it('adds up the race and background picks', () => {
        expect(languageChoices('2014', 'human', 'acolyte')).toBe(3);
        expect(languageChoices('2014', 'dwarf', 'soldier')).toBe(0);
        expect(languageChoices('2024', 'dwarf', 'soldier')).toBe(2);
    });

    it('gives an older Character the fixed languages of the race', () => {
        expect(languagesOf({ race: 'elf' })).toEqual(['common', 'elvish']);
        expect(languagesOf({ race: 'elf', languages: ['orc'] })).toEqual(['orc']);
    });

    it('names every language in both locales', () => {
        for (const id of LANGUAGES) for (const dictionary of [ru, en]) expect(dictionary[`proficiencies.language.${id}`], id).toBeTruthy();
    });
});

describe('splitCreatorNotes', () => {
    it('takes out what the creator wrote and keeps the player notes', () => {
        const notes = [
            { text: 'Раса: Эльф • Скорость: 30 фт • Языки: Общий, Эльфийский' },
            { text: 'Владение инструментами: Кости, Карты' },
            { text: 'Class skills: Athletics, Perception' },
            { text: 'Везунчик или атлетичный, на 8 уровне выбрать' },
        ];
        const { kept, removed, tools } = splitCreatorNotes(notes);
        expect(kept).toEqual([notes[3]]);
        expect(removed).toHaveLength(3);
        expect(tools).toEqual(['Кости', 'Карты']);
    });
});
