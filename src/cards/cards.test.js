import { describe, expect, it } from 'vitest';
import { classCardHtml, featCardHtml, paragraphsOf, spellCardHtml, bodyHtml, backgroundCardHtml } from './cards.js';
import { loadClassFeatures, loadSpellDetails } from '../data/catalog/reference.js';
import { loadRuleSet } from '../data/catalog/ruleset.js';

describe('text helpers', () => {
    it('escapes markup and turns **bold** and bullets into tags', () => {
        const html = bodyHtml('<b>x</b> **Rage.** text\n- one\n- two');
        expect(html).not.toContain('<b>');
        expect(html).toContain('<strong>Rage.</strong>');
        expect(html).toContain('<ul><li>one</li><li>two</li></ul>');
    });
    it('splits a string into paragraphs', () => expect(paragraphsOf('a\n \nb')).toEqual(['a', 'b']));
});

describe('spell cards for every SRD spell', () => {
    for (const edition of ['2014', '2024']) for (const locale of ['ru', 'en']) {
        it(`${edition} ${locale}`, async () => {
            const { data, locale: textLocale } = await loadSpellDetails(edition, locale);
            const spells = Object.values(data);
            expect(spells.length).toBeGreaterThan(300);
            for (const spell of spells) {
                const html = spellCardHtml(spell, { locale, textLocale });
                expect(html).toContain(spell.castingTime.slice(0, 5).replace(/[&<>]/g, ''));
                expect(html).toContain('detail-facts');
                expect(html).not.toContain('cards.');
                expect(html).not.toContain('undefined');
            }
        });
    }
});

describe('class, feat and background cards', () => {
    for (const edition of ['2014', '2024']) for (const locale of ['ru', 'en']) {
        it(`every class has level-1 features and a subclass, ${edition} ${locale}`, async () => {
            const ruleSet = await loadRuleSet(edition, locale);
            const features = await loadClassFeatures(edition, locale);
            expect(features.locale).toBe(locale);
            for (const cls of ruleSet.classes) {
                const entry = features.data[cls.id];
                expect(entry.features.length, cls.id).toBeGreaterThan(0);
                expect(entry.subclasses.length, cls.id).toBeGreaterThan(0);
                const html = classCardHtml(cls, entry, { locale });
                expect(html).toContain(entry.features[0].name.replace(/'/g, '&#39;'));
                expect(html).not.toContain('cards.');
            }
        });
    }
    it('a 2024 background card shows the real feat text', async () => {
        const ruleSet = await loadRuleSet('2024', 'en');
        const acolyte = ruleSet.backgrounds.find(b => b.id === 'acolyte');
        const feat = ruleSet.feats.find(f => f.id === acolyte.feat.id);
        const html = backgroundCardHtml(acolyte, feat, { locale: 'en' });
        expect(html).toContain('Magic Initiate');
        expect(html).toContain('Two Cantrips');
    });
    it('feat cards say when text is in another language', async () => {
        const ruleSet = await loadRuleSet('2024', 'en');
        expect(featCardHtml(ruleSet.feats[0], { locale: 'ru', textLocale: 'en' })).toContain('detail-card-note');
    });
});
