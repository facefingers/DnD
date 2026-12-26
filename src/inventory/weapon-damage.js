// A weapon's damage dice live in its description ("1к8 колющий"); the item form reads and writes them there.
const DICE = /(\d+)\s*[кkdд]\s*(\d+)/i;

// { count, sides } as written in the description; zeros when it has no dice.
function readDamage(detail) {
    const match = String(detail || '').match(DICE);
    return match ? { count: Number(match[1]), sides: Number(match[2]) } : { count: 0, sides: 0 };
}

// The description with its dice set to count × d`sides`; `sides` 0 takes them out. `letter` is used
// only when there are no dice to replace.
function writeDamage(detail, count, sides, letter = 'к') {
    const text = String(detail || '');
    const match = text.match(DICE);
    if (!sides) return match ? text.replace(match[0], '').replace(/^[\s,.;:—-]+/, '').trim() : text;
    const dice = `${count || 1}${match ? match[0].match(/[кkdд]/i)[0] : letter}${sides}`;
    if (match) return text.replace(match[0], () => dice);
    return text ? `${dice} ${text}` : dice;
}

export { readDamage, writeDamage };
