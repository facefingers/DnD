// i18n seam: a Locale registry, a lookup function and a DOM applier.
// Only a small set of keys is proven here; extracting the rest of the UI strings comes later.
import { ru } from './locales/ru.js';
import { en } from './locales/en.js';

const DEFAULT_LOCALE = 'ru';
const dictionaries = { ru, en };

let activeLocale = DEFAULT_LOCALE;

function isLocale(value) {
    return Object.prototype.hasOwnProperty.call(dictionaries, value);
}

function normalizeLocale(value) {
    return isLocale(value) ? value : DEFAULT_LOCALE;
}

function getLocale() {
    return activeLocale;
}

function setLocale(locale) {
    activeLocale = normalizeLocale(locale);
    return activeLocale;
}

// Looks a key up in the active Locale, then in Russian, then returns the key itself.
function t(key, locale = activeLocale) {
    const own = dictionaries[normalizeLocale(locale)][key];
    if (own !== undefined) return own;
    const fallback = dictionaries[DEFAULT_LOCALE][key];
    return fallback !== undefined ? fallback : key;
}

// Sets the document language and fills every [data-i18n] element under root.
function applyLocale(root = document) {
    document.documentElement.lang = activeLocale;
    root.querySelectorAll('[data-i18n]').forEach(element => {
        element.textContent = t(element.dataset.i18n);
    });
    root.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
        element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
    });
}

export { DEFAULT_LOCALE, applyLocale, dictionaries, getLocale, isLocale, normalizeLocale, setLocale, t };
