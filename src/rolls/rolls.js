import { escapeSkillBonusText, getMod } from '../sheet/sheet.js';
import { getProficiencyBonus, getSneakAttackDice } from '../domain/calculations.js';
import { character } from '../characters/characters.js';
import { t } from '../i18n/i18n.js';

// Функция для броска кости
function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
}


function rollMultipleDice(count, sides) {
    const rolls = [];
    for (let i = 0; i < count; i++) {
        rolls.push(rollDice(sides));
    }
    return rolls;
}


// Обновить скрытую атаку
function updateSneakAttack() {
    const dice = getSneakAttackDice(character.level);
    document.getElementById('sneak-level').textContent = t('sheet.rolls.sneakLevel', { level: character.level });
    document.getElementById('sneak-calc').innerHTML =
        t('sheet.rolls.sneakCalc', { dice });
}


// Броски
function rollAttack(weaponName, abilityKey, proficient = true) {
    const prof = getProficiencyBonus(character.level);
    const mod = getMod(abilityKey);
    const bonus = mod + (proficient ? prof : 0);

    const roll = rollDice(20);
    const total = roll + bonus;
    const crit = roll === 20 ? t('sheet.rolls.crit') : roll === 1 ? t('sheet.rolls.fail') : '';
    showRollResult(t('sheet.rolls.attackHit', { name: weaponName }), total, `${t('sheet.rolls.d20', { roll })} + ${mod}${proficient ? ` + ${prof}` : ''}${crit}`);
}


function rollDamage(weaponName, dice, sides, abilityKey, damageType) {
    const mod = getMod(abilityKey);
    const rolls = rollMultipleDice(dice, sides);
    const sum = rolls.reduce((a, b) => a + b, 0);
    const total = sum + mod;
    const modStr = mod !== 0 ? ` + ${mod}` : '';
    const typeStr = damageType ? ` ${damageType}` : '';
    showRollResult(t('sheet.rolls.attackDamage', { name: weaponName }), total, `${t('sheet.rolls.dice', { dice, sides, rolls: rolls.join(', ') })}${modStr}${typeStr}`);
}


function rollSneakAttack() {
    const dice = getSneakAttackDice(character.level);
    const rolls = rollMultipleDice(dice, 6);
    const total = rolls.reduce((a, b) => a + b, 0);
    showRollResult(t('sheet.rolls.sneakTitle'), total, t('sheet.rolls.sneakDetail', { dice, rolls: rolls.join(', ') }));
}


// Показать результат броска
function showRollResult(title, total, detail = '') {
    const resultsContainer = document.getElementById('roll-results');
    const resultElement = document.createElement('div');
    resultElement.className = 'roll-result';
    resultElement.innerHTML = `
        <div class="roll-result-title">${escapeSkillBonusText(title)}</div>
        <div class="roll-result-value">${total}</div>
        ${detail ? `<div class="roll-result-detail">${escapeSkillBonusText(detail)}</div>` : ''}
    `;
    resultsContainer.appendChild(resultElement);

    setTimeout(() => {
        resultElement.style.opacity = '0';
        resultElement.style.transform = 'translateY(-20px)';
        resultElement.style.transition = 'all 0.3s ease';
        setTimeout(() => resultElement.remove(), 300);
    }, 4000);
}

export { rollDice, rollMultipleDice, rollSneakAttack, showRollResult, updateSneakAttack };
