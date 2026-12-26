import { activeCharacterId, character } from '../characters/characters.js';
import { getDefaultInventory } from '../seed/seeds.js';
import { hasPinnedContent } from '../characters/pinned-content.js';
import { getMod, getWeaponProficiencyStatus, getWeaponTypeAndProperties } from '../sheet/sheet.js';
import { weaponNameKey } from '../sheet/weapon-names.js';
import { damageType, iconHtml, spellDamageType } from '../icons/icons.js';
import { getProficiencyBonus } from '../domain/calculations.js';
import { setupContentCardDragAndDrop } from '../layout/layout.js';
import { rollMultipleDice, rollTheD20, showRollResult } from '../rolls/rolls.js';
import { storage } from '../storage/storage.js';
import { getLocale, onLocaleChange, t } from '../i18n/i18n.js';
import { localizedDetail, localizedItemName, localizedSpell, onTextIndexReady } from '../i18n/stored-text-loader.js';

// === АТАКИ ИЗ ИНВЕНТАРЯ, ЗАКЛИНАНИЯ И ЯЧЕЙКИ ВРУЧНУЮ ===
// Для всех персонажей, кроме Рикса. Подключать ПОСЛЕ script.js

// Spell components are stored on spells as the Russian letters В / С / М; the keys give their display labels.
const COMPONENT_KEYS = { 'В': 'spells.component.v', 'С': 'spells.component.s', 'М': 'spells.component.m', V: 'spells.component.v', S: 'spells.component.s', M: 'spells.component.m' };

function componentLabel(c) {
    return COMPONENT_KEYS[c] ? t(COMPONENT_KEYS[c]) : c;
}

function abilityName(ability) {
    return t(`spells.ability.${ability}`);
}

function critText(roll) {
    return roll === 20 ? t('combat.roll.crit') : roll === 1 ? t('combat.roll.fail') : '';
}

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
    const text = `${item.name} ${weaponNameKey(item.name)} ${detail}`.toLowerCase();

    const ranged = /дальн|лук|арбалет|праща|дротик/.test(text);
    const finesse = /фехтов|кинжал|рапир|короткий меч|скимитар|плеть|дротик/.test(text);

    const strMod = getMod('str');
    const dexMod = getMod('dex');

    let ability = 'str';
    if (ranged) ability = 'dex';
    else if (finesse) ability = dexMod > strMod ? 'dex' : 'str';

    const mod = getMod(ability);
    const proficient = getWeaponProficiencyStatus(item) !== false; // unknown items count as proficient
    const prof = proficient ? getProficiencyBonus(character.level) : 0;
    const m = detail.match(/(\d+)\s*[кkdд]\s*(\d+)/i);

    return {
        ability,
        mod,
        prof,
        proficient,
        hit: mod + prof,
        dice: m ? parseInt(m[1]) : 0,
        sides: m ? parseInt(m[2]) : 0,
        dmgType: m ? localizedDetail(character, detail.replace(m[0], '').replace(/(?:Урон|Damage):/i, '').replace(/^[\s,.;:—-]+/, '').trim()) : ''
    };
}

// The square that marks a proficiency (see the marker rules in style-redesign.css).
const PROF_MARK = '<span class="prof-mark" aria-hidden="true"></span>';

const equipMark = () => `<span class="equip-mark" role="img" aria-label="${t('inventory.form.equipped')}" title="${t('inventory.form.equipped')}"></span>`;

