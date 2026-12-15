// Loads the catalogs for the player's active Locale before any feature module runs
// (top-level await), so features can read them synchronously.
import { storage } from '../../storage/storage.js';
import { normalizeLocale } from '../../i18n/i18n.js';
import { loadCatalog } from './catalog.js';

const locale = normalizeLocale(storage.loadSettings()?.language);
const [catalog2014, catalog2024] = await Promise.all([loadCatalog('2014', locale), loadCatalog('2024', locale)]);

export const classData = catalog2014.classes;
export const { races, backgrounds, alignments } = catalog2014;
export const RULES_2024 = catalog2024.rules;
export const SPELLS_CATALOG = { '2014': catalog2014.spells, '2024': catalog2024.spells };
