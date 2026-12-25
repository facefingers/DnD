import { describe, expect, it } from 'vitest';
import { buildPrintSheet } from './print-sheet.js';

const model = extra => ({
    lang: 'ru', name: 'Рикс', subtitle: ['Табакси', '', 'Плут 3'], stats: [{ label: 'КБ', value: 14 }],
    labels: { save: 'Спасбросок', attacks: 'Атаки', spells: 'Заклинания', features: 'Умения', personality: 'Личность', equipment: 'Снаряжение', notes: 'Заметки' },
    abilities: [{ name: 'Ловкость', score: 16, mod: 3, save: 5, saveProficient: true, skills: [{ name: 'Скрытность', bonus: 5, level: 1 }] }],
    attacks: [], slots: [], spells: [], spellStats: [], actions: [], proficiencies: [], journal: [], guide: [], features: [], personality: [], equipment: [], money: '', notes: [],
    ...extra
});

describe('buildPrintSheet', () => {
    it('puts the abilities with their skills and skips empty sections', () => {
        const html = buildPrintSheet(model());
        expect(html).toContain('<h1>Рикс</h1>');
        expect(html).toContain('Табакси · Плут 3');
        expect(html).toContain('<span>Скрытность</span><b>+5</b>');
        expect(html).not.toContain('<h2>Атаки</h2>');
    });

    it('escapes what the player typed', () => {
        expect(buildPrintSheet(model({ notes: ['<img src=x onerror=alert(1)>'] }))).not.toContain('<img');
    });

    it('draws spent spell slots filled', () => {
        const html = buildPrintSheet(model({ slots: [{ label: '1 ур.', total: 3, used: 1 }] }));
        expect(html.match(/<i class="used">/g)).toHaveLength(1);
        expect(html.match(/<i><\/i>/g)).toHaveLength(2);
    });
});