function renderWeaponAttacks() {
    const box = document.getElementById('weapon-attacks-container');
    // The Locale can change while settings load, before the Character exists; the load renders this again.
    if (!box || !character) return;

    const prof = getProficiencyBonus(character.level);
    const strMod = getMod('str');
    const unarmedHit = strMod + prof;
    const unarmedDmg = t('spells.roll.dice', { dice: 1, sides: 4 }) + modText(strMod).replace(/ /g, '');

    let html = `
        <div class="action-card weapon" data-layout-id="unarmed">
            <div class="action-header">
                <h4>${t('combat.weapon.unarmed')}${PROF_MARK}</h4>
                <div class="weapon-rolls">
                    <button class="roll-btn-inline" onclick="rollUnarmedAttack()">${t('combat.hitShort')}</button>
                    <button class="roll-btn-inline" onclick="rollUnarmedDamage()">${t('combat.dmgShort')}</button>
                </div>
            </div>
            <p class="action-desc">${t('combat.weapon.hit', { d20: t('spells.roll.dice', { dice: 1, sides: 20 }), ability: abilityName('str'), mod: strMod, prof: t('combat.weapon.profPart', { prof }), total: signed(unarmedHit) })}</p>
            <p class="action-desc">${t('combat.weapon.unarmedDamage', { ability: abilityName('str'), mod: strMod, result: unarmedDmg })}</p>
        </div>`;

    const weapons = getInventoryWeapons()
        .map((w, i) => ({ w, i }))
        .sort((a, b) => (b.w.equipped ? 1 : 0) - (a.w.equipped ? 1 : 0));

    weapons.forEach(({ w, i }) => {
        const info = getWeaponInfo(w);
        const abilityLabel = abilityName(info.ability);
        const hasDamage = info.dice > 0;
        const profPart = info.prof ? t('combat.weapon.profPart', { prof: info.prof }) : '';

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
        }

        html += `
        <div class="action-card weapon" data-layout-id="weapon-${i}">
            <div class="action-header">
                <h4>${escHtml(localizedItemName(character, w))}${info.proficient ? PROF_MARK : ''}${w.equipped ? equipMark() : ''}</h4>
                <div class="weapon-rolls">
                    <button class="roll-btn-inline" onclick="rollInventoryAttack(${i})">${t('combat.hitShort')}</button>
                    ${hasDamage ? `<button class="roll-btn-inline" onclick="rollInventoryDamage(${i})">${t('combat.dmgShort')}</button>` : ''}
                </div>
            </div>
            ${weaponDetailsText ? `<p class="combat-weapon-detail">${iconHtml(damageType(`${w.detail || ''} ${typeInfo.damageType}`))}${escHtml(weaponDetailsText)}</p>` : ''}
            <p class="action-desc">${t('combat.weapon.hit', { d20: t('spells.roll.dice', { dice: 1, sides: 20 }), ability: abilityLabel, mod: info.mod, prof: profPart, total: signed(info.hit) })}</p>
            ${hasDamage
                ? `<p class="action-desc">${t('combat.weapon.damage', { dice: t('spells.roll.dice', { dice: info.dice, sides: info.sides }), ability: abilityLabel, mod: info.mod, result: t('spells.roll.dice', { dice: info.dice, sides: info.sides }) + modText(info.mod).replace(/ /g, ''), type: iconHtml(damageType(info.dmgType)) + escHtml(info.dmgType) })}</p>`
                : `<p class="action-desc">${t('combat.weapon.damageUnknown')}</p>`}
            <label class="checkbox-label">
                <input type="checkbox" ${info.proficient ? 'checked' : ''} onchange="toggleWeaponProficiency(${i}, this.checked)">
                ${t('combat.weapon.proficient')}
            </label>
        </div>`;
    });

    if (weapons.length === 0) {
        html += `<div class="empty-state"><p>${t('combat.weapon.empty')}</p></div>`;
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
    const { roll, text } = rollTheD20();
    showRollResult(t('combat.weapon.unarmedAttackTitle'), roll + bonus, `${text}${modText(bonus)}${critText(roll)}`);
}

function rollUnarmedDamage() {
    const rolls = rollMultipleDice(1, 4);
    const total = Math.max(0, rolls[0] + getMod('str'));
    showRollResult(t('combat.weapon.unarmedDamageTitle'), total, t('combat.weapon.unarmedDamageDetail', { rolls: rolls.join(', '), mod: modText(getMod('str')) }));
}

