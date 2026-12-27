// Readable detail cards for spells, class features, feats, species traits, backgrounds and classes.
// Every function is pure: it takes already-loaded rule data and returns an HTML string, so the
// Character Creator and the sheet share one look. All text from data is escaped; the only markup
// built from it is **bold** and "- " bullet lines, which the SRD text uses.
//
// `textLocale` is the language the data is actually in (it differs from the player's Locale while a
// translation is missing); a card says so instead of passing English off as Russian.
import { t } from '../i18n/i18n.js';
import { iconHtml, spellDamageType } from '../icons/icons.js';

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const inline = text => escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

// Text of a rule entry as a list of paragraphs: an array (2014, spells) or one string with line
// breaks (2024). Blank lines are dropped.
function paragraphsOf(value) {
    const list = Array.isArray(value) ? value : String(value ?? '').split(/\n/);
    return list.map(line => String(line).trim()).filter(Boolean);
}

// Paragraphs as HTML; consecutive "- " lines become one list.
function bodyHtml(value) {
    const html = [];
    let items = [];
    const flush = () => { if (items.length) { html.push(`<ul>${items.map(item => `<li>${inline(item)}</li>`).join('')}</ul>`); items = []; } };
    for (const line of paragraphsOf(value)) {
        if (line.startsWith('- ')) items.push(line.slice(2));
        else { flush(); html.push(`<p>${inline(line)}</p>`); }
    }
    flush();
    return html.join('');
}

const notTranslatedHtml = (textLocale, locale) => textLocale && locale && textLocale !== locale
    ? `<p class="detail-card-note">${escapeHtml(t('cards.language.notTranslated', undefined, locale))}</p>` : '';

// "Open on dnd.su": a search link, so no text is copied from the site. Only offered in Russian.
const DND_SU = 'https://dnd.su';
function deepLink(kind, name, locale = 'ru') {
    if (locale !== 'ru' || !name) return '';
    const path = kind === 'spell' ? '/spells/' : '/search/';
    const url = `${DND_SU}${path}?search=${encodeURIComponent(name)}`;
    return `<a class="detail-card-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('cards.link.open', undefined, locale))}</a>`;
}

const card = (kind, title, subtitle, inner, extra = '') => `<article class="detail-card detail-card-${kind}">
    <header class="detail-card-header"><h4 class="detail-card-title">${escapeHtml(title)}</h4>${subtitle ? `<p class="detail-card-subtitle">${subtitle}</p>` : ''}</header>
    <div class="detail-card-body">${inner}</div>${extra}</article>`;

const fact = (label, value) => value ? `<div class="detail-fact"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>` : '';

// A Spell detail (see reference.js) as a card.
function spellCardHtml(spell, { locale = 'ru', textLocale = locale } = {}) {
    const level = spell.level === 0 ? t('cards.spell.cantrip', undefined, locale) : t('cards.spell.level', { level: spell.level }, locale);
    const school = spell.school ? t(`cards.school.${spell.school}`, undefined, locale) : '';
    const tags = [spell.ritual && t('cards.spell.ritual', undefined, locale), spell.concentration && t('cards.spell.concentration', undefined, locale)].filter(Boolean);
    const subtitle = iconHtml(spellDamageType((spell.description || []).toString())) + escapeHtml([level, school, ...tags].filter(Boolean).join(' · '));
    const components = [...(spell.components || [])].join(', ') + (spell.material ? ` (${spell.material})` : '');
    const higher = paragraphsOf(spell.higherLevel);
    const inner = `<dl class="detail-facts">
        ${fact(t('cards.spell.castingTime', undefined, locale), spell.castingTime)}
        ${fact(t('cards.spell.range', undefined, locale), spell.range)}
        ${fact(t('cards.spell.components', undefined, locale), components.trim())}
        ${fact(t('cards.spell.duration', undefined, locale), spell.duration)}
    </dl>${bodyHtml(spell.description)}${higher.length ? `<p class="detail-card-subhead">${escapeHtml(t('cards.spell.higherLevel', undefined, locale))}</p>${bodyHtml(higher)}` : ''}`;
    return card('spell', spell.name, subtitle, inner, notTranslatedHtml(textLocale, locale) + deepLink('spell', spell.name, locale));
}

