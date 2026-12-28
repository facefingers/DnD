import { centerEmptySpells, watchEmptySpells } from './empty-center.js';
import { getPinned, hasPinnedContent } from '../characters/pinned-content.js';
import { getMod } from '../sheet/sheet.js';
import { getProficiencyBonus, getSpellSlots } from '../domain/calculations.js';
import { activeCharacterId, character } from '../characters/characters.js';
import { classData } from '../data/catalog/active-catalogs.js';
import { renderCustomSpells } from './custom-content.js';
import { rollMultipleDice, showRollResult } from '../rolls/rolls.js';
import { storage } from '../storage/storage.js';
import { onLocaleChange, t } from '../i18n/i18n.js';

// Характеристика заклинателя по классу (у Characters с закреплённым контентом она задана в seed)
const CLASS_SPELLCASTING_ABILITY = {
    wizard: 'int', cleric: 'wis', druid: 'wis', ranger: 'wis',
    bard: 'cha', paladin: 'cha', sorcerer: 'cha', warlock: 'cha'
};


function getSpellcastingAbility() {
    const pinned = getPinned();
    if (pinned?.spellcastingAbility) return pinned.spellcastingAbility;
    // A Character can name its own ability: a subclass that casts (Arcane Trickster, Eldritch Knight) on a class that does not.
    if (character.spellcastingAbility) return character.spellcastingAbility;
    // The first class the Character has that casts (a multiclassed Character may cast only with its second class).
    const owned = character.classLevels ? Object.keys(character.classLevels) : [character.class];
    return CLASS_SPELLCASTING_ABILITY[owned.find(id => CLASS_SPELLCASTING_ABILITY[id])] || null;
}


// Обновить расчеты заклинаний
globalThis.document && watchEmptySpells();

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
                ? classData[character.class].name : t('spells.empty.thisClass');
            emptyBox.innerHTML = `<p>${t('spells.empty.noSpells', { name: clsName })}</p>
                <p class="spells-empty-hint">${t('spells.empty.hideHint')}</p>
                <button type="button" onclick="openSettingsModal()">${t('spells.empty.openSettings')}</button>`;
            emptyBox.style.display = '';
        } else {
            emptyBox.style.display = 'none';
        }
        centerEmptySpells();
    }

    if (showCustom && typeof renderCustomSpells === 'function') renderCustomSpells();

    if (!ability) return;

    const abilityNames = { int: t('spells.ability.int'), wis: t('spells.ability.wis'), cha: t('spells.ability.cha') };
    const prof = getProficiencyBonus(character.level);
    const mod = getMod(ability);

    const spellDC = 8 + prof + mod;
    const spellAttack = prof + mod;
    const attackText = spellAttack >= 0 ? `+${spellAttack}` : `${spellAttack}`;

    document.getElementById('spell-dc-calc').innerHTML =
        `<strong>${t('spells.stats.dc')}</strong><div class="spell-stat-value">${spellDC}</div><div class="spell-stat-formula">${t('spells.stats.dcFormula', { prof, ability: abilityNames[ability], mod })}</div>`;
    document.getElementById('spell-attack-calc').innerHTML =
        `<strong>${t('spells.stats.attack')}</strong><div class="spell-stat-value">${attackText}</div><div class="spell-stat-formula">${t('spells.stats.attackFormula', { prof, ability: abilityNames[ability], mod })}</div>`;

    // Заклинания и ячейки Рикса
    if (hasPinnedContent()) {
        document.getElementById('spell-dc-inline').textContent = spellDC;
        document.getElementById('spell-dc-inline2').textContent = spellDC;

        const slots = getSpellSlots(character.level);
        document.getElementById('spell-slots-total').textContent = slots[0];
        updateSpellSlotsUI(slots);
    }
}


// Обновить UI слотов заклинаний. 1st-level circles come first; higher levels get a labelled row each.
// A slot's storage index runs across all levels, so a rest can reset them in document order.
function updateSpellSlotsUI(slotsByLevel) {
    const container = document.querySelector('.spell-slots .slot-tracker');
    if (!container) return;

    container.innerHTML = '';
    let index = 0;
    slotsByLevel.forEach((count, levelIndex) => {
        if (!count) return;
        const row = document.createElement('div');
        row.className = 'slot-row';
        if (levelIndex > 0) {
            const heading = document.createElement('span');
            heading.className = 'slot-row-label';
            heading.textContent = t('spells.custom.levelHeading', { level: levelIndex + 1 });
            row.appendChild(heading);
        }
        for (let i = 0; i < count; i++) row.appendChild(slotCircle(index++, i + 1));
        container.appendChild(row);
    });
}


function slotCircle(index, number) {
    const label = document.createElement('label');
    label.className = 'slot-checkbox';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.className = 'spell-slot-check';
    input.checked = storage.getItem(`${activeCharacterId}-spell-slot-${index}`) === 'checked';
    input.addEventListener('change', () => {
        storage.setItem(`${activeCharacterId}-spell-slot-${index}`, input.checked ? 'checked' : 'unchecked');
    });

    const span = document.createElement('span');
    span.className = 'slot-box';
    span.textContent = number;

    label.append(input, span);
    return label;
}


function rollSpell(spellName, dice, sides) {
    const rolls = rollMultipleDice(dice, sides);
    const total = rolls.reduce((a, b) => a + b, 0);
    showRollResult(spellName, total, `${t('spells.roll.dice', { dice, sides })}(${rolls.join(', ')})`);
}

export { rollSpell, updateSpellCalculations };

// The calculations box is built in JS, so redraw it when the Locale changes.
onLocaleChange(() => { if (character) updateSpellCalculations(); });
