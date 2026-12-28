// What a long rest gives back: the 2014 rules return half of all Hit Dice (at least one), the 2024 rules all.
const hitDiceBack = (level, edition) => edition === '2024' ? level : Math.max(1, Math.floor(level / 2));
const hitDiceAfterLongRest = (current, level, edition) => Math.min(level, current + hitDiceBack(level, edition));

export { hitDiceAfterLongRest, hitDiceBack };
