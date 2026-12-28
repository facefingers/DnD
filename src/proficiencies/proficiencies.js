// The "proficiencies and languages" block on the Notes tab and the window that edits it.
import { activeCharacterId, character, characters, saveCharacters } from '../characters/characters.js';
import { alignments, classData, classRules } from '../data/catalog/active-catalogs.js';
import { renderInventory } from '../inventory/inventory.js';
import { updateAllCalculations } from '../sheet/sheet.js';
import { onLocaleChange, t } from '../i18n/i18n.js';
import { LANGUAGES, languagesOf } from './languages.js';
import { ARMOR, WEAPON_GROUPS, armorTraining, setTraining, weaponNames, weaponTraining } from './training.js';

const byId = id => globalThis.document?.getElementById(id);
const languageName = id => t(`proficiencies.language.${id}`);
const armorName = id => t(`proficiencies.armorType.${id}`);
const groupName = id => t(`proficiencies.weaponGroup.${id}`);
const groupOf = entry => Object.keys(WEAPON_GROUPS).find(id => WEAPON_GROUPS[id] === entry);
const names = () => weaponNames(classRules[character.class], classData[character.class]);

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
    const weapons = weaponTraining(character, rule).map(entry => groupOf(entry) ? groupName(groupOf(entry)) : names().shown(entry));
    const alignment = alignments[character.alignment];
    const rows = [
        [t('proficiencies.languages'), languagesOf(character).map(languageName).join(', ')],
        [t('proficiencies.tools'), (character.toolProficiencies || []).join(', ')],
        [t('proficiencies.armor'), armorTraining(character, rule).map(armorName).join(', ')],
        [t('proficiencies.weapons'), weapons.join(', ')],
        [t('proficiencies.alignment'), alignment ? `${alignment.name} (${alignment.short})` : ''],
    ];
    container.replaceChildren(...rows.filter(([, value]) => value).map(([label, value]) => line(label, value)));
}

function openProficiencies() {
    const known = new Set(languagesOf(character));
    const rule = classRules[character.class];
    const armor = armorTraining(character, rule);
    const weapons = weaponTraining(character, rule);
    byId('proficiencies-languages').replaceChildren(...LANGUAGES.map(id => checkbox(id, languageName(id), known.has(id))));
    byId('proficiencies-armor').replaceChildren(...ARMOR.map(id => checkbox(id, armorName(id), armor.includes(id))));
    byId('proficiencies-weapon-groups').replaceChildren(...Object.keys(WEAPON_GROUPS).map(id => checkbox(id, groupName(id), weapons.includes(WEAPON_GROUPS[id]))));
    byId('proficiencies-weapons').value = weapons.filter(entry => !groupOf(entry)).map(names().shown).join(', ');
    const select = byId('proficiencies-alignment');
    select.replaceChildren(new Option('—', ''), ...Object.entries(alignments).map(([id, one]) => new Option(one.name, id)));
    select.value = character.alignment || '';
    byId('proficiencies-tools').value = (character.toolProficiencies || []).join(', ');
    byId('proficiencies-modal').classList.add('active');
}

const typedList = id => byId(id).value.split(',').map(entry => entry.trim()).filter(Boolean);

const closeProficiencies = () => byId('proficiencies-modal').classList.remove('active');

function saveProficiencies() {
    character.languages = checkedIn('proficiencies-languages');
    character.toolProficiencies = typedList('proficiencies-tools');
    character.alignment = byId('proficiencies-alignment').value;
    setTraining(character, classRules[character.class], checkedIn('proficiencies-armor'),
        [...checkedIn('proficiencies-weapon-groups').map(id => WEAPON_GROUPS[id]), ...typedList('proficiencies-weapons').map(names().stored)]);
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
