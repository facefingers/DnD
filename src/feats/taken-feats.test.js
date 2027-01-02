import { describe, expect, it } from 'vitest';
import { FEATS } from '../data/catalog/2014/feats.js';
import { FEAT_DETAILS } from '../data/catalog/2014/feat-details.js';
import { takenFeats } from './taken-feats.js';

describe('full feat rules', () => {
    it('exist only for the feat of the SRD, in both languages', () => {
        expect(Object.keys(FEAT_DETAILS)).toEqual(['grappler']);
        expect(FEATS.en.map(feat => feat.id)).toContain('grappler');
        for (const [id, [en, ru]] of Object.entries(FEAT_DETAILS)) {
            expect(en.length, id).toBeGreaterThan(0);
            expect(ru.length, id).toBe(en.length);
        }
    });
});

describe('feats on the sheet', () => {
    const list = [{ id: 'grappler', name: 'Борец', description: 'коротко' }, { id: 'alert', name: 'Бдительный', description: 'коротко' }];

    it('shows the full rules of a taken feat', () => {
        const [feat] = takenFeats({ feats: [{ id: 'grappler', name: 'Grappler' }] }, list, FEAT_DETAILS, 'ru');
        expect(feat.name).toBe('Борец');
        expect(feat.description).toBe(FEAT_DETAILS.grappler[1]);
    });

    it('shows the short summary of a feat outside the SRD', () => {
        const [feat] = takenFeats({ feats: [{ id: 'alert' }] }, list, FEAT_DETAILS, 'ru');
        expect(feat.description).toBe('коротко');
    });

    it('keeps a typed feat, the origin feat and the chosen bonus', () => {
        const shown = takenFeats({ originFeat: 'alert', feats: [{ id: null, name: 'Своя', ability: 'str', hpPerLevel: 2 }] }, list, {}, 'ru');
        expect(shown.map(feat => feat.name)).toEqual(['Бдительный', 'Своя']);
        expect(shown[1]).toMatchObject({ description: '', ability: 'str', hpPerLevel: 2 });
    });
});
