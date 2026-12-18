// The "new at this level" part of the level-up dialog, as HTML. Pure: takes a preview from
// progression.js and returns a string, using the same cards as the Character Creator.
import { escapeHtml, featureCardHtml } from '../cards/cards.js';
import { t } from '../i18n/i18n.js';

const slotsText = slots => slots.map((count, i) => count > 0 ? t('levelUp.new.slotLevel', { level: i + 1, count }) : '').filter(Boolean).join(', ') || '—';
const li = text => `<li>${escapeHtml(text)}</li>`;

function previewHtml(preview, { locale = 'ru', textLocale = locale } = {}) {
    const facts = [];
    if (preview.profBonus.changed) facts.push(li(t('levelUp.new.profBonus', { from: preview.profBonus.from, to: preview.profBonus.to })));
    if (preview.slots.changed) facts.push(li(t('levelUp.new.slots', { from: slotsText(preview.slots.from), to: slotsText(preview.slots.to) })));
    if (preview.cantrips && preview.cantrips.to !== preview.cantrips.from) facts.push(li(t('levelUp.new.cantrips', preview.cantrips)));
    if (preview.spells && preview.spells.to !== preview.spells.from) facts.push(li(t(`levelUp.new.spells.${preview.spells.kind}`, preview.spells)));
    if (preview.newSpellLevel) facts.push(li(t('levelUp.new.spellLevel', { level: preview.newSpellLevel })));
    const choices = preview.choices.map(choice => li(t(`levelUp.choice.${choice.type}`)));
    const features = preview.features.map(feature => featureCardHtml(
        feature.kind === 'subclassFeature' && !feature.description.length ? { ...feature, description: [t('levelUp.new.subclassFeature')] } : feature,
        { locale, textLocale, kind: feature.kind }
    )).join('');
    return `<section class="level-up-new">
        <h3>${escapeHtml(t('levelUp.new.title', { level: preview.level }))}</h3>
        ${facts.length ? `<ul class="level-up-facts">${facts.join('')}</ul>` : ''}
        ${choices.length ? `<p class="level-up-choices-title">${escapeHtml(t('levelUp.new.choices'))}</p><ul class="level-up-facts">${choices.join('')}</ul>` : ''}
        ${features ? `<h4>${escapeHtml(t('levelUp.new.features'))}</h4>${features}` : `<p>${escapeHtml(t('levelUp.new.noFeatures'))}</p>`}
    </section>`;
}

export { previewHtml };
