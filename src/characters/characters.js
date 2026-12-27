import { getConvertedSeeds } from '../seed/seeds.js';
import { applyNotesModuleOrder, applyTabOrder, setupContentCardDragAndDrop } from '../layout/layout.js';
import { syncMobileHUD, updateAllCalculations } from '../sheet/sheet.js';
import { renderInventory } from '../inventory/inventory.js';
import { renderLearnedAbilities } from '../learned-abilities/learned-abilities.js';
import { renderMoney } from '../money/money.js';
import { renderEvents } from '../journal/events.js';
import { renderNotes } from '../notes/notes.js';
import { splitCreatorNotes } from '../proficiencies/creator-notes.js';
import { renderPlayTips } from '../playtips/playtips.js';
import { renderProficiencies } from '../proficiencies/proficiencies.js';
import { renderFeats } from '../feats/sheet-feats.js';
import { RULES_2024_RU } from '../character-creator/character-creator.js';
import { RULES_2024, catalogLocales, races as catalogRaces } from '../data/catalog/active-catalogs.js';
import { storage } from '../storage/storage.js';
import { onLocaleChange, t, headingName } from '../i18n/i18n.js';


// Система персонажей
let characters = [];

// What the sheet shows behind the welcome screen while there is no Character at all. Never stored.
const NO_CHARACTER = {
    id: 'none', name: '', race: 'human', class: 'fighter', level: 1,
    str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10, hpMax: 0, ac: 10,
    skillProficiencies: [], expertiseSkills: [], money: { platinum: 0, gold: 0, silver: 0, copper: 0 }
};

let activeCharacterId = null;


// Получить активного персонажа
function getActiveCharacter() {
    return characters.find(c => c.id === activeCharacterId) || characters[0] || null;
}


let character = null;


function generateCharacterId() {
    let id;
    do {
        const token = window.crypto?.randomUUID
            ? window.crypto.randomUUID()
            : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
        id = `char-${token}`;
    } while (characters.some(existing => existing.id === id) || storage.getItem(`${id}-learned-abilities`) !== null);
    return id;
}


// Управление персонажами
function loadCharacters() {
    const saved = storage.loadCharacters();
    // A new player starts with nothing: the welcome screen asks them to make or import a Character.
    characters = saved || [];

    offerConvertedSeeds();
    moveCreatorNotesOut();

    activeCharacterId = storage.loadActiveCharacterId();
    character = getActiveCharacter() || { ...NO_CHARACTER };
    activeCharacterId = character.id;
    showWelcome(!characters.length);
}

function showWelcome(visible) {
    document.getElementById('welcome-modal')?.classList.toggle('active', visible);
}


// Adds each converted seed once per storage (also for browsers that already hold the original Rix).
// The ids already offered are remembered, so a copy the owner deleted does not come back.
// Only browsers that hold the original Rix get it: nobody else starts with a Character.
function offerConvertedSeeds() {
    if (!characters.some(c => c.id === 'rix-tabaxi')) return;
    let offered;
    try { offered = JSON.parse(storage.getItem('offeredSeeds')) || []; } catch (e) { offered = []; }
    const fresh = getConvertedSeeds().filter(seed => !offered.includes(seed.character.id));
    if (!fresh.length) return;
    fresh.forEach(seed => {
        if (characters.some(c => c.id === seed.character.id)) return;
        characters.push(JSON.parse(JSON.stringify(seed.character)));
    });
    storage.saveCharacters(characters);
    fresh.forEach(seed => Object.entries(seed.data()).forEach(([suffix, value]) => {
        if (storage.getItem(`${seed.character.id}-${suffix}`) === null) storage.setItem(`${seed.character.id}-${suffix}`, value);
    }));
    storage.setItem('offeredSeeds', JSON.stringify([...offered, ...fresh.map(seed => seed.character.id)]));
}


// Once per Character: the creator's copies of race, class and background facts leave the notes.
// What is removed stays under "<id>-notes-removed".
function moveCreatorNotesOut() {
    let changed = false;
    for (const one of characters) {
        if (one.notesCleaned) continue;
        let notes = [];
        try { notes = JSON.parse(storage.getItem(`${one.id}-notes`)) || []; } catch (e) { /* unreadable notes stay as they are */ }
        const { kept, removed, tools } = splitCreatorNotes(Array.isArray(notes) ? notes : []);
        if (removed.length) {
            storage.setItem(`${one.id}-notes-removed`, JSON.stringify(removed));
            storage.setItem(`${one.id}-notes`, JSON.stringify(kept));
            if (tools.length && !one.toolProficiencies) one.toolProficiencies = tools;
        }
        one.notesCleaned = true;
        changed = true;
    }
    if (changed) storage.saveCharacters(characters);
}


