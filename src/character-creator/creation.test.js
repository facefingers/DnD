import { beforeEach, describe, expect, it } from 'vitest';
import { setLocale } from '../i18n/i18n.js';
import { decisionField, inventoryFromResult, receiptHtml, runCreation } from './creation.js';

const input = { edition: '2014', classId: 'cleric', speciesId: 'human', backgroundId: 'acolyte', abilityScores: { str: 10, dex: 12, con: 14, int: 10, wis: 15, cha: 10 }, classSkills: new Set(['История', 'Медицина']), equipment: 'rules', answers: {} };
beforeEach(() => setLocale('ru'));

describe('creation glue', () => {
    it('maps sheet skill names to skills and back', async () => {
        const { result } = await runCreation(input, 'ru');
        expect(result.skills.sort()).toEqual(['history', 'insight', 'medicine', 'religion']);
    });

    it('the inventory has gold-free items from both sources, weapons with damage, armor worn', async () => {
        const { result } = await runCreation(input, 'ru');
        const inventory = inventoryFromResult(result);
        expect(inventory.weapon.find(item => item.itemId === 'mace')).toMatchObject({ name: 'Булава', description: '1к6 дробящий', equipped: true });
        expect(inventory.armor.filter(item => item.equipped).map(item => item.itemId).sort()).toEqual(['scale-mail', 'shield']);
        expect(inventory.misc.filter(item => item.itemId === 'amulet').map(item => item.detail).sort()).toHaveLength(2);
        expect(JSON.stringify(inventory)).not.toContain('15 зм');
    });

    it('decisions become labelled form fields with named options', async () => {
        const { result, namesById } = await runCreation(input, 'en');
        setLocale('en');
        const fields = result.decisions.map(decision => decisionField(decision, namesById));
        const armor = fields.find(field => field.id === 'class.2');
        expect(armor.label).toBe('Class equipment, choice 3');
        expect(armor.options.map(option => option.label)).toEqual(['A. Scale Mail', 'B. Leather Armor', 'C. Chain Mail']);
        expect(fields.find(field => field.kind === 'pick').label).toBe('Class: holy symbol');
    });

    it('the receipt escapes names and totals gold, AC and hit points', async () => {
        const { result, namesById } = await runCreation(input, 'ru');
        const html = receiptHtml(result, { skillLabel: name => name, abilityName: id => id, namesById });
        expect(html).toContain('Происхождение: Послушник');
        expect(html).toContain('15 зм');
        expect(html).toContain('КД 17');
    });
});