// A class feature, species trait or background feature: { name, description }.
function featureCardHtml(feature, { locale = 'ru', textLocale = locale, kind = 'feature' } = {}) {
    return card(kind, feature.name, '', bodyHtml(feature.description) || `<p>${escapeHtml(t('cards.unavailable', undefined, locale))}</p>`, notTranslatedHtml(textLocale, locale));
}

// A feat of a RuleSet: { name, description, category, minimumLevel, repeatable }.
function featCardHtml(feat, { locale = 'ru', textLocale = locale } = {}) {
    const bits = [
        t('cards.feat.category', { category: t(`cards.featCategory.${feat.category}`, undefined, locale) }, locale),
        feat.minimumLevel ? t('cards.feat.minimumLevel', { level: feat.minimumLevel }, locale) : '',
        feat.repeatable ? t('cards.feat.repeatable', undefined, locale) : ''
    ].filter(Boolean);
    return card('feat', feat.name, escapeHtml(bits.join(' · ')), bodyHtml(feat.description), notTranslatedHtml(textLocale, locale) + deepLink('feat', feat.name, locale));
}

// A class of a RuleSet plus its CLASS_FEATURES entry ({ features[], subclasses[] }, may be undefined).
function classCardHtml(cls, classFeatures, { locale = 'ru', textLocale = locale, primaryStat = '' } = {}) {
    const subtitle = escapeHtml([`${t('cards.class.hitDie', undefined, locale)}: d${cls.hitDie}`,
        primaryStat && `${t('creator.classes.primaryStat', undefined, locale)}: ${primaryStat}`].filter(Boolean).join(' · '));
    const features = classFeatures?.features || [];
    const subclasses = classFeatures?.subclasses || [];
    const featuresHtml = features.length
        ? features.map(feature => `<section class="detail-card-section"><h5>${escapeHtml(feature.name)}</h5>${bodyHtml(feature.description)}</section>`).join('')
        : `<p>${escapeHtml(t('cards.class.noFeatures', undefined, locale))}</p>`;
    const subclassHtml = subclasses.map(sub => `<section class="detail-card-section"><h5>${escapeHtml(t('cards.class.subclass', undefined, locale))}: ${escapeHtml(sub.name)}</h5>${sub.summary ? `<p><em>${inline(sub.summary)}</em></p>` : ''}${bodyHtml(sub.description)}</section>`).join('');
    const intro = cls.description ? `<p>${inline(cls.description)}</p>` : '';
    const inner = `${intro}<p class="detail-card-subhead">${escapeHtml(t('cards.class.level1', undefined, locale))}</p>${featuresHtml}${subclassHtml}`;
    return card('class', cls.name, subtitle, inner, notTranslatedHtml(textLocale, locale) + deepLink('class', cls.name, locale));
}

// A species of a RuleSet: traits as sections.
function speciesCardHtml(species, { locale = 'ru', textLocale = locale } = {}) {
    const traits = [...species.traits, ...[].concat(...(species.subspecies || []).map(sub => sub.traits))];
    const traitsHtml = traits.map(trait => `<section class="detail-card-section"><h5>${escapeHtml(trait.name)}</h5>${bodyHtml(trait.description)}</section>`).join('');
    const intro = species.description ? `<p>${inline(species.description)}</p>` : '';
    return card('species', species.name, '', `${intro}${traitsHtml}`, notTranslatedHtml(textLocale, locale) + deepLink('species', species.name, locale));
}

// A background of a RuleSet, with its feat (2024) or feature (2014) resolved by the caller.
function backgroundCardHtml(background, feat, { locale = 'ru', textLocale = locale } = {}) {
    const intro = background.description ? `<p>${inline(background.description)}</p>` : '';
    const feature = background.feature ? `<section class="detail-card-section"><h5>${escapeHtml(background.feature.name)}</h5>${bodyHtml(background.feature.description)}</section>` : '';
    const featHtml = feat ? `<section class="detail-card-section"><h5>${escapeHtml(t('cards.background.feat', { name: feat.name }, locale))}</h5>${bodyHtml(feat.description)}</section>` : '';
    return card('background', background.name, '', `${intro}${feature}${featHtml}`, notTranslatedHtml(textLocale, locale) + deepLink('background', background.name, locale));
}

export { backgroundCardHtml, bodyHtml, classCardHtml, deepLink, escapeHtml, featCardHtml, featureCardHtml, paragraphsOf, speciesCardHtml, spellCardHtml };
