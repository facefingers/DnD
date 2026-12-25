import { describe, expect, it } from 'vitest';
import { FEATS } from '../data/catalog/2014/feats.js';
import { FEAT_DETAILS } from '../data/catalog/2014/feat-details.js';
import { takenFeats } from './taken-feats.js';

describe('full feat rules', () => {
    it('exist for every 2014 feat in both languages', () => {
        expect(Object.keys(FEAT_DETAILS).sort()).toEqual(FEATS.en.map(feat => feat.id).sort());
        for (const [id, [en, ru]] of Object.entries(FEAT_DETAILS)) {
            expect(en.length, id).toBeGreaterThan(0);
            expect(ru.length, id).toBe(en.length);
        }
    });
});

describe('feats on the sheet', () => {
    const list = [{ id: 'lucky', name: 'Везунчик', description: 'коротко' }, { id: 'alert', name: 'Бдительный', description: 'коротко' }];

    it('shows the full rules of a taken feat', () => {
        const [feat] = takenFeats({ feats: [{ id: 'lucky', name: 'Lucky' }] }, list, FEAT_DETAILS, 'ru');
        expect(feat.name).toBe('Везунчик');
        expect(feat.description).toBe(FEAT_DETAILS.lucky[1]);
    });

    it('keeps a typed feat, the origin feat and the chosen bonus', () => {
        const shown = takenFeats({ originFeat: 'alert', feats: [{ id: null, name: 'Своя', ability: 'str', hpPerLevel: 2 }] }, list, {}, 'ru');
        expect(shown.map(feat => feat.name)).toEqual(['Бдительный', 'Своя']);
        expect(shown[1]).toMatchObject({ description: '', ability: 'str', hpPerLevel: 2 });
    });
});
