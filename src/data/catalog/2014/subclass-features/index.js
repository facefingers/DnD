// What each 2014 subclass gives at which class level.
import { ARCANE } from './arcane.js';
import { DIVINE } from './divine.js';
import { MARTIAL } from './martial.js';

const SUBCLASS_FEATURES = { ...MARTIAL, ...DIVINE, ...ARCANE };

// The features a subclass grants at levels `from`..`to`, in the given Locale, shaped like the class features.
function subclassFeatures(subclassId, locale, to, from = to) {
    return (SUBCLASS_FEATURES[subclassId] || [])
        .filter(([level]) => level >= from && level <= to)
        .map(([level, ruName, ruText, enName, enText], index) => ({
            id: `${subclassId}-${level}-${index}`,
            level,
            name: locale === 'ru' ? ruName : enName,
            description: [locale === 'ru' ? ruText : enText],
            kind: 'feature'
        }));
}

// A level preview with the chosen subclass's real features in place of the "subclass feature" placeholder.
function withSubclassFeatures(preview, subclassId, locale) {
    const granted = preview ? subclassFeatures(subclassId, locale, preview.level) : [];
    if (!granted.length) return preview;
    return { ...preview, features: [...preview.features.filter(feature => feature.kind !== 'subclassFeature'), ...granted] };
}

export { SUBCLASS_FEATURES, subclassFeatures, withSubclassFeatures };
