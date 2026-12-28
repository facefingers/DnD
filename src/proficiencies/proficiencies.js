// The "proficiencies and languages" block on the Notes tab and the window that edits it.
import { activeCharacterId, character, characters, saveCharacters } from '../characters/characters.js';
import { alignments, classData, classRules } from '../data/catalog/active-catalogs.js';
import { renderInventory } from '../inventory/inventory.js';
import { updateAllCalculations } from '../sheet/sheet.js';
import { getLocale, onLocaleChange, t } from '../i18n/i18n.js';
import { proficiencyWeapon } from '../sheet/weapon-names.js';
import { loadChoices } from './choices.js';
import { LANGUAGES, languagesOf } from './languages.js';
import { ARMOR, WEAPON_GROUPS, armorTraining, setTraining, weaponNames, weaponTraining } from './training.js';

const byId = id => globalThis.document?.getElementById(id);
const languageName = id => t(`proficiencies.language.${id}`);
const armorName = id => t(`proficiencies.armorType.${id}`);
const groupName = id => t(`proficiencies.weaponGroup.${id}`);
const groupOf = entry => Object.keys(WEAPON_GROUPS).find(id => WEAPON_GROUPS[id] === entry);
const names = () => weaponNames(classRules[character.class], classData[character.class]);

// Weapons and tools to tick, from the equipment catalog; filled when first needed.
let choices = { weapons: [], tools: [] };
const choicesReady = loadChoices().then(loaded => { choices = loaded; renderProficiencies(); });
const vehicles = () => ['land', 'water'].map(id => ({ ru: t(`proficiencies.vehicle.${id}`, {}, 'ru'), en: t(`proficiencies.vehicle.${id}`, {}, 'en') }));
const toolChoices = () => [...choices.tools, ...vehicles()];
const inLocale = one => one[getLocale()] || one.ru;
const sameName = (one, text) => [one.ru, one.en].some(name => name.toLowerCase() === text.toLowerCase());
const shownWeapon = entry => {
    const picked = choices.weapons.find(one => sameName(one, entry));
    return picked ? inLocale(picked) : names().shown(entry);
};
const shownTool = entry => {
    const picked = toolChoices().find(one => sameName(one, entry));
    return picked ? inLocale(picked) : entry;
};

function checkbox(value, text, checked) {
    const label = document.createElement('label');
    label.className = 'checkbox-label';
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.value = value;
    box.checked = checked;
    label.append(box, ` ${text}`);
    return label;
}
const checkedIn = id => [...byId(id).querySelectorAll('input:checked')].map(box => box.value);

function line(label, value) {
    const row = document.createElement('p');
    const name = document.createElement('b');
    name.textContent = `${label}: `;
    row.append(name, value);
    return row;
}

function renderProficiencies() {
    const container = byId('proficiencies-container');
    if (!container || !activeCharacterId || !character) return;
    const rule = classRules[character.class];
    const weapons = weaponTraining(character, rule).map(entry => groupOf(entry) ? groupName(groupOf(entry)) : shownWeapon(entry));
    const alignment = alignments[character.alignment];
    const rows = [
        [t('proficiencies.languages'), languagesOf(character).map(languageName).join(', ')],
        [t('proficiencies.tools'), (character.toolProficiencies || []).map(shownTool).join(', ')],
        [t('proficiencies.armor'), armorTraining(character, rule).map(armorName).join(', ')],
        [t('proficiencies.weapons'), weapons.join(', ')],
        [t('proficiencies.alignment'), alignment ? `${alignment.name} (${alignment.short})` : ''],
    ];
    container.replaceChildren(...rows.filter(([, value]) => value).map(([label, value]) => line(label, value)));
}

async function openProficiencies() {
    await choicesReady;
    const known = new Set(languagesOf(character));
    const rule = classRules[character.class];
    const armor = armorTraining(character, rule);
    const weapons = weaponTraining(character, rule);
    byId('proficiencies-languages').replaceChildren(...LANGUAGES.map(id => checkbox(id, languageName(id), known.has(id))));
    byId('proficiencies-armor').replaceChildren(...ARMOR.map(id => checkbox(id, armorName(id), armor.includes(id))));
    byId('proficiencies-weapon-groups').replaceChildren(...Object.keys(WEAPON_GROUPS).map(id => checkbox(id, groupName(id), weapons.includes(WEAPON_GROUPS[id]))));
    const single = weapons.filter(entry => !groupOf(entry));
    const kinds = new Set(single.map(proficiencyWeapon));
    byId('proficiencies-weapon-list').replaceChildren(...choices.weapons.map(one => checkbox(one.ru, inLocale(one), kinds.has(proficiencyWeapon(one.ru)))));
    byId('proficiencies-weapons').value = single.filter(entry => !choices.weapons.some(one => proficiencyWeapon(one.ru) === proficiencyWeapon(entry))).map(names().shown).join(', ');
    const tools = character.toolProficiencies || [];
    byId('proficiencies-tool-list').replaceChildren(...toolChoices().map(one => checkbox(inLocale(one), inLocale(one), tools.some(tool => sameName(one, tool)))));
    byId('proficiencies-tools').value = tools.filter(tool => !toolChoices().some(one => sameName(one, tool))).join(', ');
    byId('proficiencies-modal').classList.add('active');
}

const typedList = id => byId(id).value.split(',').map(entry => entry.trim()).filter(Boolean);

const closeProficiencies = () => byId('proficiencies-modal').classList.remove('active');

function saveProficiencies() {
    character.languages = checkedIn('proficiencies-languages');
    character.toolProficiencies = [...checkedIn('proficiencies-tool-list'), ...typedList('proficiencies-tools')];
    // A ticked weapon keeps the wording the class gave it, so an untouched list still counts as the class's.
    const current = weaponTraining(character, classRules[character.class]);
    const singles = checkedIn('proficiencies-weapon-list')
        .map(name => current.find(entry => !groupOf(entry) && proficiencyWeapon(entry) === proficiencyWeapon(name)) || name);
    setTraining(character, classRules[character.class], checkedIn('proficiencies-armor'),
        [...checkedIn('proficiencies-weapon-groups').map(id => WEAPON_GROUPS[id]), ...singles, ...typedList('proficiencies-weapons').map(names().stored)]);
    const index = characters.findIndex(one => one.id === activeCharacterId);
    if (index !== -1) characters[index] = { ...character };
    saveCharacters();
    closeProficiencies();
    renderProficiencies();
    updateAllCalculations(); // attacks count the weapon training
    renderInventory();
}

const on = (id, handler) => byId(id)?.addEventListener('click', handler);
on('proficiencies-edit', openProficiencies);
on('proficiencies-save', saveProficiencies);
on('proficiencies-cancel', closeProficiencies);
on('proficiencies-close', closeProficiencies);
onLocaleChange(() => renderProficiencies());

export { renderProficiencies };
