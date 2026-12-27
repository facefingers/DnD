// The bonus of a skill check, taken apart so a roll can say where each number comes from. Pure.
// Only the highest Proficiency Bonus multiplier applies: proficiency (1), expertise (2) or a custom source.
// A source may also add a flat number (`bonus`, a +1 item); those all stack.
// `source` says what gave that multiplier: 'proficiency', 'expertise', the custom source itself, or null.
function skillBonusParts({ mod, proficiencyBonus, hasProficiency = false, hasExpertise = false, sources = [] }) {
    let multiplier = hasExpertise ? 2 : (hasProficiency ? 1 : 0);
    let source = hasExpertise ? 'expertise' : (hasProficiency ? 'proficiency' : null);
    for (const candidate of sources) {
        const value = Number(candidate.multiplier);
        if (value > multiplier) {
            multiplier = value;
            source = candidate;
        }
    }
    const proficiency = Math.floor(proficiencyBonus * multiplier);
    const bonuses = sources.filter(candidate => Number(candidate.bonus));
    const flat = bonuses.reduce((sum, candidate) => sum + Number(candidate.bonus), 0);
    return { mod, multiplier, source, proficiency, bonuses, total: mod + proficiency + flat };
}

export { skillBonusParts };
