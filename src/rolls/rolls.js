import { escapeSkillBonusText, getMod } from '../sheet/sheet.js';
import { getProficiencyBonus, getSneakAttackDice } from '../domain/calculations.js';
import { character } from '../characters/characters.js';
import { t } from '../i18n/i18n.js';
import { rollD20 } from './d20.js';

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


// Advantage / disadvantage for the next d20 roll. It applies to one roll and then resets
// (the situation that grants it, such as a flanking ally, rarely lasts past the attack).
let d20Mode = null;

function syncD20Controls() {
    document.querySelectorAll('[data-d20-mode]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.d20Mode === d20Mode));
    });
}

function toggleD20Mode(mode) {
    d20Mode = d20Mode === mode ? null : mode;
    syncD20Controls();
}

// One d20 for any roll: honours and then clears the pending mode.
// Returns the kept die and its text for the result: "1к20(13)" or "к20 (10, 17), большее".
function rollTheD20() {
    const result = rollD20(d20Mode);
    d20Mode = null;
    syncD20Controls();
    const text = result.mode
        ? t(result.mode === 'adv' ? 'sheet.rolls.d20adv' : 'sheet.rolls.d20dis', { rolls: result.rolls.join(', ') })
        : t('sheet.rolls.d20', { roll: result.kept });
    return { roll: result.kept, text };
}

function rollPlainD20() {
    const { roll, text } = rollTheD20();
    showRollResult(t('sheet.rolls.d20Title'), roll, text);
}

// Броски
function rollAttack(weaponName, abilityKey, proficient = true) {
    const prof = getProficiencyBonus(character.level);
    const mod = getMod(abilityKey);
    const bonus = mod + (proficient ? prof : 0);

    const { roll, text } = rollTheD20();
    const total = roll + bonus;
    const crit = roll === 20 ? t('sheet.rolls.crit') : roll === 1 ? t('sheet.rolls.fail') : '';
    showRollResult(t('sheet.rolls.attackHit', { name: weaponName }), total, `${text} + ${mod}${proficient ? ` + ${prof}` : ''}${crit}`);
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
    // A sentence in place of a number ("... is ready for adventure") is set small, so it fits.
    // So is any word: an event's name at the size of a die roll runs off the notice.
    const isText = String(total).length > 8 || /\p{L}{4}/u.test(String(total));
    resultElement.className = isText ? 'roll-result roll-result-message' : 'roll-result';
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
    }, 2500);
}

export { rollDice, rollPlainD20, rollTheD20, syncD20Controls, toggleD20Mode, rollMultipleDice, rollSneakAttack, showRollResult, updateSneakAttack };
