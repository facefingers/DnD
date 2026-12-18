// What a class gains from one level to the next: features, spell slots, proficiency bonus, new spell
// access and the choices the player must make. Pure: it reads the class progression and feature text
// (src/data/catalog/<edition>/class-progression.js and <locale>/class-feature-text.js).
//
// Preview { level, classId, profBonus { from, to, changed }, features [{ id, name, description[], kind }],
//           slots { from[9], to[9], changed }, cantrips { from, to }, spells { known|prepared: { from, to } },
//           newSpellLevel|null, choices [{ type: 'subclass'|'asi'|'epic-boon' }] }
//
// choices: 'subclass', 'asi', 'epic-boon' and 'spells' (new cantrips or spells to pick).
// A feature `kind` is 'feature' (a normal one), 'subclass' (the choice of a subclass), 'subclassFeature'
// (a placeholder that the chosen subclass fills in, e.g. "Primal Path Feature"), 'asi' or 'epic-boon'.
// Subclass features themselves are not in the data, so a level only says that one is due.

// 2014 features that are the subclass choice; in 2024 it is `<class>-subclass`.
const SUBCLASS_CHOICE_2014 = new Set([
    'primal-path', 'bard-college', 'divine-domain', 'druid-circle', 'martial-archetype', 'monastic-tradition',
    'sacred-oath', 'ranger-archetype', 'roguish-archetype', 'sorcerous-origin', 'otherworldly-patron', 'arcane-tradition'
]);

function featureKind(id, { classId, edition, firstSubclassLevel, level }) {
    if (/ability-score-improvement/.test(id)) return 'asi';
    if (/epic-boon/.test(id)) return 'epic-boon';
    if (edition === '2014') {
        if (SUBCLASS_CHOICE_2014.has(id)) return 'subclass';
        if (/-improvement-\d+$/.test(id) && SUBCLASS_CHOICE_2014.has(id.replace(/-improvement-\d+$/, ''))) return 'subclassFeature';
        return 'feature';
    }
    if (id === `${classId}-subclass`) return level === firstSubclassLevel ? 'subclass' : 'subclassFeature';
    return 'feature';
}

const levelOf = (rows, level) => rows.find(row => row.level === level);

// Level the player first picks a subclass at, or null when the class never asks (cannot happen for SRD classes).
function firstSubclassLevel(rows, classId, edition) {
    const row = rows.find(r => r.features.some(id => (edition === '2014' ? SUBCLASS_CHOICE_2014.has(id) : id === `${classId}-subclass`)));
    return row ? row.level : null;
}

const maxSpellLevel = slots => slots ? slots.reduce((max, count, index) => (count > 0 ? index + 1 : max), 0) : 0;

// What happens when a Character of `classId` goes to `level`. `progression` is CLASS_PROGRESSION and
// `featureText` is FEATURE_TEXT (one Locale). A feature with no text in the Locale keeps only its id.
function levelUpPreview({ edition, classId, level, progression, featureText }) {
    const rows = progression[classId];
    const row = rows && levelOf(rows, level);
    if (!row) throw new Error(`No progression for ${classId} at level ${level}`);
    const before = levelOf(rows, level - 1) || null;
    const subclassLevel = firstSubclassLevel(rows, classId, edition);

    const features = row.features.map(id => ({
        id,
        name: featureText[id]?.name || id,
        description: featureText[id]?.description || [],
        kind: featureKind(id, { classId, edition, firstSubclassLevel: subclassLevel, level })
    }));

    const slotsBefore = before?.spellcasting?.slots || Array(9).fill(0);
    const slotsAfter = row.spellcasting?.slots || Array(9).fill(0);
    const key = row.spellcasting?.prepared != null || before?.spellcasting?.prepared != null ? 'prepared' : 'known';
    const newMax = maxSpellLevel(slotsAfter);
    const spells = row.spellcasting ? { kind: key, from: before?.spellcasting?.[key] ?? 0, to: row.spellcasting[key] ?? 0 } : null;

    const choices = [];
    if (features.some(f => f.kind === 'subclass')) choices.push({ type: 'subclass' });
    if (features.some(f => f.kind === 'asi')) choices.push({ type: 'asi' });
    if (features.some(f => f.kind === 'epic-boon')) choices.push({ type: 'epic-boon' });
    // Spells to learn or prepare: new cantrips, a bigger known/prepared list (2014 prepared casters choose daily, so only
    // the table's own numbers count), a bigger spellbook, or the first slots of a half-caster.
    if (row.spellcasting) {
        const prev = before?.spellcasting;
        const up = field => (row.spellcasting[field] ?? 0) > (prev?.[field] ?? 0);
        if (classId === 'wizard' || up('cantrips') || up('known') || up('prepared') || newMax > maxSpellLevel(slotsBefore)) choices.push({ type: 'spells' });
    }

    return {
        level,
        classId,
        profBonus: { from: before?.profBonus ?? row.profBonus, to: row.profBonus, changed: !!before && before.profBonus !== row.profBonus },
        features,
        slots: { from: slotsBefore, to: slotsAfter, changed: slotsBefore.some((n, i) => n !== slotsAfter[i]) },
        cantrips: row.spellcasting ? { from: before?.spellcasting?.cantrips ?? 0, to: row.spellcasting.cantrips } : null,
        spells,
        newSpellLevel: newMax > maxSpellLevel(slotsBefore) ? newMax : null,
        choices
    };
}

// The spell slots a character has at `level` as the sheet stores them: { [spell level]: { total, used } }.
// Keeps `used` from the existing slots, capped at the new total.
function slotsForLevel(progression, classId, level, existing = {}) {
    const row = levelOf(progression[classId] || [], level);
    const result = {};
    (row?.spellcasting?.slots || []).forEach((total, index) => {
        if (total > 0) result[index + 1] = { total, used: Math.min(existing[index + 1]?.used || 0, total) };
    });
    return result;
}

export { SUBCLASS_CHOICE_2014, featureKind, levelUpPreview, maxSpellLevel, slotsForLevel };
