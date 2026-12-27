// Fills the Character Creator's detail panels with cards: loads the rule data a card needs
// (RuleSet, class features, spell details) and renders it with cards.js. Rendering is separate so
// it can be tested; this file only fetches and writes into the DOM.
import { loadRuleSetWithCustom as loadRuleSet } from '../custom-rules/custom-rules.js';
import { loadClassFeatures, loadClassProgression, loadSpellDetails } from '../data/catalog/reference.js';
import { classData } from '../data/catalog/active-catalogs.js';
import { firstSubclassLevel } from '../level-up/progression.js';
import { getLocale, t } from '../i18n/i18n.js';
import { backgroundCardHtml, classCardHtml, speciesCardHtml, spellCardHtml } from './cards.js';

// Ignores a slow answer that arrives after the player already picked something else.
const latest = new Map();
async function paint(panelId, build) {
    const panel = document.getElementById(panelId);
    if (!panel) return;
    const ticket = Symbol();
    latest.set(panelId, ticket);
    panel.innerHTML = `<p class="detail-card-note">${t('cards.loading')}</p>`;
    try {
        const html = await build();
        if (latest.get(panelId) === ticket) panel.innerHTML = html;
    } catch (error) {
        console.error(error);
        if (latest.get(panelId) === ticket) panel.innerHTML = `<p class="detail-card-note">${t('cards.unavailable')}</p>`;
    }
}

function clearPanel(panelId) {
    latest.set(panelId, Symbol());
    const panel = document.getElementById(panelId);
    if (panel) panel.innerHTML = '';
}

const byId = (list, id) => list.find(entry => entry.id === id);

// The class card: level-1 features, and the subclasses once the Character's level reaches the one that grants them.
const showClassDetails = (panelId, edition, classId, level = 1) => paint(panelId, async () => {
    const locale = getLocale();
    const [ruleSet, features, progression] = await Promise.all([loadRuleSet(edition, locale), loadClassFeatures(edition, locale), loadClassProgression(edition)]);
    const cls = byId(ruleSet.classes, classId);
    if (!cls) return '';
    const first = progression[classId] && firstSubclassLevel(progression[classId], classId, edition);
    const entry = features.data[classId];
    return classCardHtml(cls, first && level >= first ? entry : entry && { ...entry, subclasses: [] }, { locale, textLocale: features.locale, primaryStat: classData?.[classId]?.primaryStat });
});

const showSpeciesDetails = (panelId, edition, speciesId) => paint(panelId, async () => {
    const locale = getLocale();
    const species = byId((await loadRuleSet(edition, locale)).species, speciesId);
    return species ? speciesCardHtml(species, { locale }) : '';
});

// 2024 backgrounds carry no text of their own; what they give is the feat, so the card shows it.
const showBackgroundDetails = (panelId, edition, backgroundId) => paint(panelId, async () => {
    const locale = getLocale();
    const ruleSet = await loadRuleSet(edition, locale);
    const background = byId(ruleSet.backgrounds, backgroundId);
    if (!background) return '';
    const feat = background.feat ? byId(ruleSet.feats, background.feat.id) : null;
    return backgroundCardHtml(background, feat, { locale });
});

// One spell card, or '' when the SRD has no such spell.
async function spellCard(edition, spellIndex) {
    const locale = getLocale();
    const { locale: textLocale, data } = await loadSpellDetails(edition, locale);
    const spell = data[spellIndex];
    return spell ? spellCardHtml(spell, { locale, textLocale }) : '';
}

export { clearPanel, showBackgroundDetails, showClassDetails, showSpeciesDetails, spellCard };
