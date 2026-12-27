import { describe, expect, it } from 'vitest';
import { mergeChoices } from './raise.js';

describe('mergeChoices', () => {
    it('keeps one subclass, the last spells and every ability improvement', () => {
        const merged = mergeChoices([
            { type: 'subclass', level: 3 }, { type: 'spells', level: 3 }, { type: 'asi', level: 4 },
            { type: 'subclass', level: 4 }, { type: 'spells', level: 4 }, { type: 'asi', level: 8 },
        ]);
        expect(merged.map(choice => `${choice.type}${choice.level}`)).toEqual(['subclass3', 'asi4', 'spells4', 'asi8']);
    });
});
