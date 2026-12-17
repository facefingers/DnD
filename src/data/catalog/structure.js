// Language-independent structure of a Rules Edition's classes, species and backgrounds: ids and numbers
// that the creator applies to a Character. Loaded on demand, like the reference data (ADR-0003).
//
// Only 2014 has it so far; the 2024 data already carries its structure in the API-shaped catalog.
const LOADERS = {
    '2014': () => Promise.all([
        import('./2014/class-structure.js'),
        import('./2014/background-structure.js'),
        import('./2014/race-structure.js')
    ]).then(([classes, backgrounds, races]) => ({
        classes: classes.CLASS_STRUCTURE,
        backgrounds: backgrounds.BACKGROUND_STRUCTURE,
        toolGroups: backgrounds.TOOL_GROUPS,
        races: races.RACE_STRUCTURE
    }))
};

const cache = new Map();

// { classes, backgrounds, toolGroups, races } for the edition, keyed by the catalog ids.
function loadStructure(edition) {
    if (!LOADERS[edition]) return Promise.reject(new Error(`No structure for Rules Edition: ${edition}`));
    if (!cache.has(edition)) cache.set(edition, LOADERS[edition]());
    return cache.get(edition);
}

export { loadStructure };
