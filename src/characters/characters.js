import { applyNotesModuleOrder, applyTabOrder, setupContentCardDragAndDrop } from '../layout/layout.js';
import { syncMobileHUD, updateAllCalculations } from '../sheet/sheet.js';
import { renderInventory } from '../inventory/inventory.js';
import { renderLearnedAbilities } from '../learned-abilities/learned-abilities.js';
import { renderMoney } from '../money/money.js';
import { renderEvents } from '../journal/events.js';
import { RULES_2024_RU } from '../character-creator/character-creator.js';


// Система персонажей
let characters = [];

let activeCharacterId = null;


// Дефолтный персонаж - Рикс (Крик Солнца)
const defaultCharacter = {
    id: 'rix-tabaxi',
    name: 'Рикс (Крик Солнца)',
    race: 'tabaxi',
    class: 'rogue',
    level: 3,
    str: 10,
    dex: 16,
    con: 10,
    int: 12,
    wis: 13,
    cha: 15,
    hpMax: 13,
    ac: 14,
    money: {
        platinum: 0,
        gold: 0,
        silver: 0,
        copper: 0
    }
};


// Получить активного персонажа
function getActiveCharacter() {
    return characters.find(c => c.id === activeCharacterId) || defaultCharacter;
}


let character = defaultCharacter;


function generateCharacterId() {
    let id;
    do {
        const token = window.crypto?.randomUUID
            ? window.crypto.randomUUID()
            : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
        id = `char-${token}`;
    } while (characters.some(existing => existing.id === id) || localStorage.getItem(`${id}-learned-abilities`) !== null);
    return id;
}


// Управление персонажами
function loadCharacters() {
    const saved = localStorage.getItem('characters');
    if (saved) {
        characters = JSON.parse(saved);
    } else {
        characters = [defaultCharacter];
    }

    activeCharacterId = localStorage.getItem('activeCharacterId') || characters[0].id;
    character = getActiveCharacter();
}


function saveCharacters() {
    localStorage.setItem('characters', JSON.stringify(characters));
    localStorage.setItem('activeCharacterId', activeCharacterId);
}


function switchCharacter(charId) {
    activeCharacterId = charId;
    character = getActiveCharacter();
    saveCharacters();
    applyTabOrder();
    applyNotesModuleOrder();

    // Обновляем все
    document.getElementById('character-name-display').textContent = character.name;
    const editionTag = document.getElementById('character-edition-display');
    if (editionTag) editionTag.textContent = `5e · ${character.edition || '2014'}`;
    updateAllCalculations();
    renderInventory();
    renderLearnedAbilities();
    setupContentCardDragAndDrop();
    renderMoney();
    renderEvents();

    // Загружаем хиты персонажа
    const savedHP = localStorage.getItem(`${charId}-hp`);
    const currentHP = savedHP ? parseInt(savedHP) : character.hpMax;
    document.getElementById('hp-current-display').textContent = currentHP;
    syncMobileHUD();

    closeCharacterList();
}


function deleteCharacter(charId) {
    if (characters.length === 1) {
        alert('Нельзя удалить единственного персонажа');
        return;
    }

    if (!confirm('Удалить персонажа?')) return;

    characters = characters.filter(c => c.id !== charId);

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
                <p>${getRaceName(char.race, char.edition)} ${getClassName(char.class)} ${char.level} ур. · 5e ${char.edition || '2014'}</p>
            </div>
            <button class="character-export" title="Экспорт в JSON" aria-label="Экспорт в JSON" onclick="event.stopPropagation(); exportCharacter('${char.id}')">⭳</button>
            <button class="character-delete" onclick="event.stopPropagation(); deleteCharacter('${char.id}')">×</button>
        `;

        div.onclick = () => switchCharacter(char.id);
        container.appendChild(div);
    });
}


function getRaceName(race, edition = '2014') {
    if (edition === '2024' && RULES_2024_RU[race]) return RULES_2024_RU[race];
    const races = {
        tabaxi: 'Табакси',
        human: 'Человек',
        elf: 'Эльф',
        dwarf: 'Дварф',
        halfling: 'Полурослик',
        dragonborn: 'Драконорождённый',
        tiefling: 'Тифлинг'
    };
    return races[race] || race;
}


function getClassName(cls) {
    const classes = {
        rogue: 'Разбойник',
        fighter: 'Воин',
        wizard: 'Волшебник',
        cleric: 'Жрец',
        ranger: 'Следопыт',
        paladin: 'Паладин',
        bard: 'Бард'
    };
    return classes[cls] || cls;
}

export { activeCharacterId, character, characters, closeCharacterList, deleteCharacter, generateCharacterId, getActiveCharacter, loadCharacters, openCharacterList, saveCharacters, switchCharacter };
