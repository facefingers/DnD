// Loads the catalogs of every Locale once, builds the text index (stored-text.js) and tells the screens that show
// saved text to draw again. Until it is ready the saved text is shown as it is.
import { loadCatalogSet } from '../data/catalog/catalog-set.js';
import { loadEquipment, loadFeatureText } from '../data/catalog/reference.js';
import { getSeed, getConvertedSeeds } from '../seed/seeds.js';
import { buildTextIndex } from './stored-text.js';
import { getLocale } from './i18n.js';

const LOCALES = ['ru', 'en'];
const EDITIONS = ['2014', '2024'];

let index = null;
let loading = null;
const listeners = [];

// Characters that carry hand-written text (the seed Rix and his copy) keep it in every Locale.
const keepsOriginalText = character => !!character && (!!character.keepOriginalText || !!getSeed(character.id) || getConvertedSeeds().some(seed => seed.character.id === character.id));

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
        traits: catalogs.RULES_2024?.traits || []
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

// Each returns the saved text unchanged until the index is ready, for kept characters, and for text it does not know.
function localized(character, fn, fallback) {
    if (!index) { ensureTextIndex(); return fallback; }
    return keepsOriginalText(character) ? fallback : fn(index, getLocale());
}
const localizedItemName = (character, item) => localized(character, (ix, locale) => (item.itemId ? ix.item(item.itemId, item.name, locale) : item.name), item.name);
const localizedText = (character, text) => localized(character, (ix, locale) => ix.translate(text, locale), text);
const localizedSource = (character, text) => localized(character, (ix, locale) => ix.source(text, locale), text);

export { ensureTextIndex, keepsOriginalText, localizedItemName, localizedSource, localizedText, onTextIndexReady };
