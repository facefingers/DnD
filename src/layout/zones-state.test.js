import { describe, expect, it } from 'vitest';
import { PRESETS, SECTION_IDS, freshLayout, moveSection, readLayout, resizeColumns } from './zones-state.js';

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

    it('gives one column what its neighbour gives up, never below the smallest', () => {
        const layout = freshLayout('priority');
        expect(resizeColumns(layout, 0, 0.5).shares).toEqual([1.5, 1.5, 1]);
        expect(resizeColumns(layout, 1, 5, 0.5).shares).toEqual([1, 2.5, 0.5]);
        expect(readLayout(JSON.stringify(resizeColumns(layout, 0, 0.5))).shares).toEqual([1.5, 1.5, 1]);
        expect(readLayout(JSON.stringify({ ...layout, shares: [1, -1, 1] })).shares).toBeUndefined();
    });

    it('repairs a saved layout and ignores a broken one', () => {
        expect(readLayout('{')).toBeNull();
        expect(readLayout('[]')).toBeNull();
        const repaired = readLayout(JSON.stringify({ preset: 'grid', columns: [['spells', 'spells', 'nope']] }));
        expect(repaired.columns.flat().sort()).toEqual([...SECTION_IDS].sort());
        expect(repaired.columns[0][0]).toBe('spells');
    });
});
