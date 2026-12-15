import { activeCharacterId, character } from '../characters/characters.js';
import { getDefaultInventory } from '../seed/seeds.js';
import { hasPinnedContent } from '../characters/pinned-content.js';
import { getMod, getWeaponTypeAndProperties } from '../sheet/sheet.js';
import { getProficiencyBonus } from '../domain/calculations.js';
import { setupContentCardDragAndDrop } from '../layout/layout.js';
import { rollDice, rollMultipleDice, showRollResult } from '../rolls/rolls.js';
import { storage } from '../storage/storage.js';

// === АТАКИ ИЗ ИНВЕНТАРЯ, ЗАКЛИНАНИЯ И ЯЧЕЙКИ ВРУЧНУЮ ===
// Для всех персонажей, кроме Рикса. Подключать ПОСЛЕ script.js

const ABILITY_NAMES_RU = {
    str: 'Сила', dex: 'Ловкость', con: 'Телосложение',
    int: 'Интеллект', wis: 'Мудрость', cha: 'Харизма'
};

function escHtml(s) {
    return String(s).replace(/[&<>"']/g, c => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
}

function signed(n) {
    return n >= 0 ? `+${n}` : `${n}`;
}

function modText(n) {
    return n === 0 ? '' : ` ${n > 0 ? '+' : '−'} ${Math.abs(n)}`;
}

// ================= АТАКИ ИЗ ИНВЕНТАРЯ =================

function getInventoryWeapons() {
    const inventory = JSON.parse(storage.getItem(`${activeCharacterId}-inventory`)) || getDefaultInventory(activeCharacterId);
    return inventory.weapon || [];
}

// Определяем характеристику, бонус и кубик урона по названию и описанию предмета
function getWeaponInfo(item) {
    const detail = item.detail || '';
    const text = `${item.name} ${detail}`.toLowerCase();

    const ranged = /дальн|лук|арбалет|праща|дротик/.test(text);
    const finesse = /фехтов|кинжал|рапир|короткий меч|скимитар|плеть|дротик/.test(text);

    const strMod = getMod('str');
    const dexMod = getMod('dex');

    let ability = 'str';
    if (ranged) ability = 'dex';
    else if (finesse) ability = dexMod > strMod ? 'dex' : 'str';

    const mod = getMod(ability);
    const prof = item.proficient === false ? 0 : getProficiencyBonus(character.level);
    const m = detail.match(/(\d+)\s*[кkdд]\s*(\d+)/i);

    return {
        ability,
        mod,
        prof,
        hit: mod + prof,
        dice: m ? parseInt(m[1]) : 0,
        sides: m ? parseInt(m[2]) : 0,
        dmgType: m ? detail.replace(m[0], '').replace(/^[\s,.;:—-]+/, '').trim() : ''
    };
}

function renderWeaponAttacks() {
    const box = document.getElementById('weapon-attacks-container');
    if (!box) return;

    const prof = getProficiencyBonus(character.level);
    const strMod = getMod('str');
    const unarmedHit = strMod + prof;
    const unarmedDmg = Math.max(0, 1 + strMod);

    let html = `
        <div class="action-card weapon" data-layout-id="unarmed">
            <div class="action-header">
                <h4>👊 Безоружный удар</h4>
                <div class="weapon-rolls">
                    <button class="roll-btn-inline" onclick="rollUnarmedAttack()">⚔️</button>
                    <button class="roll-btn-inline" onclick="rollUnarmedDamage()">💥</button>
                </div>
            </div>
            <p class="action-desc"><strong>Попадание:</strong> 1к20 + Сила (${strMod}) + Мастерство (${prof}) = <strong>${signed(unarmedHit)}</strong>.</p>
            <p class="action-desc"><strong>Урон:</strong> 1 + Сила (${strMod}) = <strong>${unarmedDmg}</strong> дробящий.</p>
        </div>`;

    const weapons = getInventoryWeapons()
        .map((w, i) => ({ w, i }))
        .sort((a, b) => (b.w.equipped ? 1 : 0) - (a.w.equipped ? 1 : 0));

    weapons.forEach(({ w, i }) => {
        const info = getWeaponInfo(w);
        const abilityName = ABILITY_NAMES_RU[info.ability];
        const hasDamage = info.dice > 0;
        const profPart = info.prof ? ` + Мастерство (${info.prof})` : '';

        // Получаем тип и свойства оружия
        const typeInfo = typeof getWeaponTypeAndProperties === 'function' ? getWeaponTypeAndProperties(w) : { category: '', properties: [], damageType: '' };
        const weaponDetails = [];
        if (typeInfo.category) weaponDetails.push(typeInfo.category);
        if (typeInfo.damageType) weaponDetails.push(typeInfo.damageType);
        if (typeInfo.properties.length > 0) weaponDetails.push(...typeInfo.properties);
        let weaponDetailsText = weaponDetails.length > 0 ? weaponDetails.join(', ') : '';
        // Первое слово с заглавной буквы
        if (weaponDetailsText) {
            weaponDetailsText = weaponDetailsText.charAt(0).toUpperCase() + weaponDetailsText.slice(1);
            // Добавляем точку в конце
            if (!weaponDetailsText.match(/[.!?]$/)) {
                weaponDetailsText += '.';
            }
        }

        html += `
        <div class="action-card weapon" data-layout-id="weapon-${i}">
            <div class="action-header">
                <h4>🗡️ ${escHtml(w.name)}${w.equipped ? ' <span class="equipped-badge">●</span>' : ''}</h4>
                <div class="weapon-rolls">
                    <button class="roll-btn-inline" onclick="rollInventoryAttack(${i})">⚔️</button>
                    ${hasDamage ? `<button class="roll-btn-inline" onclick="rollInventoryDamage(${i})">💥</button>` : ''}
                </div>
            </div>
            ${weaponDetailsText ? `<p class="combat-weapon-detail">${escHtml(weaponDetailsText)}</p>` : ''}
            <p class="action-desc"><strong>Попадание:</strong> 1к20 + ${abilityName} (${info.mod})${profPart} = <strong>${signed(info.hit)}</strong>.</p>
            ${hasDamage
                ? `<p class="action-desc"><strong>Урон:</strong> ${info.dice}к${info.sides} + ${abilityName} (${info.mod}) = <strong>${info.dice}к${info.sides}${modText(info.mod).replace(/ /g, '')}</strong> ${escHtml(info.dmgType)}.</p>`
                : `<p class="action-desc"><strong>Урон:</strong> не указан. Добавьте в описание предмета кубик, например «1к6 колющий».</p>`}
            <label class="checkbox-label">
                <input type="checkbox" ${w.proficient === false ? '' : 'checked'} onchange="toggleWeaponProficiency(${i}, this.checked)">
                Владею этим оружием
            </label>
        </div>`;
    });

    if (weapons.length === 0) {
        html += `<div class="empty-state"><p>Оружие из вкладки «Инвентарь» появится здесь. Укажите в описании урон, например «1к6 колющий».</p></div>`;
    }

    box.innerHTML = html;
    if (typeof setupContentCardDragAndDrop === 'function') setupContentCardDragAndDrop();
}

function toggleWeaponProficiency(index, checked) {
    const key = `${activeCharacterId}-inventory`;
    const inventory = JSON.parse(storage.getItem(key)) || getDefaultInventory(activeCharacterId);
    if (!inventory.weapon || !inventory.weapon[index]) return;

    inventory.weapon[index].proficient = checked;
    storage.setItem(key, JSON.stringify(inventory));
    renderWeaponAttacks();
}

function rollUnarmedAttack() {
    const bonus = getMod('str') + getProficiencyBonus(character.level);
    const roll = rollDice(20);
    const crit = roll === 20 ? ' 🎯 КРИТ!' : roll === 1 ? ' ❌ ПРОВАЛ!' : '';
    showRollResult('Безоружный удар (попадание)', roll + bonus, `1к20(${roll})${modText(bonus)}${crit}`);
}

function rollUnarmedDamage() {
    const total = Math.max(0, 1 + getMod('str'));
    showRollResult('Безоружный удар (урон)', total, `1${modText(getMod('str'))} дробящий`);
}

function rollInventoryAttack(index) {
    const w = getInventoryWeapons()[index];
    if (!w) return;

    const info = getWeaponInfo(w);
    const roll = rollDice(20);
    const crit = roll === 20 ? ' 🎯 КРИТ!' : roll === 1 ? ' ❌ ПРОВАЛ!' : '';
    showRollResult(`${w.name} (попадание)`, roll + info.hit, `1к20(${roll})${modText(info.hit)}${crit}`);
}

function rollInventoryDamage(index) {
    const w = getInventoryWeapons()[index];
    if (!w) return;

    const info = getWeaponInfo(w);
    if (!info.dice) return;

    const rolls = rollMultipleDice(info.dice, info.sides);
    const sum = rolls.reduce((a, b) => a + b, 0);
    const total = Math.max(0, sum + info.mod);
    const typeStr = info.dmgType ? ` ${info.dmgType}` : '';
    showRollResult(`${w.name} (урон)`, total, `${info.dice}к${info.sides}(${rolls.join(', ')})${modText(info.mod)}${typeStr}`);
}

// ================= ЗАКЛИНАНИЯ ВРУЧНУЮ =================

let editingSpellId = null;

function getSpells() {
    try { return JSON.parse(storage.getItem(`${activeCharacterId}-spells`)) || []; }
    catch (e) { return []; }
}

function saveSpells(list) {
    storage.setItem(`${activeCharacterId}-spells`, JSON.stringify(list));
}

function spellLevelClass(level) {
    if (level === 0) return 'spell-cantrip';
    return level <= 3 ? `spell-level-${level}` : 'spell-level-high';
}

function spellBadgeClass(level) {
    if (level === 0) return 'badge-cantrip';
    return level <= 3 ? `badge-spell-${level}` : 'badge-high';
}

function renderCustomSpells() {
    const box = document.getElementById('custom-spells-container');
    if (!box) return;

    renderCustomSlots();

    const spells = getSpells();
    if (spells.length === 0) {
        box.innerHTML = `<div class="empty-state"><p>Заклинаний пока нет. Нажмите «+ Заклинание».</p></div>`;
        return;
    }

    let html = '';
    for (let level = 0; level <= 9; level++) {
        const group = spells
            .filter(s => s.level === level)
            .sort((a, b) => a.name.localeCompare(b.name, 'ru'));
        if (group.length === 0) continue;

        html += `<h3 class="subsection-title">${level === 0 ? 'Заговоры' : `Заклинания ${level} уровня`}</h3>`;

        group.forEach(s => {
            const meta = [s.time, s.range, s.duration].filter(Boolean).join(' • ');
            const comps = (s.components || []).map(c =>
                c === 'М' && s.material ? `М (${escHtml(s.material)})` : c).join(', ');

            html += `
            <div class="action-card ${spellLevelClass(level)} expandable">
                <div class="action-header" onclick="this.parentElement.classList.toggle('expanded')">
                    <h4>✨ ${escHtml(s.name)}</h4>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <span class="spell-level-badge ${spellBadgeClass(level)}">${level === 0 ? 'Заговор' : level + ' ур'}</span>
                        ${s.roll ? `<button class="roll-btn-inline" onclick="event.stopPropagation(); rollCustomSpell(${s.id})">🎲 ${escHtml(s.roll)}</button>` : ''}
                    </div>
                </div>
                <div class="action-details">
                    ${meta ? `<p><strong>${escHtml(meta)}</strong></p>` : ''}
                    ${comps ? `<p><strong>Компоненты:</strong> ${comps}</p>` : ''}
                    ${s.description ? `<p class="spell-description">${escHtml(s.description)}</p>` : ''}
                    <div class="spell-actions">
                        <button class="btn-cancel" onclick="openSpellForm(${s.id})">✎ Изменить</button>
                        <button class="btn-cancel spell-delete" onclick="deleteSpell(${s.id})">× Удалить</button>
                    </div>
                </div>
            </div>`;
        });
    }

    box.innerHTML = html;
}

function openSpellForm(id) {
    editingSpellId = id || null;
    const s = id ? getSpells().find(x => x.id === id) : null;
    const comps = s ? (s.components || []) : [];

    document.getElementById('spell-name-input').value = s ? s.name : '';
    document.getElementById('spell-level-input').value = s ? s.level : 1;
    document.getElementById('spell-time-input').value = s ? (s.time || '') : 'Действие';
    document.getElementById('spell-range-input').value = s ? (s.range || '') : '';
    document.getElementById('spell-duration-input').value = s ? (s.duration || '') : '';
    document.getElementById('spell-comp-v').checked = comps.includes('В');
    document.getElementById('spell-comp-s').checked = comps.includes('С');
    document.getElementById('spell-comp-m').checked = comps.includes('М');
    document.getElementById('spell-material-input').value = s ? (s.material || '') : '';
    document.getElementById('spell-roll-input').value = s ? (s.roll || '') : '';
    document.getElementById('spell-desc-input').value = s ? (s.description || '') : '';

    const form = document.getElementById('spell-form');
    form.style.display = 'block';
    document.getElementById('spell-name-input').focus();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeSpellForm() {
    editingSpellId = null;
    document.getElementById('spell-form').style.display = 'none';
}

function toggleSpellForm() {
    if (document.getElementById('spell-form').style.display === 'none') openSpellForm();
    else closeSpellForm();
}

function saveSpell() {
    const name = document.getElementById('spell-name-input').value.trim();
    if (!name) {
        alert('Введите название заклинания');
        return;
    }

    const components = [];
    if (document.getElementById('spell-comp-v').checked) components.push('В');
    if (document.getElementById('spell-comp-s').checked) components.push('С');
    if (document.getElementById('spell-comp-m').checked) components.push('М');

    const data = {
        name,
        level: parseInt(document.getElementById('spell-level-input').value) || 0,
        time: document.getElementById('spell-time-input').value.trim(),
        range: document.getElementById('spell-range-input').value.trim(),
        duration: document.getElementById('spell-duration-input').value.trim(),
        components,
        material: document.getElementById('spell-material-input').value.trim(),
        roll: document.getElementById('spell-roll-input').value.trim(),
        description: document.getElementById('spell-desc-input').value.trim()
    };

    const list = getSpells();
    if (editingSpellId) {
        const spell = list.find(s => s.id === editingSpellId);
        if (spell) Object.assign(spell, data);
    } else {
        list.push({ id: Date.now(), ...data });
    }

    saveSpells(list);
    closeSpellForm();
    renderCustomSpells();
}

function deleteSpell(id) {
    if (!confirm('Удалить заклинание?')) return;
    saveSpells(getSpells().filter(s => s.id !== id));
    renderCustomSpells();
}

// Бросок вида «8к6», «3к6+2», «2d8 - 1»
function rollCustomSpell(id) {
    const s = getSpells().find(x => x.id === id);
    if (!s || !s.roll) return;

    const m = s.roll.match(/(\d+)\s*[кkdд]\s*(\d+)(?:\s*([+\-−])\s*(\d+))?/i);
    if (!m) {
        showRollResult(s.name, '?', 'Не удалось разобрать бросок. Формат: 8к6 или 3к6+2');
        return;
    }

    const count = parseInt(m[1]);
    const sides = parseInt(m[2]);
    const bonus = m[3] ? (m[3] === '+' ? 1 : -1) * parseInt(m[4]) : 0;

    const rolls = rollMultipleDice(count, sides);
    const total = Math.max(0, rolls.reduce((a, b) => a + b, 0) + bonus);
    showRollResult(s.name, total, `${count}к${sides}(${rolls.join(', ')})${modText(bonus)}`);
}

// ================= ЯЧЕЙКИ ЗАКЛИНАНИЙ ВРУЧНУЮ =================

function getSlots() {
    try { return JSON.parse(storage.getItem(`${activeCharacterId}-custom-slots`)) || {}; }
    catch (e) { return {}; }
}

function saveSlots(slots) {
    storage.setItem(`${activeCharacterId}-custom-slots`, JSON.stringify(slots));
}

function renderCustomSlots() {
    const box = document.getElementById('custom-slots-container');
    if (!box) return;

    const slots = getSlots();
    const levels = Object.keys(slots).map(Number).sort((a, b) => a - b);

    let html = '';
    levels.forEach(level => {
        const { total, used } = slots[level];
        let boxes = '';
        for (let i = 0; i < total; i++) {
            boxes += `<label class="slot"><input type="checkbox" class="custom-slot-check" data-level="${level}" ${i < used ? 'checked' : ''} onchange="onSlotToggle(${level})"></label>`;
        }
        html += `
        <div class="custom-slot-row">
            <strong class="custom-slot-level">${level} ур</strong>
            <div class="custom-slot-boxes">${boxes}</div>
            <div class="item-controls">
                <button class="item-control-btn" onclick="changeSlotTotal(${level}, -1)">−</button>
                <button class="item-control-btn" onclick="changeSlotTotal(${level}, 1)">+</button>
            </div>
        </div>`;
    });

    if (levels.length === 0) {
        html += `<p class="field-hint">Ячейки не настроены. Отметьте использованные ячейки галочками, они вернутся после отдыха.</p>`;
    }
    html += `<button class="btn-cancel add-slot-btn" onclick="addSlotLevel()">+ Уровень ячеек</button>`;

    box.innerHTML = html;
}

function onSlotToggle(level) {
    const slots = getSlots();
    if (!slots[level]) return;
    slots[level].used = document.querySelectorAll(`.custom-slot-check[data-level="${level}"]:checked`).length;
    saveSlots(slots);
}

function changeSlotTotal(level, delta) {
    const slots = getSlots();
    const cur = slots[level] || { total: 0, used: 0 };

    cur.total = Math.max(0, Math.min(9, cur.total + delta));
    cur.used = Math.min(cur.used, cur.total);

    if (cur.total === 0) delete slots[level];
    else slots[level] = cur;

    saveSlots(slots);
    renderCustomSlots();
}

function addSlotLevel() {
    const level = parseInt(prompt('Уровень ячеек (1–9):'));
    if (isNaN(level) || level < 1 || level > 9) return;

    const count = parseInt(prompt('Сколько ячеек этого уровня?', '2'));
    if (isNaN(count) || count < 1) return;

    const slots = getSlots();
    slots[level] = { total: Math.min(9, count), used: 0 };
    saveSlots(slots);
    renderCustomSlots();
}

// Длинный отдых возвращает все ячейки, короткий — только у колдуна
function restoreCustomSlots(restType) {
    if (hasPinnedContent()) return;
    if (restType !== 'long' && character.class !== 'warlock') return;

    const slots = getSlots();
    Object.keys(slots).forEach(level => { slots[level].used = 0; });
    saveSlots(slots);
    renderCustomSlots();
}

export { addSlotLevel, changeSlotTotal, closeSpellForm, deleteSpell, escHtml, onSlotToggle, openSpellForm, renderCustomSpells, renderWeaponAttacks, restoreCustomSlots, rollCustomSpell, rollInventoryAttack, rollInventoryDamage, rollUnarmedAttack, rollUnarmedDamage, saveSpell, toggleSpellForm, toggleWeaponProficiency };
