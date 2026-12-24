// i18n seam: a Locale registry, a lookup function and a DOM applier.
//
// Dictionaries live in src/i18n/locales/<locale>/<feature>.js, one file per feature, keys named
// '<feature>.<name>'. Russian is the default and the fallback for any missing key.
//
//   t('settings.title')                          lookup
//   t(key, { gold: 12 })                         "{gold}" placeholders are replaced by params
//   <span data-i18n="settings.title">            textContent
//   <input data-i18n-placeholder="...">          also: data-i18n-title, data-i18n-aria-label
//   <span data-i18n-html="...">                  innerHTML, for dictionary strings that carry markup
//
// Dynamic content built in JS calls t() when it renders; to redraw it when the Locale changes,
// listen with onLocaleChange(fn).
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

// Fires "locale-changed" on document when the Locale actually changes.
function setLocale(locale) {
    const next = normalizeLocale(locale);
    const changed = next !== activeLocale;
    activeLocale = next;
    if (changed && typeof document !== 'undefined' && document.dispatchEvent && typeof CustomEvent !== 'undefined') {
        document.dispatchEvent(new CustomEvent('locale-changed', { detail: { locale: next } }));
    }
    return activeLocale;
}

function onLocaleChange(handler) {
    document.addEventListener('locale-changed', handler);
}

function interpolate(text, params) {
    if (!params) return text;
    return text.replace(/\{(\w+)\}/g, (match, name) => (params[name] !== undefined ? String(params[name]) : match));
}

// The terminal look writes brackets square. Only brackets that open a word are changed, so a call
// inside an HTML string is left alone.
const squareBrackets = text => text.replace(/(^|[\s>«])\(([^()]*)\)/g, '$1[$2]');
const inLook = text => import.meta.env?.VITE_LOOK === 'terminal' ? squareBrackets(text) : text;

// Titles the terminal look splits with "//" after the first word.
const SLASHED_TITLES = ['combat.guide.title'];
const slashed = (key, text) => import.meta.env?.VITE_LOOK === 'terminal' && SLASHED_TITLES.includes(key) ? text.replace(' ', ' // ') : text;

// Looks a key up in the active Locale, then in Russian, then returns the key itself.
function t(key, params, locale = activeLocale) {
    const own = dictionaries[normalizeLocale(locale)][key];
    if (own !== undefined) return slashed(key, inLook(interpolate(own, params)));
    const fallback = dictionaries[DEFAULT_LOCALE][key];
    return fallback !== undefined ? slashed(key, inLook(interpolate(fallback, params))) : key;
}

const ATTRIBUTES = [
    ['[data-i18n-placeholder]', 'i18nPlaceholder', 'placeholder'],
    ['[data-i18n-title]', 'i18nTitle', 'title'],
    ['[data-i18n-aria-label]', 'i18nAriaLabel', 'aria-label']
];

// Sets the document language and fills every keyed element under root.
function applyLocale(root = document) {
    document.documentElement.lang = activeLocale;
    root.querySelectorAll('[data-i18n]').forEach(element => {
        element.textContent = t(element.dataset.i18n);
    });
    root.querySelectorAll('[data-i18n-html]').forEach(element => {
        element.innerHTML = t(element.dataset.i18nHtml);
    });
    for (const [selector, datasetKey, attribute] of ATTRIBUTES) {
        root.querySelectorAll(selector).forEach(element => {
            element.setAttribute(attribute, t(element.dataset[datasetKey]));
        });
    }
}

// Dice are written «1к4» in Russian; data keeps the «1d4» form.
const localizedDice = dice => getLocale() === 'ru' ? String(dice).replace(/d(?=\d)/g, 'к') : String(dice);

export { inLook, squareBrackets, localizedDice, DEFAULT_LOCALE, applyLocale, dictionaries, getLocale, isLocale, normalizeLocale, onLocaleChange, setLocale, t };

// Terminal writes a character's nickname after "//" instead of in brackets; the stored name is untouched.
export function headingName(name) {
    if (import.meta.env?.VITE_LOOK !== 'terminal') return name;
    return String(name).replace(/^(.+?)\s*[([](.+)[)\]]\s*$/, '$1 // $2');
}
