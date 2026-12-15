import { getPinned, hasPinnedContent } from '../characters/pinned-content.js';
import { getMod, getProficiencyBonus } from '../sheet/sheet.js';
import { activeCharacterId, character } from '../characters/characters.js';
import { classData } from '../legacy/class-data.js';
import { renderCustomSpells } from './custom-content.js';
import { rollMultipleDice, showRollResult } from '../rolls/rolls.js';

// Получить количество слотов заклинаний для мистического плута
function getSpellSlots(level) {
    if (level >= 19) return 4;
    if (level >= 3) return 3;
    return 2;
}


// Характеристика заклинателя по классу (у Characters с закреплённым контентом она задана в seed)
const CLASS_SPELLCASTING_ABILITY = {
    wizard: 'int', cleric: 'wis', druid: 'wis', ranger: 'wis',
    bard: 'cha', paladin: 'cha', sorcerer: 'cha', warlock: 'cha'
};


function getSpellcastingAbility() {
    const pinned = getPinned();
    if (pinned?.spellcastingAbility) return pinned.spellcastingAbility;
    return CLASS_SPELLCASTING_ABILITY[character.class] || null;
}


// Обновить расчеты заклинаний
function updateSpellCalculations() {
    const ability = getSpellcastingAbility();
    const title = document.getElementById('spell-stats-title');
    const statsBox = document.querySelector('#spells .spell-stats');
    const compsBox = document.querySelector('#spells .components-info');
    const emptyBox = document.getElementById('spells-empty');

    [title, statsBox, compsBox].forEach(el => {
        if (el) el.style.display = ability ? '' : 'none';
    });

    const showCustom = !hasPinnedContent() && !!ability;
    const customSpells = document.getElementById('custom-spells');
    if (customSpells) customSpells.style.display = showCustom ? '' : 'none';

    if (emptyBox) {
        if (!hasPinnedContent() && !ability) {
            const clsName = (typeof classData !== 'undefined' && classData[character.class])
                ? classData[character.class].name : 'Этот класс';
            emptyBox.innerHTML = `<p>Класс «${clsName}» не использует заклинания.</p>`;
            emptyBox.style.display = '';
        } else {
            emptyBox.style.display = 'none';
        }
    }

    if (showCustom && typeof renderCustomSpells === 'function') renderCustomSpells();

    if (!ability) return;

    const abilityNames = { int: 'Интеллект', wis: 'Мудрость', cha: 'Харизма' };
    const prof = getProficiencyBonus(character.level);
    const mod = getMod(ability);

    const spellDC = 8 + prof + mod;
    const spellAttack = prof + mod;
    const attackText = spellAttack >= 0 ? `+${spellAttack}` : `${spellAttack}`;

    document.getElementById('spell-dc-calc').innerHTML =
        `<strong>Сила заклинаний</strong><div class="spell-stat-value">${spellDC}</div><div class="spell-stat-formula">8 + Мастерство (${prof}) + ${abilityNames[ability]} (${mod})</div>`;
    document.getElementById('spell-attack-calc').innerHTML =
        `<strong>Бонус атаки заклинаниями</strong><div class="spell-stat-value">${attackText}</div><div class="spell-stat-formula">Мастерство (${prof}) + ${abilityNames[ability]} (${mod})</div>`;

    // Заклинания и ячейки Рикса
    if (hasPinnedContent()) {
        document.getElementById('spell-dc-inline').textContent = spellDC;
        document.getElementById('spell-dc-inline2').textContent = spellDC;

        const slots = getSpellSlots(character.level);
        document.getElementById('spell-slots-total').textContent = slots;
        updateSpellSlotsUI(slots);
    }
}


// Обновить UI слотов заклинаний
function updateSpellSlotsUI(totalSlots) {
    const container = document.querySelector('.spell-slots .slot-tracker');
    if (!container) return;

    container.innerHTML = '';
    for (let i = 0; i < totalSlots; i++) {
        const label = document.createElement('label');
        label.className = 'slot-checkbox';

        const input = document.createElement('input');
        input.type = 'checkbox';
        input.className = 'spell-slot-check';

        const savedState = localStorage.getItem(`${activeCharacterId}-spell-slot-${i}`);
        if (savedState === 'checked') {
            input.checked = true;
        }

        input.addEventListener('change', () => {
            localStorage.setItem(`${activeCharacterId}-spell-slot-${i}`, input.checked ? 'checked' : 'unchecked');
        });

        const span = document.createElement('span');
        span.className = 'slot-box';
        span.textContent = i + 1;

        label.appendChild(input);
        label.appendChild(span);
        container.appendChild(label);
    }
}


function rollSpell(spellName, dice, sides) {
    const rolls = rollMultipleDice(dice, sides);
    const total = rolls.reduce((a, b) => a + b, 0);
    showRollResult(spellName, total, `${dice}к${sides}(${rolls.join(', ')})`);
}

export { rollSpell, updateSpellCalculations };
