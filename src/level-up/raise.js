// Choices owed after a Character was created several levels up at once. Pure.
// A subclass is picked once and the spells once, for the level reached; every ability score
// improvement and epic boon stays.
function mergeChoices(choices) {
    const subclass = choices.find(choice => choice.type === 'subclass');
    const spells = choices.filter(choice => choice.type === 'spells').at(-1);
    return choices.filter(choice => (choice.type !== 'subclass' && choice.type !== 'spells') || choice === subclass || choice === spells);
}

export { mergeChoices };
