// Reference data that sits beside the Rules Catalogs: full Spell details and the equipment catalog,
// per Rules Edition. Both are large, so each is its own dynamic import (ADR-0003 loads on demand).
//
// Only English exists so far. A Russian request is served the English text and says so in `locale`,
// so the UI can show a "not translated yet" note instead of pretending.
const LOADERS = {
    spellDetails: {
        '2014': { en: () => import('./2014/en/spell-details.js').then(module => module.SPELL_DETAILS) },
        '2024': { en: () => import('./2024/en/spell-details.js').then(module => module.SPELL_DETAILS) }
    },
    equipment: {
        '2014': { en: () => import('./2014/en/equipment.js').then(module => module.EQUIPMENT) },
        '2024': { en: () => import('./2024/en/equipment.js').then(module => module.EQUIPMENT) }
    }
};

const FALLBACK_LOCALE = 'en';
const cache = new Map();

// Loads one reference set. Resolves to { locale, data }, where `locale` is the language the text is
// actually in (it differs from the requested one while a translation is missing).
function loadReference(kind, edition, locale) {
    const loaders = LOADERS[kind]?.[edition];
    if (!loaders) return Promise.reject(new Error(`Unknown Rules Edition: ${edition}`));
    const resolved = loaders[locale] ? locale : FALLBACK_LOCALE;
    const key = `${kind}/${edition}/${resolved}`;
    if (!cache.has(key)) cache.set(key, loaders[resolved]().then(data => ({ locale: resolved, data })));
    return cache.get(key);
}

// { locale, data } with data = { [spell index]: detail }.
const loadSpellDetails = (edition, locale) => loadReference('spellDetails', edition, locale);

// { locale, data } with data = [item, ...] in API order.
const loadEquipment = (edition, locale) => loadReference('equipment', edition, locale);

export { loadEquipment, loadSpellDetails };