function saveCharacters() {
    storage.saveCharacters(characters, activeCharacterId);
}


function switchCharacter(charId) {
    activeCharacterId = charId;
    character = getActiveCharacter();
    saveCharacters();
    applyTabOrder();
    applyNotesModuleOrder();

    // Обновляем все
    document.getElementById('character-name-display').textContent = headingName(character.name);
    const editionTag = document.getElementById('character-edition-display');
    if (editionTag) editionTag.textContent = `5e · ${character.edition || '2014'}`;
    updateAllCalculations();
    renderInventory();
    renderLearnedAbilities();
    setupContentCardDragAndDrop();
    renderMoney();
    renderEvents();
    renderNotes();
    renderPlayTips();
    renderProficiencies();
    renderFeats();

    // Загружаем хиты персонажа
    const savedHP = storage.getItem(`${charId}-hp`);
    const currentHP = savedHP ? parseInt(savedHP) : character.hpMax;
    document.getElementById('hp-current-display').textContent = currentHP;
    syncMobileHUD();

    showWelcome(false);
    closeCharacterList();
}


function deleteCharacter(charId) {
    if (!confirm(t('characters.list.confirmDelete'))) return;

    characters = characters.filter(c => c.id !== charId);
    storage.deleteCharacter(charId);

    // The last one gone: start over, with the welcome screen.
    if (!characters.length) {
        location.reload();
        return;
    }

    if (activeCharacterId === charId) {
        switchCharacter(characters[0].id);
    }

    saveCharacters();
    renderCharacterList();
}


// Модальное окно списка персонажей
function openCharacterList() {
    renderCharacterList();
    document.getElementById('character-list-modal').classList.add('active');
}


function closeCharacterList() {
    document.getElementById('character-list-modal').classList.remove('active');
}


function renderCharacterList() {
    const container = document.getElementById('characters-list');
    container.innerHTML = '';

    characters.forEach(char => {
        const div = document.createElement('div');
        div.className = 'character-card';
        if (char.id === activeCharacterId) div.classList.add('active');

        div.innerHTML = `
            <div class="character-info">
                <h4>${char.name}</h4>
                <p>${getRaceName(char.race, char.edition)} ${getClassName(char.class)} ${t('characters.list.levelEdition', { level: char.level, edition: char.edition || '2014' })}</p>
            </div>
            <button class="character-export character-pdf" title="${t('print.button')}" aria-label="${t('print.button')}" onclick="event.stopPropagation(); printCharacter('${char.id}')">PDF</button>
            <button class="character-export character-pdf" title="${t('settings.lssExport')}" aria-label="${t('settings.lssExport')}" onclick="event.stopPropagation(); downloadCharacterLss('${char.id}')">LSS</button>
            <button class="character-export" title="${t('characters.list.exportJson')}" aria-label="${t('characters.list.exportJson')}" onclick="event.stopPropagation(); exportCharacter('${char.id}')">⭳</button>
            <button class="character-delete" onclick="event.stopPropagation(); deleteCharacter('${char.id}')">×</button>
        `;

        div.onclick = () => switchCharacter(char.id);
        container.appendChild(div);
    });
}


function getRaceName(race, edition = '2014') {
    if (edition === '2024' && catalogLocales['2024'] === 'ru' && RULES_2024_RU[race]) return RULES_2024_RU[race];
    const species2024 = edition === '2024' && catalogLocales['2024'] !== 'ru' ? RULES_2024.species.find(entry => entry.index === race) : null;
    if (species2024) return species2024.name;
    if (edition !== '2024' && catalogLocales['2014'] !== 'ru' && catalogRaces[race]) return catalogRaces[race].name;
    const races = {
        tabaxi: 'Табакси',
        human: 'Человек',
        elf: 'Эльф',
        dwarf: 'Дварф',
        halfling: 'Полурослик',
        dragonborn: 'Драконорождённый',
        tiefling: 'Тифлинг',
        gnome: 'Гном',
        'half-elf': 'Полуэльф',
        'half-orc': 'Полуорк',
        goliath: 'Голиаф',
        orc: 'Орк'
    };
    return races[race] || race;
}


function getClassName(cls) {
    const key = `characters.class.${cls}`;
    const name = t(key);
    return name === key ? cls : name;
}

export { activeCharacterId, character, characters, closeCharacterList, deleteCharacter, generateCharacterId, getActiveCharacter, getRaceName, loadCharacters, openCharacterList, saveCharacters, switchCharacter };

// The species names in the list come from the catalog, so redraw it when the catalogs change.
document.addEventListener('catalogs-changed', () => {
    if (document.getElementById('characters-list')) renderCharacterList();
});

// The labels in the list are built in JS, so redraw it when the Locale changes too.
onLocaleChange(() => {
    if (document.getElementById('characters-list')) renderCharacterList();
});
