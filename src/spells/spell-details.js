// A saved spell's card: what the catalog knows about it, for spells saved with only a name and a level.

const BLANK = ['time', 'range', 'duration', 'description'];
const isBlank = spell => BLANK.every(field => !spell[field]);
const key = spell => `${spell.level}:${String(spell.name).toLocaleLowerCase()}`;

// Returns the list with blank spells filled from the catalog, or null when there is nothing to fill.
// `catalog` is the edition's spell lists by class, `details` its cards by index, both in one language.
async function fillBlankSpells(list, catalog, loadDetails) {
    if (!list.some(isBlank)) return null;
    const known = new Map(Object.values(catalog || {}).flat().map(spell => [key(spell), spell.index]));
    if (!list.some(spell => isBlank(spell) && known.has(key(spell)))) return null;
    const details = await loadDetails();
    let changed = false;
    const filled = list.map(spell => {
        const detail = isBlank(spell) ? details[known.get(key(spell))] : null;
        if (!detail) return spell;
        changed = true;
        return {
            ...spell,
            time: detail.castingTime || '', range: detail.range || '', duration: detail.duration || '',
            components: detail.components || [], material: detail.material || '',
            description: [...[].concat(detail.description || []), ...[].concat(detail.higherLevel || [])].join('\n')
        };
    });
    return changed ? filled : null;
}

export { fillBlankSpells };
