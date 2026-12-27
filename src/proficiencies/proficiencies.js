// The "proficiencies and languages" block on the Notes tab and the window that edits it.
import { activeCharacterId, character, characters, saveCharacters } from '../characters/characters.js';
import { alignments, classData } from '../data/catalog/active-catalogs.js';
import { onLocaleChange, t } from '../i18n/i18n.js';
import { LANGUAGES, languagesOf } from './languages.js';

const byId = id => globalThis.document?.getElementById(id);
const languageName = id => t(`proficiencies.language.${id}`);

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
    const info = classData[character.class];
    const alignment = alignments[character.alignment];
    const rows = [
        [t('proficiencies.languages'), languagesOf(character).map(languageName).join(', ')],
        [t('proficiencies.tools'), (character.toolProficiencies || []).join(', ')],
        [t('proficiencies.armor'), (info?.armorProficiency || []).join(', ')],
        [t('proficiencies.weapons'), (info?.weaponProficiency || []).join(', ')],
        [t('proficiencies.alignment'), alignment ? `${alignment.name} (${alignment.short})` : ''],
    ];
    container.replaceChildren(...rows.filter(([, value]) => value).map(([label, value]) => line(label, value)));
}

function openProficiencies() {
    const known = new Set(languagesOf(character));
    byId('proficiencies-languages').replaceChildren(...LANGUAGES.map(id => {
        const label = document.createElement('label');
        label.className = 'checkbox-label';
        const box = document.createElement('input');
        box.type = 'checkbox';
        box.value = id;
        box.checked = known.has(id);
        label.append(box, ` ${languageName(id)}`);
        return label;
    }));
    byId('proficiencies-tools').value = (character.toolProficiencies || []).join(', ');
    byId('proficiencies-modal').classList.add('active');
}

const closeProficiencies = () => byId('proficiencies-modal').classList.remove('active');

function saveProficiencies() {
    character.languages = [...byId('proficiencies-languages').querySelectorAll('input:checked')].map(box => box.value);
    character.toolProficiencies = byId('proficiencies-tools').value.split(',').map(tool => tool.trim()).filter(Boolean);
    const index = characters.findIndex(one => one.id === activeCharacterId);
    if (index !== -1) characters[index] = { ...character };
    saveCharacters();
    closeProficiencies();
    renderProficiencies();
}

const on = (id, handler) => byId(id)?.addEventListener('click', handler);
on('proficiencies-edit', openProficiencies);
on('proficiencies-save', saveProficiencies);
on('proficiencies-cancel', closeProficiencies);
on('proficiencies-close', closeProficiencies);
onLocaleChange(() => renderProficiencies());

export { renderProficiencies };
