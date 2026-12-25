// The "Feats" block on the sheet: every feat the Character took, with its full rules.
import { activeCharacterId, character } from '../characters/characters.js';
import { bodyHtml, deepLink, escapeHtml } from '../cards/cards.js';
import { loadRuleSetWithCustom } from '../custom-rules/custom-rules.js';
import { setupContentCardDragAndDrop } from '../layout/layout.js';
import { getLocale, onLocaleChange, t } from '../i18n/i18n.js';
import { takenFeats } from './taken-feats.js';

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
        return `<div class="feature-card feature-learned" data-layout-id="feat-${escapeHtml(feat.id || `${activeCharacterId}-${index}`)}">
            <div class="ability-header"><h4>${escapeHtml(feat.name)}</h4></div>
            <div class="feat-text">${bodyHtml(feat.description)}${feat.id ? deepLink('feat', feat.name, locale) : ''}</div>
            ${bonus ? `<p class="ability-meta"><small>${escapeHtml(bonus)}</small></p>` : ''}
        </div>`;
    }).join('');
    setupContentCardDragAndDrop();
}

onLocaleChange(renderFeats);

export { renderFeats };
