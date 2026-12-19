// d20 rolls with advantage or disadvantage. Pure: the dice source is injected so the maths can be tested.
// mode: 'adv' keeps the larger die, 'dis' keeps the smaller, anything else is a plain single d20.
const d20 = (random = Math.random) => 1 + Math.floor(random() * 20);

function rollD20(mode, random = Math.random) {
    if (mode !== 'adv' && mode !== 'dis') {
        const kept = d20(random);
        return { mode: null, rolls: [kept], kept };
    }
    const rolls = [d20(random), d20(random)];
    const kept = mode === 'adv' ? Math.max(...rolls) : Math.min(...rolls);
    return { mode, rolls, kept };
}

const isCrit = kept => kept === 20;
const isFumble = kept => kept === 1;

export { rollD20, isCrit, isFumble };
