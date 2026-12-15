// Rules Catalogs per Rules Edition and Locale, loaded on demand (ADR-0003).
// Each combination is its own dynamic import, so the browser only requests the active one.
import { DEFAULT_LOCALE } from '../../i18n/i18n.js';

const LOADERS = {
    '2014': { ru: () => import('./2014/ru/index.js') },
    '2024': { ru: () => import('./2024/ru/index.js'), en: () => import('./2024/en/index.js') }
};

const cache = new Map();

function availableLocales(edition) {
    return Object.keys(LOADERS[edition] || {});
}

function availableEditions() {
    return Object.keys(LOADERS);
}

// The Locale a catalog is actually served in: the requested one if it exists for the
// edition, otherwise Russian (the English 2014 catalog arrives in a later ticket).
function resolveLocale(edition, locale) {
    return LOADERS[edition]?.[locale] ? locale : DEFAULT_LOCALE;
}

function loadCatalog(edition, locale) {
    if (!LOADERS[edition]) return Promise.reject(new Error(`Unknown Rules Edition: ${edition}`));
    const resolved = resolveLocale(edition, locale);
    const key = `${edition}/${resolved}`;
    if (!cache.has(key)) cache.set(key, LOADERS[edition][resolved]().then(module => module.default));
    return cache.get(key);
}

export { availableEditions, availableLocales, loadCatalog, resolveLocale };
