// Ready layouts of the wide sheet: which columns there are and which section stands in which.
// Pure data, so it can be tested without a page.
const SECTION_IDS = ['stats', 'combat', 'inventory', 'spells', 'guide', 'notes', 'journal', 'events'];

const PRESETS = {
    rows: { tracks: [1], columns: [SECTION_IDS] },
    columns: { tracks: [1, 1, 1], columns: [['stats'], ['combat', 'spells', 'guide'], ['inventory', 'notes', 'journal', 'events']] },
    grid: { tracks: [1, 1], columns: [['stats', 'inventory', 'notes'], ['combat', 'spells', 'guide', 'journal', 'events']] },
    priority: { tracks: [1, 2, 1], columns: [['stats'], ['combat', 'inventory', 'notes'], ['spells', 'guide', 'journal', 'events']] }
};

function freshLayout(preset) {
    const found = PRESETS[preset] ? preset : 'rows';
    return { preset: found, columns: PRESETS[found].columns.map(column => [...column]) };
}


// What was saved, made whole: unknown and repeated sections go, missing ones return to their default column.
function readLayout(raw) {
    let saved;
    try {
        saved = JSON.parse(raw);
    } catch (error) {
        return null;
    }
    if (!saved || !PRESETS[saved.preset] || !Array.isArray(saved.columns)) return null;
    const fresh = freshLayout(saved.preset);
    const seen = new Set();
    const columns = fresh.columns.map((column, index) => (Array.isArray(saved.columns[index]) ? saved.columns[index] : [])
        .filter(id => SECTION_IDS.includes(id) && !seen.has(id) && seen.add(id)));
    fresh.columns.forEach((column, index) => column.forEach(id => {
        if (!seen.has(id)) columns[index].push(id);
    }));
    const shares = Array.isArray(saved.shares) && saved.shares.length === columns.length
        && saved.shares.every(share => Number.isFinite(share) && share > 0) ? saved.shares : null;
    return shares ? { preset: saved.preset, columns, shares } : { preset: saved.preset, columns };
}


// How wide each column is, relative to the others.
const columnShares = layout => layout.shares || PRESETS[layout.preset].tracks;


// Moves the line after column `index` by `delta` shares: one column grows by what its neighbour gives up.
function resizeColumns(layout, index, delta, smallest = 0) {
    const shares = [...columnShares(layout)];
    const pair = shares[index] + shares[index + 1];
    const least = Math.min(smallest, pair / 2);
    shares[index] = Math.min(pair - least, Math.max(least, shares[index] + delta));
    shares[index + 1] = pair - shares[index];
    return { ...layout, shares };
}


// Puts a section into a column, above `before`, or at the bottom.
function moveSection(layout, id, column, before = null) {
    if (before === id) return layout;
    const columns = layout.columns.map(list => list.filter(other => other !== id));
    if (!columns[column]) return layout;
    const at = columns[column].indexOf(before);
    columns[column].splice(at < 0 ? columns[column].length : at, 0, id);
    return { ...layout, columns };
}

export { PRESETS, SECTION_IDS, columnShares, freshLayout, moveSection, readLayout, resizeColumns };