function rollInventoryAttack(index) {
    const w = getInventoryWeapons()[index];
    if (!w) return;

    const info = getWeaponInfo(w);
    const { roll, text } = rollTheD20();
    showRollResult(t('combat.weapon.attackTitle', { name: localizedItemName(character, w) }), roll + info.hit, `${text}${modText(info.hit)}${critText(roll)}`);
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
    showRollResult(t('combat.weapon.damageTitle', { name: localizedItemName(character, w) }), total, `${t('spells.roll.dice', { dice: info.dice, sides: info.sides })}(${rolls.join(', ')})${modText(info.mod)}${typeStr}`);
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

    // Spells saved in another language are shown in the current one (the saved data is not changed).
    const spells = getSpells().map(spell => ({ ...localizedSpell(character, spell), id: spell.id }));
    if (spells.length === 0) {
        box.innerHTML = `<div class="empty-state"><p>${t('spells.custom.empty')}</p></div>`;
        return;
    }

    let html = '';
    for (let level = 0; level <= 9; level++) {
        const group = spells
            .filter(s => s.level === level)
            .sort((a, b) => a.name.localeCompare(b.name, getLocale()));
        if (group.length === 0) continue;

        html += `<h3 class="subsection-title">${level === 0 ? t('spells.custom.cantrips') : t('spells.custom.levelHeading', { level })}</h3>`;

        group.forEach(s => {
            const meta = [s.time, s.range, s.duration].filter(Boolean).join(' • ');
            const comps = (s.components || []).map(c =>
                (c === 'М' || c === 'M') && s.material ? `${componentLabel(c)} (${escHtml(s.material)})` : componentLabel(c)).join(', ');

            html += `
            <div class="action-card ${spellLevelClass(level)} expandable">
                <div class="action-header" onclick="this.parentElement.classList.toggle('expanded')">
                    <h4>${iconHtml(s.roll ? spellDamageType(s.description) : null)}${escHtml(s.name)}</h4>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <span class="spell-level-badge ${spellBadgeClass(level)}">${level === 0 ? t('spells.custom.cantripBadge') : t('spells.custom.levelBadge', { level })}</span>
                        ${s.roll ? `<button class="roll-btn-inline" onclick="event.stopPropagation(); rollCustomSpell(${s.id})">${escHtml(s.roll)}</button>` : ''}
                    </div>
                </div>
                <div class="action-details">
                    ${meta ? `<p><strong>${escHtml(meta)}</strong></p>` : ''}
                    ${comps ? `<p><strong>${t('spells.custom.components')}</strong> ${comps}</p>` : ''}
                    ${s.description ? `<p class="spell-description">${escHtml(s.description)}</p>` : ''}
                    <div class="spell-actions">
                        <button class="btn-cancel" onclick="openSpellForm(${s.id})">${t('spells.custom.edit')}</button>
                        <button class="btn-cancel spell-delete" onclick="deleteSpell(${s.id})">${t('spells.custom.delete')}</button>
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
    document.getElementById('spell-time-input').value = s ? (s.time || '') : t('spells.custom.defaultTime');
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
        alert(t('spells.custom.nameRequired'));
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
    if (!confirm(t('spells.custom.confirmDelete'))) return;
    saveSpells(getSpells().filter(s => s.id !== id));
    renderCustomSpells();
}

// Бросок вида «8к6», «3к6+2», «2d8 - 1»
function rollCustomSpell(id) {
    const s = getSpells().find(x => x.id === id);
    if (!s || !s.roll) return;

    const m = s.roll.match(/(\d+)\s*[кkdд]\s*(\d+)(?:\s*([+\-−])\s*(\d+))?/i);
    if (!m) {
        showRollResult(s.name, '?', t('spells.custom.rollParseError'));
        return;
    }

    const count = parseInt(m[1]);
    const sides = parseInt(m[2]);
    const bonus = m[3] ? (m[3] === '+' ? 1 : -1) * parseInt(m[4]) : 0;

    const rolls = rollMultipleDice(count, sides);
    const total = Math.max(0, rolls.reduce((a, b) => a + b, 0) + bonus);
    showRollResult(s.name, total, `${t('spells.roll.dice', { dice: count, sides: sides })}(${rolls.join(', ')})${modText(bonus)}`);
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
            <strong class="custom-slot-level">${t('spells.custom.levelBadge', { level })}</strong>
            <div class="custom-slot-boxes">${boxes}</div>
            <div class="item-controls">
                <button class="item-control-btn" onclick="changeSlotTotal(${level}, -1)">−</button>
                <button class="item-control-btn" onclick="changeSlotTotal(${level}, 1)">+</button>
            </div>
        </div>`;
    });

    if (levels.length === 0) {
        html += `<p class="field-hint">${t('spells.custom.slotsEmpty')}</p>`;
    }
    html += `<button class="btn-cancel add-slot-btn" onclick="addSlotLevel()">${t('spells.custom.addSlotLevel')}</button>`;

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
    const level = parseInt(prompt(t('spells.custom.slotLevelPrompt')));
    if (isNaN(level) || level < 1 || level > 9) return;

    const count = parseInt(prompt(t('spells.custom.slotCountPrompt'), '2'));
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

// The weapon attacks are built in JS, so redraw them when the Locale changes (the spell list is redrawn by spells.js).
onLocaleChange(() => { if (character) renderWeaponAttacks(); });
// A saved spell is shown as it is until the catalog texts are loaded (the spell index loads when the spells are first drawn),
// so the spell list is drawn again when they are ready, or a sheet opened in English would keep its Russian spells (#109).
onTextIndexReady(() => { if (character) { renderWeaponAttacks(); renderCustomSpells(); } });

export { addSlotLevel, changeSlotTotal, closeSpellForm, deleteSpell, escHtml, getInventoryWeapons, getWeaponInfo, onSlotToggle, openSpellForm, renderCustomSpells, renderWeaponAttacks, restoreCustomSlots, rollCustomSpell, rollInventoryAttack, rollInventoryDamage, rollUnarmedAttack, rollUnarmedDamage, saveSpell, toggleSpellForm, toggleWeaponProficiency };
