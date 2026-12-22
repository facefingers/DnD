// Чистые расчёты правил: без DOM и без доступа к хранилищу.

// Модификатор характеристики
function calculateModifier(score) {
    return Math.floor((score - 10) / 2);
}


// Бонус мастерства по уровню
function getProficiencyBonus(level) {
    return Math.ceil(level / 4) + 1;
}


// Количество кубов d6 скрытой атаки по уровню
function getSneakAttackDice(level) {
    return Math.ceil(level / 2);
}


// Количество слотов заклинаний для мистического плута
// Arcane Trickster table (PHB): slots of spell levels 1 to 4, as [levels where the count changes, count].
const TRICKSTER_SLOTS = [
    [[3, 2], [4, 3], [7, 4]],
    [[7, 2], [10, 3]],
    [[13, 2], [16, 3]],
    [[19, 1]]
];

// The number of slots of each spell level: index 0 is 1st level. Levels without slots yet are 0.
function getSpellSlots(level) {
    return TRICKSTER_SLOTS.map(steps => steps.reduce((count, [from, slots]) => (level >= from ? slots : count), 0));
}

export { calculateModifier, getProficiencyBonus, getSneakAttackDice, getSpellSlots };
