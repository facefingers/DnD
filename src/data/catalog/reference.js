// Reference data that sits beside the Rules Catalogs: full Spell details and the equipment catalog,
// per Rules Edition. Both are large, so each is its own dynamic import (ADR-0003 loads on demand).
//
// Russian and English exist. A request for any other Locale is served English, and the result's
// `locale` says so, so the UI never pretends a text is in the player's language.
import { withExtraSubclasses } from './2014/extra-subclasses.js';

const LOADERS = {
    spellDetails: {
        '2014': {
            ru: () => import('./2014/ru/spell-details.js').then(module => module.SPELL_DETAILS),
            en: () => import('./2014/en/spell-details.js').then(module => module.SPELL_DETAILS)
        },
        '2024': {
            ru: () => import('./2024/ru/spell-details.js').then(module => module.SPELL_DETAILS),
            en: () => import('./2024/en/spell-details.js').then(module => module.SPELL_DETAILS)
        }
    },
    classFeatures: {
        '2014': {
            ru: () => import('./2014/ru/class-features.js').then(module => module.CLASS_FEATURES),
            en: () => import('./2014/en/class-features.js').then(module => module.CLASS_FEATURES)
        },
        '2024': {
            ru: () => import('./2024/ru/class-features.js').then(module => module.CLASS_FEATURES),
            en: () => import('./2024/en/class-features.js').then(module => module.CLASS_FEATURES)
        }
    },
    featureText: {
        '2014': {
            ru: () => import('./2014/ru/class-feature-text.js').then(module => module.FEATURE_TEXT),
            en: () => import('./2014/en/class-feature-text.js').then(module => module.FEATURE_TEXT)
        },
        '2024': {
            ru: () => import('./2024/ru/class-feature-text.js').then(module => module.FEATURE_TEXT),
            en: () => import('./2024/en/class-feature-text.js').then(module => module.FEATURE_TEXT)
        }
    },
    equipment: {
        '2014': {
            ru: () => import('./2014/ru/equipment.js').then(module => module.EQUIPMENT),
            en: () => import('./2014/en/equipment.js').then(module => module.EQUIPMENT)
        },
        '2024': {
            ru: () => import('./2024/ru/equipment.js').then(module => module.EQUIPMENT),
            en: () => import('./2024/en/equipment.js').then(module => module.EQUIPMENT)
        }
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

// { locale, data } with data = { [class index]: { features: [{ index, name, description[] }], subclasses: [{ index, name, summary, description[] }] } }:
// the class's level-1 features and a description of its SRD subclass(es).
// `books` names the extra books a 2014 Character allows ('xge', 'tce').
const loadClassFeatures = (edition, locale, books = []) => loadReference('classFeatures', edition, locale)
    .then(result => (edition === '2014' ? { ...result, data: withExtraSubclasses(result.data, result.locale, books) } : result));

// { locale, data } with data = { [feature index]: { name, description[] } }: the text of every class feature of levels 1-20.
const loadFeatureText = (edition, locale) => loadReference('featureText', edition, locale);

// Language-independent: { [class index]: [{ level, profBonus, features[ids], spellcasting|null, ... }] } for levels 1-20.
const PROGRESSION_LOADERS = {
    '2014': () => import('./2014/class-progression.js').then(module => module.CLASS_PROGRESSION),
    '2024': () => import('./2024/class-progression.js').then(module => module.CLASS_PROGRESSION)
};
const progressionCache = new Map();
function loadClassProgression(edition) {
    if (!PROGRESSION_LOADERS[edition]) return Promise.reject(new Error(`Unknown Rules Edition: ${edition}`));
    if (!progressionCache.has(edition)) progressionCache.set(edition, PROGRESSION_LOADERS[edition]());
    return progressionCache.get(edition);
}

export { loadClassFeatures, loadClassProgression, loadFeatureText, loadEquipment, loadSpellDetails };
