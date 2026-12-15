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
function getSpellSlots(level) {
    if (level >= 19) return 4;
    if (level >= 3) return 3;
    return 2;
}

export { calculateModifier, getProficiencyBonus, getSneakAttackDice, getSpellSlots };
