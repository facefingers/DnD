// Loads the catalogs of every Locale once, builds the text index (stored-text.js) and tells the screens that show
// saved text to draw again. Until it is ready the saved text is shown as it is.
import { loadCatalogSet } from '../data/catalog/catalog-set.js';
import { loadEquipment, loadFeatureText, loadSpellDetails } from '../data/catalog/reference.js';
import { getSeed, getConvertedSeeds } from '../seed/seeds.js';
import { buildTextIndex } from './stored-text.js';
import { RIX_TEXT_EN } from '../seed/rix-text-en.js';
import { dictionaries, getLocale, t } from './i18n.js';

const LOCALES = ['ru', 'en'];
const EDITIONS = ['2014', '2024'];

let index = null;
let loading = null;
const listeners = [];

// Characters that carry hand-written text (the seed Rix and his copy) are not matched against the catalogs.
const keepsOriginalText = character => !!character && (!!character.keepOriginalText || !!getSeed(character.id) || getConvertedSeeds().some(seed => seed.character.id === character.id));

// Names that are not in the 2014 catalogs: 2024 species, backgrounds and classes, the words for damage types and the
// fixed phrases the app wrote into saved items.
function namesOf(locale, rules2024) {
    const names = {};
    for (const kind of ['species', 'backgrounds', 'classes']) for (const entry of rules2024?.[kind] || []) names[`${kind}2024:${entry.index}`] = entry.name;
    Object.keys(dictionaries.ru).filter(key => key.startsWith('receipt.damage.')).forEach(key => { names[key] = t(key, {}, locale); });
    ['creator.inventory.startingGear', 'creator.inventory.fromBackground'].forEach(key => { names[key] = t(key, {}, locale); });
    return names;
}

async function sourceFor(locale) {
    const [equipment, features, catalogs] = await Promise.all([
        Promise.all(EDITIONS.map(edition => loadEquipment(edition, locale))),
        Promise.all(EDITIONS.map(edition => loadFeatureText(edition, locale))),
        loadCatalogSet(locale)
    ]);
    return {
        equipment: equipment.flatMap(set => set.data),
        features: Object.assign({}, ...features.map(set => set.data)),
        races: catalogs.races,
        backgrounds: catalogs.backgrounds,
        classes: catalogs.classData,
        traits: catalogs.RULES_2024?.traits || [],
        feats: catalogs.RULES_2024?.feats || [],
        names: namesOf(locale, catalogs.RULES_2024)
    };
}

function ensureTextIndex() {
    if (index) return Promise.resolve(index);
    if (!loading) {
        loading = Promise.all(LOCALES.map(sourceFor)).then(sets => {
            index = buildTextIndex(Object.fromEntries(LOCALES.map((locale, i) => [locale, sets[i]])));
            listeners.forEach(listener => listener());
            return index;
        }).catch(error => { console.error(error); loading = null; });
    }
    return loading;
}

const onTextIndexReady = listener => { listeners.push(listener); };

// Spell details are large, so a spell index (one edition, both Locales) is built only when a Character shows spells.
const spellIndexes = {};
const spellLoading = {};
function ensureSpellIndex(edition) {
    if (spellIndexes[edition]) return Promise.resolve(spellIndexes[edition]);
    if (!spellLoading[edition]) {
        spellLoading[edition] = Promise.all(LOCALES.map(locale => loadSpellDetails(edition, locale))).then(sets => {
            spellIndexes[edition] = buildTextIndex(Object.fromEntries(LOCALES.map((locale, i) => [locale, { spells: sets[i].data }])));
            listeners.forEach(listener => listener());
            return spellIndexes[edition];
        }).catch(error => { console.error(error); spellLoading[edition] = null; });
    }
    return spellLoading[edition];
}

// Each returns the saved text unchanged until the index is ready, for kept characters, and for text it does not know.
function localized(character, fn, fallback) {
    // Rix's own text has its English at hand and needs no index.
    if (keepsOriginalText(character)) return (getLocale() === 'en' && RIX_TEXT_EN.get(fallback)) || fallback;
    if (!index) { ensureTextIndex(); return fallback; }
    return fn(index, getLocale());
}
const localizedItemName = (character, item) => localized(character, (ix, locale) => ix.item(item.itemId, item.name, locale), item.name);
const localizedText = (character, text) => localized(character, (ix, locale) => ix.translate(text, locale), text);
const localizedDetail = (character, text) => localized(character, (ix, locale) => ix.detail(text, locale), text);
const localizedSource = (character, text) => localized(character, (ix, locale) => ix.source(text, locale), text);

// A saved spell (name, casting time, range, duration, material, description) in the current Locale.
function localizedSpell(character, spell) {
    const edition = character?.edition || '2014';
    if (!spellIndexes[edition]) { ensureSpellIndex(edition); return spell; }
    return keepsOriginalText(character) ? spell : spellIndexes[edition].spell(spell, getLocale());
}

export { localizedDetail, ensureSpellIndex, localizedSpell, ensureTextIndex, keepsOriginalText, localizedItemName, localizedSource, localizedText, onTextIndexReady };
