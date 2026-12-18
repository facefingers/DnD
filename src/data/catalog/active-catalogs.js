// The Rules Catalogs for the player's active Locale. They are loaded before any feature module
// runs (top-level await), so features can read the exports synchronously. The exports are live
// bindings: reloadCatalogs(locale) swaps them and fires "catalogs-changed" on document, so
// features can redraw what they show.
import { storage } from '../../storage/storage.js';
import { normalizeLocale } from '../../i18n/i18n.js';
import { loadCatalogSet } from './catalog-set.js';
import { classData as classRules } from './2014/ru/class-data.js';
import { applyToLegacyCatalogs, loadCustomRules } from '../../custom-rules/custom-rules.js';

export let catalogLocales, classData, races, backgrounds, alignments, RULES_2024, SPELLS_CATALOG;

function apply(set) {
    ({ catalogLocales, classData, races, backgrounds, alignments, RULES_2024, SPELLS_CATALOG } = set);
    refreshCustomRules();
}

// The player's custom classes and species appear in the legacy catalogs the Character Creator reads.
export function refreshCustomRules() {
    applyToLegacyCatalogs({ classData, classRules, races }, loadCustomRules());
}

apply(await loadCatalogSet(normalizeLocale(storage.loadSettings()?.language)));

// Locale-independent class rules (saving throws, weapon proficiencies): the sheet matches them
// against Russian ability and weapon names, so they stay Russian whatever the Locale. Small file.
export { classRules };

let latestRequest = 0;

// Loads the catalogs of a new Locale (only that Locale's files are requested; ones already
// loaded come from the loader's cache) and swaps them in. A slower, older request never
// overwrites a newer one.
export async function reloadCatalogs(locale) {
    const request = ++latestRequest;
    const set = await loadCatalogSet(normalizeLocale(locale));
    if (request !== latestRequest) return false;
    apply(set);
    document.dispatchEvent(new CustomEvent('catalogs-changed', { detail: { catalogLocales } }));
    return true;
}
