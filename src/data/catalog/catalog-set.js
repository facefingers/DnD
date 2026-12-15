// Everything the features read from the Rules Catalogs for one Locale, as one value.
import { loadCatalog, resolveLocale } from './catalog.js';

async function loadCatalogSet(locale) {
    const [catalog2014, catalog2024] = await Promise.all([loadCatalog('2014', locale), loadCatalog('2024', locale)]);
    return {
        // The Locale each edition's catalog is actually in (it can differ from the player's Locale
        // while an edition has no catalog in that Locale).
        catalogLocales: { '2014': resolveLocale('2014', locale), '2024': resolveLocale('2024', locale) },
        classData: catalog2014.classes,
        races: catalog2014.races,
        backgrounds: catalog2014.backgrounds,
        alignments: catalog2014.alignments,
        RULES_2024: catalog2024.rules,
        SPELLS_CATALOG: { '2014': catalog2014.spells, '2024': catalog2024.spells }
    };
}

export { loadCatalogSet };
