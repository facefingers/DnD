// Loads the catalogs for the player's active Locale before any feature module runs
// (top-level await), so features can read them synchronously.
import { storage } from '../../storage/storage.js';
import { normalizeLocale } from '../../i18n/i18n.js';
import { loadCatalog, resolveLocale } from './catalog.js';
import { classData as classRules } from './2014/ru/class-data.js';

const locale = normalizeLocale(storage.loadSettings()?.language);
const [catalog2014, catalog2024] = await Promise.all([loadCatalog('2014', locale), loadCatalog('2024', locale)]);

// The Locale each edition's catalog is actually in (it can differ from the player's Locale
// while an edition has no catalog in that Locale yet).
export const catalogLocales = { '2014': resolveLocale('2014', locale), '2024': resolveLocale('2024', locale) };

export const classData = catalog2014.classes;
// Locale-independent class rules (saving throws, weapon proficiencies): the sheet matches them
// against Russian ability and weapon names, so they stay Russian whatever the Locale. Small file.
export { classRules };
export const { races, backgrounds, alignments } = catalog2014;
export const RULES_2024 = catalog2024.rules;
export const SPELLS_CATALOG = { '2014': catalog2014.spells, '2024': catalog2024.spells };
