// The Character's feats as the sheet shows them. `feats` is the RuleSet list, `details` the full 2014 rules.
function takenFeats(character, feats, details, locale) {
    const taken = [...(character.feats || [])].map(feat => typeof feat === 'string' ? { id: feat } : feat);
    // The 2024 origin feat is kept apart from the feats taken later.
    if (character.originFeat && !taken.some(feat => feat.id === character.originFeat)) taken.unshift({ id: character.originFeat });
    return taken.map(feat => {
        const known = feat.id ? feats.find(entry => entry.id === feat.id) : null;
        return {
            id: feat.id || null,
            name: known?.name || feat.name || feat.id,
            description: details[feat.id]?.[locale === 'ru' ? 1 : 0] || known?.description || '',
            ability: feat.ability || null,
            hpPerLevel: feat.hpPerLevel || 0
        };
    });
}

export { takenFeats };
