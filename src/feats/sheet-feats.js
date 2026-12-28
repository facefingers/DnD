// The "Feats" block on the sheet: every feat the Character took, with its full rules.
import { activeCharacterId, character } from '../characters/characters.js';
import { bodyHtml, escapeHtml } from '../cards/cards.js';
import { loadRuleSetWithCustom } from '../custom-rules/custom-rules.js';
import { setupContentCardDragAndDrop } from '../layout/layout.js';
import { getLocale, onLocaleChange, t } from '../i18n/i18n.js';
import { takenFeats } from './taken-feats.js';
import { featureContext } from '../learned-abilities/feature-context.js';
import { limitedUses, readSpent, usesRow } from '../learned-abilities/uses.js';

let latest = 0;

async function renderFeats() {
    const module = document.querySelector('[data-notes-module="feats"]');
    if (!module) return;
    const run = ++latest;
    const edition = character.edition || '2014';
    const locale = getLocale();
    let feats = [];
    if (character.feats?.length || character.originFeat) {
        const [ruleSet, details] = await Promise.all([
            loadRuleSetWithCustom(edition, locale),
            edition === '2014' ? import('../data/catalog/2014/feat-details.js').then(m => m.FEAT_DETAILS) : {}
        ]);
        feats = takenFeats(character, ruleSet.feats, details, locale);
    }
    // A later call (another Character or Locale) has already drawn.
    if (run !== latest) return;
    module.hidden = !feats.length;
    document.getElementById('feats-container').innerHTML = feats.map((feat, index) => {
        const bonus = [
            feat.ability ? t('learned.feats.ability', { ability: t(`creator.abilityName.${feat.ability}`) }) : '',
            feat.hpPerLevel ? t('learned.feats.hpPerLevel', { value: feat.hpPerLevel }) : ''
        ].filter(Boolean).join(' · ');
        const uses = limitedUses(feat.name, featureContext());
        const row = uses ? usesRow('data-feature', uses.id, { ...uses, spent: readSpent(activeCharacterId)[uses.id]?.spent || 0 }) : '';
        return `<div class="feature-card feature-learned" data-layout-id="feat-${escapeHtml(feat.id || `${activeCharacterId}-${index}`)}">
            <div class="ability-header"><h4>${escapeHtml(feat.name)}</h4></div>
            ${row}
            <div class="feat-text">${bodyHtml(feat.description)}</div>
            ${bonus ? `<p class="ability-meta"><small>${escapeHtml(bonus)}</small></p>` : ''}
        </div>`;
    }).join('');
    setupContentCardDragAndDrop();
}

onLocaleChange(renderFeats);

export { renderFeats };
