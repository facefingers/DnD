import { describe, expect, it } from 'vitest';
import { PRESETS, SECTION_IDS, freshLayout, moveSection, readLayout } from './zones-state.js';

describe('ready layouts', () => {
    it('places every section exactly once', () => {
        Object.values(PRESETS).forEach(preset => {
            expect(preset.columns.length).toBe(preset.tracks.length);
            expect(preset.columns.flat().sort()).toEqual([...SECTION_IDS].sort());
        });
    });

    it('moves a section to a column, above another one or to the bottom', () => {
        const layout = freshLayout('grid');
        expect(moveSection(layout, 'events', 0, 'inventory').columns[0]).toEqual(['stats', 'events', 'inventory', 'notes']);
        expect(moveSection(layout, 'stats', 1).columns[1].at(-1)).toBe('stats');
    });

    it('repairs a saved layout and ignores a broken one', () => {
        expect(readLayout('{')).toBeNull();
        expect(readLayout('[]')).toBeNull();
        const repaired = readLayout(JSON.stringify({ preset: 'grid', columns: [['spells', 'spells', 'nope']] }));
        expect(repaired.columns.flat().sort()).toEqual([...SECTION_IDS].sort());
        expect(repaired.columns[0][0]).toBe('spells');
    });
});
