// Настройки приложения
let appSettings = {
    onlineMode: false,
    darkTheme: true,
    language: 'ru',
    tabReorderEnabled: false,
    hiddenTabs: []
};


// Система персонажей
let characters = [];
let activeCharacterId = null;

// Конвертация предметов в способности
let convertingItem = null;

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

// === ФУНКЦИИ ОТДЫХА (объявлены в начале для доступности) ===
window.shortRest = function() {
    const character = getActiveCharacter();

    if (!character) {
        alert('Ошибка: персонаж не найден. Создайте или выберите персонажа.');
        return;
    }

    document.querySelectorAll('.spell-slot-check').forEach((slot, index) => {
        slot.checked = false;
        localStorage.setItem(`${activeCharacterId}-spell-slot-${index}`, 'unchecked');
    });

    // Восстанавливаем способности
    if (typeof restoreAbilities === 'function') {
        restoreAbilities('short');
    }
    if (typeof restoreCustomSlots === 'function') restoreCustomSlots('short');

    if (typeof showRollResult === 'function') {
        showRollResult('Короткий отдых', '✓', 'Слоты заклинаний и способности восстановлены');
    }
};

window.longRest = function() {
    const character = getActiveCharacter();

    if (!character) {
        alert('Ошибка: персонаж не найден. Создайте или выберите персонажа.');
        return;
    }

    // Восстанавливаем хиты
    localStorage.setItem(`${activeCharacterId}-hp`, character.hpMax);
    const hpDisplay = document.getElementById('hp-current-display');
    if (hpDisplay) {
        hpDisplay.textContent = character.hpMax;
    }
    syncMobileHUD();

    // Восстанавливаем слоты
    document.querySelectorAll('.spell-slot-check').forEach((slot, index) => {
        slot.checked = false;
        localStorage.setItem(`${activeCharacterId}-spell-slot-${index}`, 'unchecked');
    });

    // Восстанавливаем кости хитов
    localStorage.setItem(`${activeCharacterId}-hit-dice`, character.level);

    // Восстанавливаем способности
    if (typeof restoreAbilities === 'function') {
        restoreAbilities('long');
    }
    if (typeof restoreCustomSlots === 'function') restoreCustomSlots('long');

    if (typeof showRollResult === 'function') {
        showRollResult('Длинный отдых', '✓', 'Хиты, слоты и способности полностью восстановлены');
    }

    // Показываем модальное окно обучения
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    let hasLearnable = false;
    Object.keys(inventory).forEach(type => {
        inventory[type].forEach(item => {
            if (item.learnable && item.progress < item.target) {
                hasLearnable = true;
            }
        });
    });

    if (hasLearnable && typeof openTrainingModal === 'function') {
        setTimeout(() => {
            openTrainingModal();
        }, 500);
    }

    // Уменьшаем истощение
    const exhaustion = parseInt(localStorage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    if (exhaustion > 0) {
        const newExhaustion = exhaustion - 1;
        localStorage.setItem(`${activeCharacterId}-exhaustion`, newExhaustion);
        if (typeof updateExhaustionDisplay === 'function') {
            updateExhaustionDisplay();
        }
        if (typeof showRollResult === 'function') {
            setTimeout(() => {
                showRollResult('Истощение', '-1', `Уровень истощения: ${exhaustion} → ${newExhaustion}`);
            }, 1500);
        }
    }

    // Уменьшаем дни до событий
    if (typeof getEvents === 'function') {
        const events = getEvents();
        let updatedEvents = false;
        events.forEach(event => {
            if (event.daysLeft > 0) {
                event.daysLeft -= 1;
                updatedEvents = true;
            }
        });

        if (updatedEvents) {
            localStorage.setItem(`${activeCharacterId}-events`, JSON.stringify(events));
            if (typeof renderEvents === 'function') {
                renderEvents();
            }

            const todayEvents = events.filter(e => e.daysLeft === 0);
            if (todayEvents.length > 0) {
                setTimeout(() => {
                    todayEvents.forEach(event => {
                        if (typeof showRollResult === 'function') {
                            showRollResult('⏰ Событие сегодня!', event.name, event.location || '');
                        }
                    });
                }, 2000);
            }
        }
    }
};

// Начальный инвентарь с категориями
const defaultInventory = {
    weapon: [
        { name: 'Кинжал', detail: '1к4 колющий', count: 1, equipped: true },
        { name: 'Короткий меч', detail: '1к6 колющий', count: 1, equipped: true },
        { name: 'Кошачьи когти', detail: '1к4 рубящий', count: 1, equipped: true },
        {
            name: 'Веревка с металлическим наболдашником',
            detail: '1к8 дробящий',
            count: 1,
            equipped: false,
            learnable: true,
            target: 100,
            dice: '1d4',
            ability: 'str',
            progress: 0
        }
    ],
    armor: [
        { name: 'Кожаная броня', detail: '10 фунтов, КБ 11 + Ловкость', count: 1, equipped: true }
    ],
    tool: [
        { name: 'Воровские инструменты', detail: '1 фунт', count: 1, equipped: false },
        { name: 'Набор игральных костей', detail: '0.5 фунта', count: 1, equipped: false }
    ],
    consumable: [
        { name: 'Рацион', detail: '', count: 6, equipped: false },
        { name: 'Факел', detail: '', count: 10, equipped: false },
        { name: 'Ягодки Боблина', detail: '+1 хп', count: 1, equipped: false }
    ],
    ingredient: [
        { name: 'Луковые шелушки', detail: '', count: 1, equipped: false },
        { name: 'Брикетик жира', detail: '', count: 1, equipped: false },
        { name: 'Клочки овечьей шерсти', detail: '', count: 1, equipped: false },
        { name: 'Порошки разных цветов', detail: '', count: 10, equipped: false },
        { name: 'Лепестки роз', detail: '', count: 10, equipped: false },
        { name: 'Сверчок', detail: '', count: 10, equipped: false }
    ],
    misc: [
        { name: 'Золотой перстень за 11 монет', detail: '', count: 1, equipped: false },
        { name: 'Неплохая шляпа в честь Иврана', detail: '', count: 1, equipped: false },
        { name: 'Пеньковая веревка', detail: '30/60/20 фт', count: 3, equipped: false },
        { name: 'Карта морских путей контрабандистов', detail: '', count: 1, equipped: false },
        { name: 'Бумажная птичка', detail: '', count: 1, equipped: false },
        { name: 'Мел', detail: '', count: 1, equipped: false }
    ]
};

const INVENTORY_CATEGORIES = {
    weapon: 'Оружие',
    armor: 'Броня',
    tool: 'Инструменты',
    consumable: 'Расходники',
    ingredient: 'Ингредиенты',
    misc: 'Разное'
};

function getCharacterInventory(characterId = activeCharacterId) {
    const saved = localStorage.getItem(`${characterId}-inventory`);
    const inventory = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultInventory));
    Object.keys(INVENTORY_CATEGORIES).forEach(type => {
        if (!Array.isArray(inventory[type])) inventory[type] = [];
    });
    return inventory;
}

function getInventoryCategoryOrder() {
    const defaults = Object.keys(INVENTORY_CATEGORIES);
    const saved = localStorage.getItem(`${activeCharacterId}-inventory-category-order`);
    if (!saved) return defaults;
    try {
        const order = JSON.parse(saved);
        return [...new Set([...(Array.isArray(order) ? order : []).filter(type => defaults.includes(type)), ...defaults])];
    } catch (error) {
        return defaults;
    }
}

function saveInventoryCategoryOrder(order) {
    localStorage.setItem(`${activeCharacterId}-inventory-category-order`, JSON.stringify(order));
}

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

const DEFAULT_TAB_ORDER = ['stats', 'combat', 'spells', 'inventory', 'notes', 'journal'];
const DEFAULT_NOTES_MODULE_ORDER = ['racial', 'class', 'learned', 'personality', 'info'];
const TAB_DRAG_TYPE = 'application/x-dnd-sheet-tab';
const NOTES_MODULE_DRAG_TYPE = 'application/x-dnd-notes-module';
const SORTABLE_CARD_DRAG_TYPE = 'application/x-dnd-sortable-card';

function readCharacterLayoutOrder(key, defaults) {
    try {
        const saved = JSON.parse(localStorage.getItem(`${activeCharacterId}-${key}`) || 'null');
        return [...new Set([...(Array.isArray(saved) ? saved : []).filter(value => defaults.includes(value)), ...defaults])];
    } catch (error) {
        return [...defaults];
    }
}

function applyTabOrder() {
    const nav = document.querySelector('.tabs');
    if (!nav) return;
    const tabsById = new Map([...nav.querySelectorAll('.tab')].map(tab => [tab.dataset.tab, tab]));
    readCharacterLayoutOrder('tab-order', DEFAULT_TAB_ORDER).forEach(id => {
        const tab = tabsById.get(id);
        if (tab) nav.appendChild(tab);
    });
}

function saveTabOrder() {
    const nav = document.querySelector('.tabs');
    if (!nav) return;
    const order = [...nav.querySelectorAll('.tab')].map(tab => tab.dataset.tab);
    localStorage.setItem(`${activeCharacterId}-tab-order`, JSON.stringify(order));
}

function setActiveTab(targetTab) {
    const tab = document.querySelector(`.tabs .tab[data-tab="${targetTab}"]`);
    if (!tab || tab.hidden) return;
    document.body.dataset.activeTab = targetTab;
    document.querySelectorAll('.tabs .tab').forEach(item => item.classList.toggle('active', item === tab));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.toggle('active', content.id === targetTab));
    localStorage.setItem('activeTab', targetTab);
}

function applyTabPreferences() {
    const tabs = [...document.querySelectorAll('.tabs .tab')];
    const validIds = tabs.map(tab => tab.dataset.tab);
    appSettings.hiddenTabs = [...new Set((Array.isArray(appSettings.hiddenTabs) ? appSettings.hiddenTabs : [])
        .filter(id => validIds.includes(id)))];
    let visibleTabs = tabs.filter(tab => !appSettings.hiddenTabs.includes(tab.dataset.tab));
    if (!visibleTabs.length && tabs.length) {
        appSettings.hiddenTabs = appSettings.hiddenTabs.filter(id => id !== 'stats');
        visibleTabs = tabs.filter(tab => !appSettings.hiddenTabs.includes(tab.dataset.tab));
    }

    tabs.forEach(tab => {
        const hidden = appSettings.hiddenTabs.includes(tab.dataset.tab);
        tab.hidden = hidden;
        tab.draggable = Boolean(appSettings.tabReorderEnabled && !hidden);
        tab.title = appSettings.tabReorderEnabled ? 'Перетащите, чтобы изменить порядок вкладок' : '';
        tab.querySelector('.tab-drag-handle')?.remove();
        const visibilityToggle = document.querySelector(`[data-setting-tab="${tab.dataset.tab}"]`);
        if (visibilityToggle) visibilityToggle.checked = !hidden;
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.hidden = appSettings.hiddenTabs.includes(content.id);
    });

    const reorderToggle = document.getElementById('setting-tab-reorder');
    if (reorderToggle) reorderToggle.checked = Boolean(appSettings.tabReorderEnabled);
    const activeTab = document.body.dataset.activeTab || localStorage.getItem('activeTab');
    if (!visibleTabs.some(tab => tab.dataset.tab === activeTab)) setActiveTab(visibleTabs[0]?.dataset.tab);
}

function applyNotesModuleOrder() {
    const notes = document.getElementById('notes');
    if (!notes) return;
    const modulesById = new Map([...notes.querySelectorAll(':scope > .notes-module')].map(module => [module.dataset.notesModule, module]));
    readCharacterLayoutOrder('notes-module-order', DEFAULT_NOTES_MODULE_ORDER).forEach(id => {
        const module = modulesById.get(id);
        if (module) notes.appendChild(module);
    });
}

function saveNotesModuleOrder() {
    const notes = document.getElementById('notes');
    if (!notes) return;
    const order = [...notes.querySelectorAll(':scope > .notes-module')].map(module => module.dataset.notesModule);
    localStorage.setItem(`${activeCharacterId}-notes-module-order`, JSON.stringify(order));
}

function clearLayoutDropIndicators(container) {
    container.querySelectorAll('.dragging, .drop-before, .drop-after')
        .forEach(element => element.classList.remove('dragging', 'drop-before', 'drop-after'));
}

function setupSortableCardGroup(container, scope, itemSelector) {
    if (!container) return;
    const items = [...container.children].filter(item => item.matches(itemSelector));
    items.forEach((item, index) => {
        item.classList.add('layout-sortable-card');
        item.dataset.sortableScope = scope;
        if (!item.dataset.sortableId) item.dataset.sortableId = item.dataset.layoutId || `card-${index}`;

        const title = item.querySelector('.action-header h4, .combat-phase-title, h4');
        if (title && !title.querySelector('.sortable-card-handle')) {
            const handle = document.createElement('span');
            handle.className = 'sortable-card-handle';
            handle.draggable = true;
            handle.textContent = '⠿';
            handle.title = 'Перетащите карточку';
            handle.setAttribute('aria-hidden', 'true');
            title.prepend(handle);
        }
    });

    const byId = new Map(items.map(item => [item.dataset.sortableId, item]));
    try {
        const saved = JSON.parse(localStorage.getItem(`${activeCharacterId}-card-order-${scope}`) || '[]');
        if (Array.isArray(saved)) {
            [...new Set([...saved.filter(id => byId.has(id)), ...byId.keys()])]
                .forEach(id => container.appendChild(byId.get(id)));
        }
    } catch (error) {
        // Keep the current DOM order if saved layout data is malformed.
    }

    if (container.dataset.sortableCardReady) return;
    container.dataset.sortableCardReady = 'true';
    container.addEventListener('dragstart', event => {
        const handle = event.target.closest('.sortable-card-handle');
        const card = handle?.closest('.layout-sortable-card');
        if (!card || card.parentElement !== container) return;
        event.dataTransfer.setData(SORTABLE_CARD_DRAG_TYPE, JSON.stringify({
            scope: card.dataset.sortableScope,
            id: card.dataset.sortableId
        }));
        event.dataTransfer.effectAllowed = 'move';
        card.classList.add('dragging');
    });
    container.addEventListener('dragover', event => {
        const target = event.target.closest('.layout-sortable-card');
        if (!target || target.parentElement !== container) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        container.querySelectorAll(':scope > .drop-before, :scope > .drop-after')
            .forEach(item => item.classList.remove('drop-before', 'drop-after'));
        const after = event.clientY > target.getBoundingClientRect().top + target.offsetHeight / 2;
        target.classList.toggle('drop-after', after);
        target.classList.toggle('drop-before', !after);
    });
    container.addEventListener('drop', event => {
        const target = event.target.closest('.layout-sortable-card');
        if (!target || target.parentElement !== container) return;
        let payload;
        try { payload = JSON.parse(event.dataTransfer.getData(SORTABLE_CARD_DRAG_TYPE)); }
        catch (error) { return; }
        if (!payload || payload.scope !== target.dataset.sortableScope) return;
        const dragged = [...container.querySelectorAll(':scope > .layout-sortable-card')]
            .find(item => item.dataset.sortableId === payload.id && item.dataset.sortableScope === payload.scope);
        if (!dragged || dragged === target) return;
        event.preventDefault();
        const after = event.clientY > target.getBoundingClientRect().top + target.offsetHeight / 2;
        container.insertBefore(dragged, after ? target.nextSibling : target);
        const order = [...container.querySelectorAll(':scope > .layout-sortable-card')]
            .filter(item => item.dataset.sortableScope === payload.scope)
            .map(item => item.dataset.sortableId);
        localStorage.setItem(`${activeCharacterId}-card-order-${payload.scope}`, JSON.stringify(order));
    });
    container.addEventListener('dragend', () => clearLayoutDropIndicators(container));
}

function setupContentCardDragAndDrop() {
    document.querySelectorAll('#combat [data-sortable-group]').forEach(group => {
        const scope = group.dataset.sortableGroup;
        setupSortableCardGroup(group, scope, scope === 'combat-guide' ? '.combat-phase' : '.action-card');
    });

    document.querySelectorAll('#notes > .notes-module').forEach(module => {
        setupSortableCardGroup(module, `notes-${module.dataset.notesModule}`, '.feature-card, .note-card');
    });
    setupSortableCardGroup(document.getElementById('learned-abilities-container'), 'notes-learned-abilities', '.feature-card');
}

function setupLayoutDragAndDrop() {
    const nav = document.querySelector('.tabs');
    if (nav && !nav.dataset.reorderReady) {
        nav.dataset.reorderReady = 'true';
        nav.addEventListener('dragstart', event => {
            const tab = event.target.closest('.tab');
            if (!appSettings.tabReorderEnabled || !tab) return;
            event.dataTransfer.setData(TAB_DRAG_TYPE, tab.dataset.tab);
            event.dataTransfer.effectAllowed = 'move';
            tab.classList.add('dragging');
        });
        nav.addEventListener('dragover', event => {
            const tab = event.target.closest('.tab');
            if (!appSettings.tabReorderEnabled || !tab) return;
            event.preventDefault();
            nav.querySelectorAll('.drop-before, .drop-after')
                .forEach(element => element.classList.remove('drop-before', 'drop-after'));
            event.dataTransfer.dropEffect = 'move';
            const after = event.clientX > tab.getBoundingClientRect().left + tab.offsetWidth / 2;
            tab.classList.toggle('drop-after', after);
            tab.classList.toggle('drop-before', !after);
        });
        nav.addEventListener('drop', event => {
            const target = event.target.closest('.tab');
            const draggedId = event.dataTransfer.getData(TAB_DRAG_TYPE);
            const dragged = [...nav.querySelectorAll('.tab')].find(tab => tab.dataset.tab === draggedId);
            if (!appSettings.tabReorderEnabled || !target || !dragged || dragged === target) return;
            event.preventDefault();
            const after = event.clientX > target.getBoundingClientRect().left + target.offsetWidth / 2;
            nav.insertBefore(dragged, after ? target.nextSibling : target);
            saveTabOrder();
        });
        nav.addEventListener('dragend', () => clearLayoutDropIndicators(nav));
    }

    const notes = document.getElementById('notes');
    if (notes && !notes.dataset.reorderReady) {
        notes.dataset.reorderReady = 'true';
        notes.addEventListener('dragstart', event => {
            const handle = event.target.closest('[data-notes-module-drag]');
            const module = handle?.closest('.notes-module');
            if (!module) return;
            event.dataTransfer.setData(NOTES_MODULE_DRAG_TYPE, module.dataset.notesModule);
            event.dataTransfer.effectAllowed = 'move';
            module.classList.add('dragging');
        });
        notes.addEventListener('dragover', event => {
            const module = event.target.closest('.notes-module');
            if (!module) return;
            event.preventDefault();
            notes.querySelectorAll('.drop-before, .drop-after')
                .forEach(element => element.classList.remove('drop-before', 'drop-after'));
            event.dataTransfer.dropEffect = 'move';
            const after = event.clientY > module.getBoundingClientRect().top + module.offsetHeight / 2;
            module.classList.toggle('drop-after', after);
            module.classList.toggle('drop-before', !after);
        });
        notes.addEventListener('drop', event => {
            const target = event.target.closest('.notes-module');
            const draggedId = event.dataTransfer.getData(NOTES_MODULE_DRAG_TYPE);
            const dragged = [...notes.querySelectorAll(':scope > .notes-module')]
                .find(module => module.dataset.notesModule === draggedId);
            if (!target || !dragged || dragged === target) return;
            event.preventDefault();
            const after = event.clientY > target.getBoundingClientRect().top + target.offsetHeight / 2;
            notes.insertBefore(dragged, after ? target.nextSibling : target);
            saveNotesModuleOrder();
        });
        notes.addEventListener('dragend', () => clearLayoutDropIndicators(notes));
    }

    setupContentCardDragAndDrop();
}

// Навыки (отсортированы по алфавиту)
const skills = [
    { name: 'Акробатика', ability: 'dex', proficient: true, expert: false },
    { name: 'Атлетика', ability: 'str', proficient: true, expert: false },
    { name: 'Внимательность', ability: 'wis', proficient: true, expert: true },
    { name: 'Выживание', ability: 'wis', proficient: false, expert: false },
    { name: 'Выступление', ability: 'cha', proficient: false, expert: false },
    { name: 'Запугивание', ability: 'cha', proficient: false, expert: false },
    { name: 'История', ability: 'int', proficient: false, expert: false },
    { name: 'Ловкость рук', ability: 'dex', proficient: false, expert: false },
    { name: 'Магия', ability: 'int', proficient: false, expert: false },
    { name: 'Медицина', ability: 'wis', proficient: false, expert: false },
    { name: 'Обман', ability: 'cha', proficient: true, expert: false },
    { name: 'Природа', ability: 'int', proficient: false, expert: false },
    { name: 'Проницательность', ability: 'wis', proficient: true, expert: false },
    { name: 'Расследование', ability: 'int', proficient: false, expert: false },
    { name: 'Религия', ability: 'int', proficient: false, expert: false },
    { name: 'Скрытность', ability: 'dex', proficient: true, expert: false },
    { name: 'Убеждение', ability: 'cha', proficient: true, expert: true },
    { name: 'Уход за животными', ability: 'wis', proficient: false, expert: false }
];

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

// Расчет модификатора
function calculateModifier(score) {
    return Math.floor((score - 10) / 2);
}

// Расчет бонуса мастерства
function getProficiencyBonus(level) {
    return Math.ceil(level / 4) + 1;
}

// Расчет урона скрытой атаки
function getSneakAttackDice(level) {
    return Math.ceil(level / 2);
}

// Получить модификатор
function getMod(ability) {
    return calculateModifier(character[ability]);
}

function getSkillBonusState(skill) {
    const hasProficiency = Array.isArray(character.skillProficiencies)
        ? character.skillProficiencies.includes(skill.name)
        : skill.proficient;
    const hasExpertise = Array.isArray(character.expertiseSkills)
        ? character.expertiseSkills.includes(skill.name)
        : skill.expert;
    const sources = (Array.isArray(character.skillBonusSources) ? character.skillBonusSources : [])
        .filter(source => source && source.skill === skill.name && Number(source.multiplier) > 0);
    const activeSources = sources.filter(source => source.active !== false);
    const baseMultiplier = hasExpertise ? 2 : (hasProficiency ? 1 : 0);
    const multiplier = Math.max(baseMultiplier, ...activeSources.map(source => Number(source.multiplier)));

    return { hasProficiency, hasExpertise, sources, activeSources, multiplier };
}

function getSkillTotalBonus(skill) {
    const state = getSkillBonusState(skill);
    return getMod(skill.ability) + Math.floor(getProficiencyBonus(character.level) * state.multiplier);
}

function formatSkillMultiplier(multiplier) {
    return String(multiplier).replace('.', ',');
}

function escapeSkillBonusText(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
}

function getSkillBonusSourceTypeLabel(type) {
    return ({ item: 'Предмет', ability: 'Способность', other: 'Источник' })[type] || 'Источник';
}

function saveSkillBonusSources() {
    const index = characters.findIndex(c => c.id === activeCharacterId);
    if (index !== -1) characters[index] = { ...character };
    saveCharacters();
}

function renderSkillBonusSources() {
    const list = document.getElementById('skill-bonus-source-list');
    if (!list) return;

    const sources = Array.isArray(character.skillBonusSources) ? character.skillBonusSources : [];
    list.innerHTML = sources.map(source => {
        const safeId = escapeSkillBonusText(source.id);
        const name = escapeSkillBonusText(source.name || 'Источник без названия');
        const skillName = escapeSkillBonusText(source.skill || 'Навык не выбран');
        const multiplier = Number(source.multiplier) || 1;
        const isActive = source.active !== false;
        return `
            <div class="skill-source-item ${isActive ? '' : 'inactive'}">
                <label class="skill-source-toggle">
                    <input type="checkbox" data-skill-source-toggle="${safeId}" ${isActive ? 'checked' : ''}>
                    <span><strong>${escapeSkillBonusText(getSkillBonusSourceTypeLabel(source.type))}:</strong> ${name} — ${skillName} <span class="skill-source-multiplier">×${formatSkillMultiplier(multiplier)}</span></span>
                </label>
                <button class="skill-source-remove" type="button" data-skill-source-remove="${safeId}" aria-label="Удалить источник ${name}" title="Удалить источник">×</button>
            </div>
        `;
    }).join('');

    list.querySelectorAll('[data-skill-source-toggle]').forEach(input => {
        input.addEventListener('change', () => toggleSkillBonusSource(input.dataset.skillSourceToggle, input.checked));
    });
    list.querySelectorAll('[data-skill-source-remove]').forEach(button => {
        button.addEventListener('click', () => removeSkillBonusSource(button.dataset.skillSourceRemove));
    });
}

function openSkillBonusModal() {
    const modal = document.getElementById('skill-bonus-modal');
    const skillSelect = document.getElementById('skill-bonus-skill');
    const sourceName = document.getElementById('skill-bonus-name');
    const suggestions = document.getElementById('skill-bonus-suggestions');
    if (!modal || !skillSelect || !sourceName || !suggestions) return;

    skillSelect.innerHTML = skills.map(skill => `<option value="${escapeSkillBonusText(skill.name)}">${escapeSkillBonusText(skill.name)}</option>`).join('');
    sourceName.value = '';
    document.getElementById('skill-bonus-type').value = 'item';
    document.getElementById('skill-bonus-multiplier').value = '2';

    const inventory = getCharacterInventory();
    const abilities = JSON.parse(localStorage.getItem(`${activeCharacterId}-learned-abilities`)) || [];
    const names = [
        ...Object.values(inventory).flatMap(items => Array.isArray(items) ? items.map(item => item.name) : []),
        ...abilities.map(ability => ability.name)
    ].filter(Boolean);
    suggestions.innerHTML = [...new Set(names)].map(name => `<option value="${escapeSkillBonusText(name)}"></option>`).join('');

    modal.classList.add('active');
    sourceName.focus();
}

function closeSkillBonusModal() {
    const modal = document.getElementById('skill-bonus-modal');
    if (modal) modal.classList.remove('active');
}

function addSkillBonusSource() {
    const skill = document.getElementById('skill-bonus-skill').value;
    const type = document.getElementById('skill-bonus-type').value;
    const name = document.getElementById('skill-bonus-name').value.trim();
    const multiplier = Number(document.getElementById('skill-bonus-multiplier').value);
    if (!name) {
        alert('Укажите название предмета или способности.');
        document.getElementById('skill-bonus-name').focus();
        return;
    }
    if (!skills.some(item => item.name === skill) || !Number.isFinite(multiplier) || multiplier <= 0) return;

    if (!Array.isArray(character.skillBonusSources)) character.skillBonusSources = [];
    character.skillBonusSources.push({
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
        skill,
        type,
        name,
        multiplier,
        active: true
    });
    saveSkillBonusSources();
    closeSkillBonusModal();
    updateAllCalculations();
}

function toggleSkillBonusSource(sourceId, active) {
    const source = (character.skillBonusSources || []).find(item => String(item.id) === String(sourceId));
    if (!source) return;
    source.active = active;
    saveSkillBonusSources();
    updateAllCalculations();
}

function removeSkillBonusSource(sourceId) {
    if (!Array.isArray(character.skillBonusSources)) return;
    character.skillBonusSources = character.skillBonusSources.filter(item => String(item.id) !== String(sourceId));
    saveSkillBonusSources();
    updateAllCalculations();
}

window.openSkillBonusModal = openSkillBonusModal;
window.closeSkillBonusModal = closeSkillBonusModal;
window.addSkillBonusSource = addSkillBonusSource;
window.toggleSkillBonusSource = toggleSkillBonusSource;
window.removeSkillBonusSource = removeSkillBonusSource;

// Обновить все расчеты
function renderWeaponProficiencySummary() {
    const container = document.getElementById('weapon-proficiency-list');
    if (!container) return;

    const classInfo = typeof classData !== 'undefined' ? classData[character.class] : null;
    const proficiencies = Array.isArray(classInfo?.weaponProficiency) ? classInfo.weaponProficiency : [];
    container.replaceChildren();
    if (!proficiencies.length) {
        const empty = document.createElement('span');
        empty.className = 'weapon-proficiency-empty';
        empty.textContent = 'Не указано для этого класса';
        container.appendChild(empty);
        return;
    }

    // Выводим в одну строку через точки
    const text = proficiencies.join(' · ');
    const span = document.createElement('span');
    span.className = 'weapon-proficiency-inline';
    span.textContent = text;
    container.appendChild(span);
}

function updateAllCalculations() {
    updateCharacterSpecificContent();
    renderWeaponProficiencySummary();
    const prof = getProficiencyBonus(character.level);

    // Модификаторы
    const strMod = getMod('str');
    const dexMod = getMod('dex');
    const conMod = getMod('con');
    const intMod = getMod('int');
    const wisMod = getMod('wis');
    const chaMod = getMod('cha');

    // Обновляем таблицу характеристик
    document.getElementById('str-score').textContent = character.str;
    document.getElementById('dex-score').textContent = character.dex;
    document.getElementById('con-score').textContent = character.con;
    document.getElementById('int-score').textContent = character.int;
    document.getElementById('wis-score').textContent = character.wis;
    document.getElementById('cha-score').textContent = character.cha;

    document.getElementById('str-mod').textContent = strMod >= 0 ? `+${strMod}` : strMod;
    document.getElementById('dex-mod').textContent = dexMod >= 0 ? `+${dexMod}` : dexMod;
    document.getElementById('con-mod').textContent = conMod >= 0 ? `+${conMod}` : conMod;
    document.getElementById('int-mod').textContent = intMod >= 0 ? `+${intMod}` : intMod;
    document.getElementById('wis-mod').textContent = wisMod >= 0 ? `+${wisMod}` : wisMod;
    document.getElementById('cha-mod').textContent = chaMod >= 0 ? `+${chaMod}` : chaMod;

    // Спасброски (владение зависит от класса)
    const saveProf = getSaveProficiencies();
    const modsByKey = { str: strMod, dex: dexMod, con: conMod, int: intMod, wis: wisMod, cha: chaMod };
    Object.keys(modsByKey).forEach(key => {
        const isProf = saveProf.includes(key);
        const val = modsByKey[key] + (isProf ? prof : 0);
        const cell = document.getElementById(`${key}-save`);
        cell.textContent = val >= 0 ? `+${val}` : val;
        cell.classList.remove('highlight');
        cell.classList.toggle('save-proficient', isProf);
    });

    // Основные показатели
    document.getElementById('level-display').textContent = character.level;
    document.getElementById('hp-max-display').textContent = character.hpMax;
    document.getElementById('ac-display').textContent = character.ac;
    const initText = dexMod >= 0 ? `+${dexMod}` : `${dexMod}`;
    document.getElementById('init-display').textContent = initText;
    const initGuide = document.getElementById('init-bonus-guide');
    if (initGuide) initGuide.textContent = initText;

    // Скорость по расе
    const raceInfo = character.edition === '2024' ? rules2024Species()[character.race] : ((typeof races !== 'undefined') ? races[character.race] : null);
    const speed = raceInfo ? raceInfo.speed + (character.subrace === 'wood-elf' ? 5 : 0) : 30;
    const speedEl = document.getElementById('speed-display');
    if (speedEl) speedEl.textContent = speed;
    const speedGuide = document.getElementById('speed-guide');
    if (speedGuide) speedGuide.textContent = `${speed} футов`;
    document.getElementById('prof-bonus-display').textContent = `+${prof}`;

    // Пассивное восприятие использует тот же бонус Внимательности, что и список навыков.
    const perceptionBonus = getSkillTotalBonus(skills.find(skill => skill.name === 'Внимательность'));
    document.getElementById('passive-perception').textContent = 10 + perceptionBonus;

    // Обновляем навыки
    updateSkillsList();

    // Обновляем атаки
    updateWeaponCalculations();

    // Обновляем заклинания
    updateSpellCalculations();

    // Обновляем скрытую атаку
    updateSneakAttack();

    // Атаки из инвентаря (для всех, кроме Рикса)
    if (typeof renderWeaponAttacks === 'function') renderWeaponAttacks();

    syncMobileHUD();
}

function syncMobileHUD() {
    const hud = document.getElementById('mobile-hud');
    if (!hud || typeof character === 'undefined') return;

    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };
    const nameElement = document.getElementById('mobile-character-name');
    const sourceName = document.getElementById('character-name-display')?.textContent.trim() || character.name || '';
    const nameParts = sourceName.match(/^(.+?)\s*\((.+)\)$/) || sourceName.match(/^(.+?)\s*\/\/\s*(.+)$/);
    if (nameElement) {
        const words = sourceName.split(/\s+/).filter(Boolean);
        const firstPart = nameParts ? nameParts[1].trim() : words.length > 1 ? words.shift() : sourceName;
        const secondPart = nameParts ? nameParts[2].trim() : words.length ? words.join(' ') : '';
        nameElement.dataset.mobileNameFirst = firstPart;
        nameElement.dataset.mobileNameSecond = secondPart;
        nameElement.dataset.mobileNameLayout = '';
        fitMobileCharacterName();
    }

    setText('mobile-level', character.level);
    const currentHP = parseInt(document.getElementById('hp-current-display')?.textContent, 10) || 0;
    const maxHP = Number(character.hpMax) || 1;
    setText('mobile-hp-current', currentHP);
    setText('mobile-hp-max', maxHP);
    const fill = document.getElementById('mobile-hp-fill');
    if (fill) fill.style.width = `${Math.max(0, Math.min(100, currentHP / maxHP * 100))}%`;
    setText('mobile-status-hp-value', `${currentHP}/${maxHP}`);
    const hpChip = document.querySelector('.mobile-status-hp');
    if (hpChip) hpChip.classList.toggle('low', currentHP / maxHP <= 0.25);
    const conditionCount = parseInt(document.getElementById('conditions-count')?.textContent, 10) || 0;
    setText('mobile-status-condition-count', conditionCount);
    document.querySelector('.mobile-status-condition')?.classList.toggle('has-status', conditionCount > 0);
    const exhaustionLevel = parseInt(localStorage.getItem(`${activeCharacterId}-exhaustion`) || '0', 10) || 0;
    setText('mobile-status-exhaustion-level', exhaustionLevel);
    const exhaustionChip = document.getElementById('mobile-status-exhaustion');
    if (exhaustionChip) {
        exhaustionChip.hidden = false;
        exhaustionChip.classList.toggle('active', exhaustionLevel > 0);
    }
    document.getElementById('mobile-status-inspiration-player')?.classList.toggle(
        'active', localStorage.getItem(`${activeCharacterId}-inspiration-player`) === 'true'
    );
    document.getElementById('mobile-status-inspiration-dm')?.classList.toggle(
        'active', localStorage.getItem(`${activeCharacterId}-inspiration-dm`) === 'true'
    );
    setText('mobile-ac', document.getElementById('ac-display')?.textContent || character.ac);
    setText('mobile-initiative', document.getElementById('init-display')?.textContent || '+0');
    setText('mobile-speed', document.getElementById('speed-display')?.textContent || '30');
    setText('mobile-proficiency', document.getElementById('prof-bonus-display')?.textContent || '+2');
    setText('mobile-passive', document.getElementById('passive-perception')?.textContent || '10');

    const saves = getSaveProficiencies();
    const savesContainer = document.getElementById('mobile-saves');
    if (savesContainer) {
        savesContainer.replaceChildren();
        Object.entries(abilityShort).forEach(([key, shortName]) => {
            const save = document.getElementById(`${key}-save`);
            const item = document.createElement('span');
            item.className = saves.includes(key) ? 'is-proficient' : '';
            item.textContent = `${shortName} ${save?.textContent || '+0'}${saves.includes(key) ? '●' : ''}`;
            savesContainer.appendChild(item);
        });
    }

    document.querySelectorAll('[data-mobile-ability]').forEach(card => {
        const key = card.dataset.mobileAbility;
        const score = document.getElementById(`${key}-score`);
        const modifier = document.getElementById(`${key}-mod`);
        const mobileScore = card.querySelector('[data-mobile-score]');
        const mobileMod = card.querySelector('[data-mobile-mod]');
        if (mobileScore && score) mobileScore.textContent = score.textContent;
        if (mobileMod && modifier) mobileMod.textContent = modifier.textContent;
        card.classList.toggle('is-primary', key === 'dex');
    });

    const skillList = document.getElementById('mobile-skills');
    if (!skillList || typeof skills === 'undefined') return;
    const onlyProficient = localStorage.getItem('skillsOnlyProficient') === 'true';
    skillList.replaceChildren();
    skills.forEach(skill => {
        const state = getSkillBonusState(skill);
        if (onlyProficient && state.multiplier <= 0) return;
        const row = document.createElement('div');
        row.className = `mobile-skill-row${state.multiplier > 0 ? ' trained' : ''}${state.multiplier > 1 ? ' expert' : ''}`;
        const label = document.createElement('span');
        label.textContent = skill.name;
        if (state.multiplier > 0) {
            const ability = document.createElement('small');
            ability.className = 'mobile-skill-ability';
            ability.textContent = abilityShort[skill.ability];
            label.append(' ', ability);
        }
        const stateLabel = document.createElement('span');
        stateLabel.className = 'mobile-skill-state';
        if (state.multiplier > 0) {
            const baseMultiplier = state.hasExpertise ? 2 : (state.hasProficiency ? 1 : 0);
            stateLabel.textContent = state.hasExpertise ? 'Экспертиза' : state.hasProficiency ? 'Владение' : `×${formatSkillMultiplier(state.multiplier)}`;
            if (state.multiplier > baseMultiplier && baseMultiplier > 0) stateLabel.textContent += ` · ×${formatSkillMultiplier(state.multiplier)}`;
        }
        const bonus = document.createElement('b');
        const value = getSkillTotalBonus(skill);
        bonus.textContent = `${value >= 0 ? '+' : ''}${value}`;
        row.append(label, stateLabel, bonus);
        skillList.appendChild(row);
    });
}

function fitMobileCharacterName() {
    const nameElement = document.getElementById('mobile-character-name');
    const heading = nameElement?.parentElement;
    if (!nameElement || !heading || !window.matchMedia('(max-width: 680px)').matches) return;
    const availableWidth = Math.max(0, heading.clientWidth - 2);
    if (!availableWidth) return;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return;
    const fontFamily = getComputedStyle(nameElement).fontFamily;
    const first = nameElement.dataset.mobileNameFirst || '';
    const second = nameElement.dataset.mobileNameSecond || '';
    const singleLineText = second ? `${first} // ${second}` : first;
    context.font = `700 26px ${fontFamily}`;
    const isSingleLine = !second || context.measureText(singleLineText).width <= availableWidth;
    const lines = isSingleLine ? [singleLineText] : [`${first} //`, second];
    let size = 26;
    for (; size >= 16; size--) {
        context.font = `700 ${size}px ${fontFamily}`;
        if (lines.every(line => context.measureText(line).width <= availableWidth)) break;
    }
    size = Math.max(16, size);

    const layoutKey = `${isSingleLine ? 'single' : 'double'}:${first}\u001f${second}`;
    if (nameElement.dataset.mobileNameLayout !== layoutKey) {
        nameElement.replaceChildren();
        const makeLine = (parts, className = '') => {
            const line = document.createElement('span');
            line.className = `mobile-character-name-line${className ? ` ${className}` : ''}`;
            const name = document.createElement('span');
            name.textContent = parts[0];
            line.appendChild(name);
            if (parts[1]) {
                const separator = document.createElement('span');
                separator.className = 'mobile-character-name-separator';
                separator.textContent = ' //';
                line.appendChild(separator);
            }
            if (parts[2]) {
                line.appendChild(document.createTextNode(' '));
                const nickname = document.createElement('span');
                nickname.textContent = parts[2];
                line.appendChild(nickname);
            }
            return line;
        };
        if (isSingleLine) {
            nameElement.appendChild(makeLine(second ? [first, true, second] : [first]));
        } else {
            nameElement.append(makeLine([first, true]), makeLine([second], 'mobile-character-name-secondary'));
        }
        nameElement.dataset.mobileNameLayout = layoutKey;
    }
    nameElement.style.setProperty('--mobile-name-size', `${size}px`);
}

// Спасброски, которыми владеет персонаж (по классу)
function getSaveProficiencies() {
    const map = { 'Сила': 'str', 'Ловкость': 'dex', 'Телосложение': 'con', 'Интеллект': 'int', 'Мудрость': 'wis', 'Харизма': 'cha' };
    const info = (typeof classData !== 'undefined') ? classData[character.class] : null;
    if (!info) return ['dex', 'int'];
    return info.savingThrows.map(n => map[n]).filter(Boolean);
}

const abilityShort = { str: 'СЛ', dex: 'ЛВ', con: 'ТЛ', int: 'ИН', wis: 'МД', cha: 'ХР' };

// Обновить список навыков
function updateSkillsList() {
    const prof = getProficiencyBonus(character.level);
    const skillsList = document.getElementById('skills-list');
    const onlyProf = localStorage.getItem('skillsOnlyProficient') === 'true';
    const filterBox = document.getElementById('skills-only-prof');
    if (filterBox) filterBox.checked = onlyProf;
    skillsList.innerHTML = '';
    renderSkillBonusSources();

    skills.forEach(skill => {
        const state = getSkillBonusState(skill);
        if (onlyProf && state.multiplier <= 0) return;

        const mod = getMod(skill.ability);
        const bonus = mod + Math.floor(prof * state.multiplier);
        let marker = '○';
        const badges = [];

        if (state.hasExpertise) {
            marker = '◆';
            badges.push('<span class="skill-badge expert">Экспертиза ×2</span>');
        } else if (state.hasProficiency) {
            marker = '●';
            badges.push('<span class="skill-badge">Владение ×1</span>');
        }

        state.activeSources.forEach(source => {
            marker = state.multiplier > 0 ? (state.multiplier > 1 ? '◆' : '●') : marker;
            const sourceName = escapeSkillBonusText(source.name || 'Источник');
            const sourceType = escapeSkillBonusText(getSkillBonusSourceTypeLabel(source.type));
            const sourceMultiplier = Number(source.multiplier) || 1;
            badges.push(`<span class="skill-badge skill-source-badge" title="${sourceType}: ${sourceName} · ×${formatSkillMultiplier(sourceMultiplier)}">${sourceName} ×${formatSkillMultiplier(sourceMultiplier)}</span>`);
        });

        const div = document.createElement('div');
        div.className = 'skill-row';
        if (state.multiplier > 1) div.classList.add('expert');
        else if (state.multiplier > 0) div.classList.add('proficient');

        div.innerHTML = `
            <span class="skill-name">
                <span class="skill-marker">${marker}</span>
                ${skill.name}
                <span class="skill-ability">${abilityShort[skill.ability]}</span>
            </span>
            <span class="skill-tags">${badges.join('')}</span>
            <span class="skill-value">${bonus >= 0 ? '+' : ''}${bonus}</span>
        `;
        skillsList.appendChild(div);
    });
}

function toggleSkillsFilter(checked) {
    localStorage.setItem('skillsOnlyProficient', checked ? 'true' : 'false');
    updateSkillsList();
    syncMobileHUD();
}
window.toggleSkillsFilter = toggleSkillsFilter;

// Обновить расчеты оружия
const SIMPLE_WEAPONS = new Set(['дубинка', 'кинжал', 'дубина', 'ручной топор', 'дротик', 'копье', 'легкий молот', 'булава', 'боевой посох', 'серп', 'короткий лук', 'праща', 'легкий арбалет', 'дротик', 'кошачьи когти']);
const MARTIAL_WEAPONS = new Set(['боевой топор', 'цеп', 'глефа', 'секира', 'двуручный меч', 'алебарда', 'длинное копье', 'длинный меч', 'кувалда', 'моргенштерн', 'пика', 'рапира', 'скимитар', 'короткий меч', 'трезубец', 'кирка', 'боевой молот', 'кнут', 'духовая трубка', 'ручной арбалет', 'тяжелый арбалет', 'длинный лук', 'сеть']);
const WEAPON_PROFICIENCY_ALIASES = {
    'кинжал': ['кинжалы'], 'дротик': ['дротики'], 'праща': ['пращи'], 'боевой посох': ['боевые посохи'],
    'легкий арбалет': ['лёгкие арбалеты', 'легкие арбалеты'], 'ручной арбалет': ['ручные арбалеты'],
    'длинный меч': ['длинные мечи'], 'короткий меч': ['короткие мечи'], 'рапира': ['рапиры'],
    'булава': ['булавы'], 'копье': ['копья'], 'серп': ['серпы'], 'скимитар': ['скимитары']
};

const WEAPON_PROPERTIES = {
    // Простое оружие ближнего боя
    'дубинка': ['легкое'],
    'кинжал': ['легкое', 'фехтовальное', 'метательное'],
    'кошачьи когти': ['легкое'],
    'дубина': ['двуручное'],
    'ручной топор': ['легкое', 'метательное'],
    'копье': ['метательное', 'универсальное'],
    'легкий молот': ['легкое', 'метательное'],
    'булава': [],
    'боевой посох': ['универсальное'],
    'серп': ['легкое'],
    // Простое оружие дальнего боя
    'короткий лук': ['двуручное', 'боеприпасы'],
    'праща': ['боеприпасы'],
    'легкий арбалет': ['двуручное', 'боеприпасы', 'перезарядка'],
    'дротик': ['легкое', 'метательное'],
    // Воинское оружие ближнего боя
    'боевой топор': ['универсальное'],
    'цеп': [],
    'глефа': ['двуручное', 'досягаемость', 'тяжелое'],
    'секира': ['двуручное', 'тяжелое'],
    'двуручный меч': ['двуручное', 'тяжелое'],
    'алебарда': ['двуручное', 'досягаемость', 'тяжелое'],
    'длинное копье': ['досягаемость', 'специальное'],
    'длинный меч': ['универсальное'],
    'кувалда': ['двуручное', 'тяжелое'],
    'моргенштерн': [],
    'пика': ['двуручное', 'досягаемость', 'тяжелое'],
    'рапира': ['фехтовальное'],
    'скимитар': ['легкое', 'фехтовальное'],
    'короткий меч': ['легкое', 'фехтовальное'],
    'трезубец': ['метательное', 'универсальное'],
    'кирка': [],
    'боевой молот': ['универсальное'],
    'кнут': ['досягаемость', 'фехтовальное'],
    // Воинское оружие дальнего боя
    'духовая трубка': ['боеприпасы', 'перезарядка'],
    'ручной арбалет': ['легкое', 'боеприпасы', 'перезарядка'],
    'тяжелый арбалет': ['двуручное', 'боеприпасы', 'перезарядка', 'тяжелое'],
    'длинный лук': ['двуручное', 'боеприпасы', 'тяжелое'],
    'сеть': ['метательное', 'специальное']
};

function weaponNameKey(name) {
    return String(name || '').toLocaleLowerCase('ru').replace(/ё/g, 'е').trim();
}

function getWeaponTypeAndProperties(item) {
    const name = weaponNameKey(item.name);
    const simpleName = [...SIMPLE_WEAPONS].find(weapon => name === weapon || name.startsWith(`${weapon} `));
    const martialName = [...MARTIAL_WEAPONS].find(weapon => name === weapon || name.startsWith(`${weapon} `));

    let category = '';
    let properties = [];

    if (simpleName) {
        category = 'Простое';
        properties = WEAPON_PROPERTIES[simpleName] || [];
    } else if (martialName) {
        category = 'Воинское';
        properties = WEAPON_PROPERTIES[martialName] || [];
    }

    // Определяем тип урона из описания
    const detail = String(item.detail || '').toLowerCase();
    let damageType = '';
    if (detail.includes('колющ')) damageType = 'колющее';
    else if (detail.includes('рубящ')) damageType = 'рубящее';
    else if (detail.includes('дробящ')) damageType = 'дробящее';

    return { category, properties, damageType };
}

function getWeaponProficiencyStatus(item) {
    if (typeof item.proficient === 'boolean') return item.proficient;
    const name = weaponNameKey(item.name);
    if (name.includes('кошачьи когти')) return true;
    const simpleName = [...SIMPLE_WEAPONS].find(weapon => name === weapon || name.startsWith(`${weapon} `));
    const martialName = [...MARTIAL_WEAPONS].find(weapon => name === weapon || name.startsWith(`${weapon} `));
    const proficiencyKey = simpleName || martialName || name;
    const group = simpleName ? 'simple' : martialName ? 'martial' : null;
    const proficiencies = classData?.[character.class]?.weaponProficiency || [];
    const normalized = proficiencies.map(weaponNameKey);
    const specificAliases = (WEAPON_PROFICIENCY_ALIASES[proficiencyKey] || []).map(weaponNameKey);
    const specificMatch = specificAliases.some(alias => normalized.includes(alias));
    if (group === 'simple') return normalized.includes('простое оружие') || normalized.includes('воинское оружие') || specificMatch;
    if (group === 'martial') return normalized.includes('воинское оружие') || specificMatch;
    if (specificMatch) return true;
    if (normalized.some(proficiency => proficiency.includes(proficiencyKey) || proficiencyKey.includes(proficiency))) return true;
    return null;
}

function getWeaponRollData(item) {
    const detail = String(item.detail || '');
    const damage = detail.match(/(\d+)\s*[кkdд]\s*(\d+)/i);
    const name = weaponNameKey(item.name);
    const ranged = /лук|арбалет|пращ|дротик|сеть|метатель/.test(name);
    const finesse = /кинжал|короткий меч|рапир|скимитар|кнут/.test(name);
    const attackAbility = item.attackAbility || (name.includes('кошачьи когти') || ranged || finesse ? 'dex' : 'str');
    const damageAbility = item.damageAbility || (name.includes('кошачьи когти') ? 'str' : attackAbility);
    const damageType = (detail.match(/колющ(?:ий|его|им)?|рубящ(?:ий|его|им)?|дробящ(?:ий|его|им)?/i) || [''])[0];
    return {
        dice: damage ? Number(damage[1]) : 0,
        sides: damage ? Number(damage[2]) : 0,
        damageType,
        attackAbility,
        damageAbility
    };
}

function renderWeaponAttacks() {
    console.log('🗡️ Рендерим атаки...');
    const container = document.getElementById('weapon-attacks-container');
    if (!container) {
        console.error('❌ Контейнер weapon-attacks-container не найден!');
        return;
    }
    console.log('✅ Контейнер найден:', container);
    const weapons = getCharacterInventory().weapon || [];
    const abilityNames = { str: 'Сила', dex: 'Ловкость', con: 'Телосложение', int: 'Интеллект', wis: 'Мудрость', cha: 'Харизма' };
    const profBonus = getProficiencyBonus(character.level);

    if (!container.dataset.rollHandlerReady) {
        container.dataset.rollHandlerReady = 'true';
        container.addEventListener('click', event => {
            const button = event.target.closest('[data-weapon-action]');
            if (!button) return;

            // Безоружная атака
            if (button.dataset.weaponAction === 'unarmed-attack') {
                const strMod = getMod('str');
                rollAttack('Безоружная атака', 'str', true);
                return;
            }
            if (button.dataset.weaponAction === 'unarmed-damage') {
                const strMod = getMod('str');
                rollDamage('Безоружная атака', 1, 1, 'str', 'дробящий');
                return;
            }

            const weapon = getCharacterInventory().weapon?.[Number(button.dataset.weaponIndex)];
            if (!weapon) return;
            const rollData = getWeaponRollData(weapon);
            const proficient = getWeaponProficiencyStatus(weapon) === true;
            if (button.dataset.weaponAction === 'attack') {
                rollAttack(weapon.name, rollData.attackAbility, proficient);
            } else if (button.dataset.weaponAction === 'damage' && rollData.dice && rollData.sides) {
                rollDamage(weapon.name, rollData.dice, rollData.sides, rollData.damageAbility, rollData.damageType);
            }
        });
    }

    container.innerHTML = '';

    // Добавляем безоружную атаку
    const strMod = getMod('str');
    const unarmedAttackBonus = strMod + profBonus;
    const unarmedCard = document.createElement('article');
    unarmedCard.className = 'action-card weapon combat-weapon-card';
    unarmedCard.innerHTML = `
        <div class="action-header">
            <h4><svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v5m0 10v5M4.93 4.93l3.54 3.54m7.06 7.06 3.54 3.54M2 12h5m10 0h5M4.93 19.07l3.54-3.54m7.06-7.06 3.54-3.54"/><circle cx="12" cy="12" r="3"/></svg>Безоружная атака</h4>
            <span class="weapon-proficiency-marker is-proficient">✓ Владение</span>
        </div>
        <p class="combat-weapon-stat"><strong>Попадание:</strong> к20 + ${abilityNames.str} (${strMod >= 0 ? '+' : ''}${strMod}) + Мастерство (${profBonus}) = <b>${unarmedAttackBonus >= 0 ? '+' : ''}${unarmedAttackBonus}</b></p>
        <p class="combat-weapon-stat"><strong>Урон:</strong> 1 + ${abilityNames.str} (${strMod >= 0 ? '+' : ''}${strMod}) = ${1 + strMod} дробящий</p>
        <p class="combat-weapon-detail">Удары кулаком, головой, локтем, коленом или подобные атаки</p>
        <div class="weapon-rolls">
            <button class="roll-btn-inline" data-weapon-action="unarmed-attack" aria-label="Бросок безоружной атаки"><svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m14 4 6 6M4 20l5.5-1.5L20 8l-4-4L5.5 14.5 4 20ZM12 6l6 6M3 21l4-1"/></svg>Атака</button>
            <button class="roll-btn-inline" data-weapon-action="unarmed-damage" aria-label="Бросок урона безоружной атаки"><svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v5m0 10v5M4.93 4.93l3.54 3.54m7.06 7.06 3.54 3.54M2 12h5m10 0h5M4.93 19.07l3.54-3.54m7.06-7.06 3.54-3.54"/><circle cx="12" cy="12" r="3"/></svg>Урон</button>
        </div>`;
    container.appendChild(unarmedCard);

    // Добавляем оружие из инвентаря
    weapons.forEach((weapon, index) => {
        const profStatus = getWeaponProficiencyStatus(weapon);
        const rollData = getWeaponRollData(weapon);
        const attackMod = getMod(rollData.attackAbility);
        const attackBonus = attackMod + (profStatus === true ? profBonus : 0);
        const damageMod = getMod(rollData.damageAbility);
        const damageFormula = rollData.dice ? `${rollData.dice}к${rollData.sides} + ${abilityNames[rollData.damageAbility]} (${damageMod >= 0 ? '+' : ''}${damageMod}) = ${rollData.dice}к${rollData.sides}${damageMod ? (damageMod > 0 ? '+' : '') + damageMod : ''}${rollData.damageType ? ` ${rollData.damageType}` : ''}` : 'Урон не указан в описании предмета';
        const extraDetail = String(weapon.detail || '')
            .replace(/\d+\s*[кkdд]\s*\d+/i, '')
            .replace(/колющ(?:ий|его|им)?|рубящ(?:ий|его|им)?|дробящ(?:ий|его|им)?/i, '')
            .replace(/^[\s,;:·—-]+|[\s,;:·—-]+$/g, '')
            .trim();
        const proficiencyLabel = profStatus === true ? '✓ Владение' : profStatus === false ? '○ Нет владения' : '— Владение не определено';
        const proficiencyClass = profStatus === true ? 'is-proficient' : 'is-unproficient';
        const card = document.createElement('article');
        card.className = 'action-card weapon combat-weapon-card';
        card.dataset.sortableId = `inventory-weapon-${index}`;
        card.innerHTML = `
            <div class="action-header">
                <h4><svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m14 4 6 6M4 20l5.5-1.5L20 8l-4-4L5.5 14.5 4 20ZM12 6l6 6M3 21l4-1"/></svg>${escapeSkillBonusText(weapon.name)}${Number(weapon.count) > 1 ? ` <span class="weapon-count">×${Number(weapon.count)}</span>` : ''}</h4>
                <span class="weapon-proficiency-marker ${proficiencyClass}">${proficiencyLabel}</span>
            </div>
            <p class="combat-weapon-stat"><strong>Попадание:</strong> к20 + ${abilityNames[rollData.attackAbility]} (${attackMod >= 0 ? '+' : ''}${attackMod})${profStatus === true ? ` + Мастерство (${profBonus})` : ''} = <b>${attackBonus >= 0 ? '+' : ''}${attackBonus}</b></p>
            <p class="combat-weapon-stat"><strong>Урон:</strong> ${escapeSkillBonusText(damageFormula)}</p>
            ${extraDetail ? `<p class="combat-weapon-detail">${escapeSkillBonusText(extraDetail)}</p>` : ''}
            <div class="weapon-rolls">
                <button class="roll-btn-inline" data-weapon-action="attack" data-weapon-index="${index}" aria-label="Бросок атаки оружием ${escapeSkillBonusText(weapon.name)}"><svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m14 4 6 6M4 20l5.5-1.5L20 8l-4-4L5.5 14.5 4 20ZM12 6l6 6M3 21l4-1"/></svg>Атака</button>
                ${rollData.dice && rollData.sides ? `<button class="roll-btn-inline" data-weapon-action="damage" data-weapon-index="${index}" aria-label="Бросок урона оружием ${escapeSkillBonusText(weapon.name)}"><svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v5m0 10v5M4.93 4.93l3.54 3.54m7.06 7.06 3.54 3.54M2 12h5m10 0h5M4.93 19.07l3.54-3.54m7.06-7.06 3.54-3.54"/><circle cx="12" cy="12" r="3"/></svg>Урон</button>` : ''}
            </div>`;
        container.appendChild(card);
    });
    setupSortableCardGroup(container, 'combat-weapons', '.combat-weapon-card');
}

function updateWeaponCalculations() {
    renderWeaponAttacks();
}

// Получить количество слотов заклинаний для мистического плута
function getSpellSlots(level) {
    if (level >= 19) return 4;
    if (level >= 3) return 3;
    return 2;
}

// Обновить расчеты заклинаний
// Контент, закреплённый за Риксом (атаки, заклинания, черты)
function isRixCharacter() {
    return !!character && character.id === 'rix-tabaxi';
}

function updateCharacterSpecificContent() {
    document.body.classList.toggle('not-rix', !isRixCharacter());
}

// Характеристика заклинателя по классу (у Рикса — мистический плут, Интеллект)
const CLASS_SPELLCASTING_ABILITY = {
    wizard: 'int', cleric: 'wis', druid: 'wis', ranger: 'wis',
    bard: 'cha', paladin: 'cha', sorcerer: 'cha', warlock: 'cha'
};

function getSpellcastingAbility() {
    if (isRixCharacter()) return 'int';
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

    const showCustom = !isRixCharacter() && !!ability;
    const customSpells = document.getElementById('custom-spells');
    if (customSpells) customSpells.style.display = showCustom ? '' : 'none';

    if (emptyBox) {
        if (!isRixCharacter() && !ability) {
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
    if (isRixCharacter()) {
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

// Обновить скрытую атаку
function updateSneakAttack() {
    const dice = getSneakAttackDice(character.level);
    document.getElementById('sneak-level').textContent = `${character.level} ур`;
    document.getElementById('sneak-calc').innerHTML =
        `<strong>Урон:</strong> +${dice}к6 (увеличивается с уровнем)`;
}

// Броски
function rollAttack(weaponName, abilityKey, proficient = true) {
    const prof = getProficiencyBonus(character.level);
    const mod = getMod(abilityKey);
    const bonus = mod + (proficient ? prof : 0);

    const roll = rollDice(20);
    const total = roll + bonus;
    const crit = roll === 20 ? ' 🎯 КРИТ!' : roll === 1 ? ' ❌ ПРОВАЛ!' : '';
    showRollResult(`${weaponName} (попадание)`, total, `1к20(${roll}) + ${mod}${proficient ? ` + ${prof}` : ''}${crit}`);
}

function rollDamage(weaponName, dice, sides, abilityKey, damageType) {
    const mod = getMod(abilityKey);
    const rolls = rollMultipleDice(dice, sides);
    const sum = rolls.reduce((a, b) => a + b, 0);
    const total = sum + mod;
    const modStr = mod !== 0 ? ` + ${mod}` : '';
    const typeStr = damageType ? ` ${damageType}` : '';
    showRollResult(`${weaponName} (урон)`, total, `${dice}к${sides}(${rolls.join(', ')})${modStr}${typeStr}`);
}

function rollSneakAttack() {
    const dice = getSneakAttackDice(character.level);
    const rolls = rollMultipleDice(dice, 6);
    const total = rolls.reduce((a, b) => a + b, 0);
    showRollResult('Скрытая атака', total, `${dice}к6(${rolls.join(', ')}) доп. урон`);
}

function rollSpell(spellName, dice, sides) {
    const rolls = rollMultipleDice(dice, sides);
    const total = rolls.reduce((a, b) => a + b, 0);
    showRollResult(spellName, total, `${dice}к${sides}(${rolls.join(', ')})`);
}

// Показать результат броска
function showRollResult(title, total, detail = '') {
    const resultsContainer = document.getElementById('roll-results');
    const resultElement = document.createElement('div');
    resultElement.className = 'roll-result';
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
    }, 4000);
}

// HP Modal
function openHPModal() {
    const currentHP = parseInt(localStorage.getItem(`${activeCharacterId}-hp`)) || character.hpMax;
    const tempHP = parseInt(localStorage.getItem(`${activeCharacterId}-temp-hp`)) || 0;
    const hitDice = parseInt(localStorage.getItem(`${activeCharacterId}-hit-dice`)) || character.level;

    document.getElementById('hp-modal-current').textContent = currentHP;
    document.getElementById('hp-modal-max').textContent = character.hpMax;
    document.getElementById('hp-temp').value = tempHP;
    document.getElementById('hit-dice-count').textContent = hitDice;

    document.getElementById('hp-modal').classList.add('active');
}

function closeHPModal() {
    // Сохраняем временные HP при закрытии
    const tempHP = parseInt(document.getElementById('hp-temp').value) || 0;
    localStorage.setItem(`${activeCharacterId}-temp-hp`, tempHP);

    document.getElementById('hp-modal').classList.remove('active');
}

function healHP() {
    const amount = prompt('Сколько хитов восстановить?');
    if (amount === null) return;

    const heal = parseInt(amount);
    if (isNaN(heal) || heal <= 0) return;

    const currentHP = parseInt(localStorage.getItem(`${activeCharacterId}-hp`)) || character.hpMax;
    const newHP = Math.min(currentHP + heal, character.hpMax);

    localStorage.setItem(`${activeCharacterId}-hp`, newHP);
    document.getElementById('hp-current-display').textContent = newHP;
    document.getElementById('hp-modal-current').textContent = newHP;
    syncMobileHUD();

    showRollResult('💚 Лечение', `+${heal} хитов`, `Текущие: ${newHP}/${character.hpMax}`);
}

function damageHP() {
    const amount = prompt('Сколько урона?');
    if (amount === null) return;

    const damage = parseInt(amount);
    if (isNaN(damage) || damage <= 0) return;

    const currentHP = parseInt(localStorage.getItem(`${activeCharacterId}-hp`)) || character.hpMax;
    const tempHP = parseInt(localStorage.getItem(`${activeCharacterId}-temp-hp`)) || 0;

    let remainingDamage = damage;
    let newTempHP = tempHP;

    // Сначала отнимаем от временных
    if (tempHP > 0) {
        if (tempHP >= remainingDamage) {
            newTempHP = tempHP - remainingDamage;
            remainingDamage = 0;
        } else {
            newTempHP = 0;
            remainingDamage -= tempHP;
        }
        localStorage.setItem(`${activeCharacterId}-temp-hp`, newTempHP);
        document.getElementById('hp-temp').value = newTempHP;
    }

    // Затем от обычных
    const newHP = Math.max(0, currentHP - remainingDamage);

    localStorage.setItem(`${activeCharacterId}-hp`, newHP);
    document.getElementById('hp-current-display').textContent = newHP;
    document.getElementById('hp-modal-current').textContent = newHP;
    syncMobileHUD();

    showRollResult('💔 Урон', `-${damage}`, `Текущие: ${newHP}/${character.hpMax}`);
}

function changeHitDice(delta) {
    const current = parseInt(document.getElementById('hit-dice-count').textContent);
    const newValue = Math.max(0, Math.min(character.level, current + delta));

    document.getElementById('hit-dice-count').textContent = newValue;
    localStorage.setItem(`${activeCharacterId}-hit-dice`, newValue);
}

// Level Up
function levelUp() {
    const confirmMsg = appSettings.language === 'en'
        ? `Level up to ${character.level + 1}?`
        : `Повысить уровень до ${character.level + 1}?`;

    if (!confirm(confirmMsg)) return;

    character.level += 1;

    // Пересчитываем хиты
    const conMod = calculateModifier(character.con);
    const calculatedHP = 8 + conMod + (character.level - 1) * (5 + conMod);

    const hpMsg = appSettings.language === 'en'
        ? `Recalculate HP to ${calculatedHP}? (or keep current ${character.hpMax})`
        : `Пересчитать хиты в ${calculatedHP}? (или оставить текущие ${character.hpMax})`;

    if (confirm(hpMsg)) {
        character.hpMax = calculatedHP;
        const currentHP = parseInt(localStorage.getItem(`${activeCharacterId}-hp`)) || character.hpMax;
        localStorage.setItem(`${activeCharacterId}-hp`, calculatedHP);
        document.getElementById('hp-current-display').textContent = calculatedHP;
    }

    // Обновляем персонажа в массиве
    const index = characters.findIndex(c => c.id === activeCharacterId);
    if (index !== -1) {
        characters[index] = { ...character };
    }

    saveCharacters();
    updateAllCalculations();

    showRollResult('🎉', `Уровень ${character.level}!`, 'Поздравляем!');
}

// Stats Modal
function openStatsModal() {
    document.getElementById('str-input').value = character.str;
    document.getElementById('dex-input').value = character.dex;
    document.getElementById('con-input').value = character.con;
    document.getElementById('int-input').value = character.int;
    document.getElementById('wis-input').value = character.wis;
    document.getElementById('cha-input').value = character.cha;
    document.getElementById('ac-input').value = character.ac;
    document.getElementById('hp-max-input').value = character.hpMax;
    document.getElementById('stats-modal').classList.add('active');
}

function closeStatsModal() {
    document.getElementById('stats-modal').classList.remove('active');
}

function saveCharacterStats() {
    const newStr = parseInt(document.getElementById('str-input').value);
    const newDex = parseInt(document.getElementById('dex-input').value);
    const newCon = parseInt(document.getElementById('con-input').value);
    const newInt = parseInt(document.getElementById('int-input').value);
    const newWis = parseInt(document.getElementById('wis-input').value);
    const newCha = parseInt(document.getElementById('cha-input').value);
    const newAC = parseInt(document.getElementById('ac-input').value);
    const newHPMax = parseInt(document.getElementById('hp-max-input').value);

    // Применяем изменения
    character.str = newStr;
    character.dex = newDex;
    character.con = newCon;
    character.int = newInt;
    character.wis = newWis;
    character.cha = newCha;
    character.ac = newAC;
    character.hpMax = newHPMax;

    // Обновляем персонажа в массиве
    const index = characters.findIndex(c => c.id === activeCharacterId);
    if (index !== -1) {
        characters[index] = { ...character };
    }

    saveCharacters();
    updateAllCalculations();
    closeStatsModal();

    showRollResult('✓', 'Персонаж успешно обновлён', '');
}

// Инвентарь
const INVENTORY_ITEM_DRAG_TYPE = 'application/x-dnd-inventory-item';
const INVENTORY_CATEGORY_DRAG_TYPE = 'application/x-dnd-inventory-category';

function bindInventoryDragAndDrop(container) {
    if (container.dataset.dragAndDropReady) return;
    container.dataset.dragAndDropReady = 'true';

    container.addEventListener('dragstart', event => {
        const item = event.target.closest('.inventory-item');
        if (item) {
            if (event.target.closest('button')) {
                event.preventDefault();
                return;
            }
            event.dataTransfer.setData(INVENTORY_ITEM_DRAG_TYPE, JSON.stringify({
                type: item.dataset.category,
                index: Number(item.dataset.inventoryIndex)
            }));
            event.dataTransfer.effectAllowed = 'move';
            item.classList.add('dragging');
            return;
        }

        const categoryHandle = event.target.closest('[data-category-drag]');
        if (categoryHandle) {
            event.dataTransfer.setData(INVENTORY_CATEGORY_DRAG_TYPE, categoryHandle.dataset.categoryDrag);
            event.dataTransfer.effectAllowed = 'move';
            categoryHandle.closest('.inventory-category-block')?.classList.add('dragging-category');
        }
    });

    container.addEventListener('dragend', () => {
        container.querySelectorAll('.dragging, .dragging-category, .drop-target, .drop-before, .drop-after')
            .forEach(element => element.classList.remove('dragging', 'dragging-category', 'drop-target', 'drop-before', 'drop-after'));
    });

    container.addEventListener('dragover', event => {
        const block = event.target.closest('.inventory-category-block');
        if (!block) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        block.classList.add('drop-target');

        const item = event.target.closest('.inventory-item');
        if (item) {
            container.querySelectorAll('.drop-before, .drop-after')
                .forEach(element => element.classList.remove('drop-before', 'drop-after'));
            item.classList.toggle('drop-after', event.clientY > item.getBoundingClientRect().top + item.offsetHeight / 2);
            item.classList.toggle('drop-before', !item.classList.contains('drop-after'));
        }
    });

    container.addEventListener('dragleave', event => {
        const block = event.target.closest('.inventory-category-block');
        if (block && !block.contains(event.relatedTarget)) block.classList.remove('drop-target');
    });

    container.addEventListener('drop', event => {
        const block = event.target.closest('.inventory-category-block');
        if (!block) return;
        event.preventDefault();

        const itemData = event.dataTransfer.getData(INVENTORY_ITEM_DRAG_TYPE);
        if (itemData) {
            const dragged = JSON.parse(itemData);
            const targetItem = event.target.closest('.inventory-item');
            const targetType = targetItem?.dataset.category || block.dataset.categoryBlock;
            const targetIndex = targetItem ? Number(targetItem.dataset.inventoryIndex) : null;
            const after = targetItem && event.clientY > targetItem.getBoundingClientRect().top + targetItem.offsetHeight / 2;
            moveInventoryItem(dragged.type, dragged.index, targetType, targetIndex, Boolean(after));
            return;
        }

        const draggedCategory = event.dataTransfer.getData(INVENTORY_CATEGORY_DRAG_TYPE);
        if (draggedCategory) {
            const rect = block.getBoundingClientRect();
            const after = event.clientY > rect.top + rect.height / 2;
            moveInventoryCategory(draggedCategory, block.dataset.categoryBlock, after);
        }
    });
}

function moveInventoryItem(fromType, fromIndex, toType, toIndex = null, after = false) {
    if (!INVENTORY_CATEGORIES[fromType] || !INVENTORY_CATEGORIES[toType]) return;
    const inventory = getCharacterInventory();
    const source = inventory[fromType];
    if (!source[fromIndex]) return;
    if (fromType === toType && fromIndex === toIndex) return;

    const [item] = source.splice(fromIndex, 1);
    const destination = inventory[toType];
    if (toIndex === null || toIndex < 0 || toIndex >= destination.length + (fromType === toType ? 1 : 0)) {
        destination.push(item);
    } else {
        let insertAt = toIndex + (after ? 1 : 0);
        if (fromType === toType && fromIndex < insertAt) insertAt -= 1;
        destination.splice(Math.max(0, Math.min(insertAt, destination.length)), 0, item);
    }

    localStorage.setItem(`${activeCharacterId}-inventory`, JSON.stringify(inventory));
    renderInventory();
}

function moveInventoryCategory(fromType, toType, after = false) {
    if (fromType === toType || !INVENTORY_CATEGORIES[fromType] || !INVENTORY_CATEGORIES[toType]) return;
    const order = getInventoryCategoryOrder();
    const fromIndex = order.indexOf(fromType);
    const toIndex = order.indexOf(toType);
    if (fromIndex < 0 || toIndex < 0) return;

    const [category] = order.splice(fromIndex, 1);
    let insertAt = toIndex + (after ? 1 : 0);
    if (fromIndex < insertAt) insertAt -= 1;
    order.splice(insertAt, 0, category);
    saveInventoryCategoryOrder(order);
    renderInventory();
}

function renderInventory() {
    const container = document.getElementById('inventory-container');
    if (!container) return;
    const inventory = getCharacterInventory();
    container.innerHTML = '';
    bindInventoryDragAndDrop(container);

    getInventoryCategoryOrder().forEach(type => {
        const items = inventory[type];
        const block = document.createElement('div');
        block.className = `inventory-category-block${items.length ? '' : ' empty'}`;
        block.dataset.categoryBlock = type;

        const header = document.createElement('div');
        header.className = 'category-header';
        header.innerHTML = `
            <span class="inventory-drag-handle" draggable="true" data-category-drag="${type}" title="Перетащите, чтобы переместить категорию" aria-label="Переместить категорию">⠿</span>
            <span class="item-category category-${type}">${INVENTORY_CATEGORIES[type]}</span>
            <span class="category-count">${items.length}</span>
        `;
        block.appendChild(header);

        items.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'inventory-item';
            div.setAttribute('data-category', type);
            div.dataset.inventoryIndex = index;
            div.draggable = true;
            div.title = 'Перетащите, чтобы изменить порядок или категорию предмета';
            div.classList.add(`category-${type}`);
            if (item.equipped) div.classList.add('equipped');
            if (item.learnable) div.classList.add('learnable');
            if (item.learnable && Number(item.progress) >= Number(item.target)) div.classList.add('learnable-ready');

            // Формируем описание
            let detailText = item.detail || '';
            if (type === 'weapon' && detailText) {
                const typeInfo = getWeaponTypeAndProperties(item);
                const extraInfo = [];
                if (typeInfo.category) extraInfo.push(typeInfo.category);
                if (typeInfo.properties.length > 0) extraInfo.push(...typeInfo.properties);
                if (extraInfo.length > 0) {
                    let prefix = extraInfo.join(', ');
                    prefix = prefix.charAt(0).toUpperCase() + prefix.slice(1);
                    detailText = `${prefix} · ${detailText}`;
                }
            }
            // Добавляем точку в конце, если её нет
            if (detailText && !detailText.match(/[.!?]$/)) {
                detailText += '.';
            }

            let content = `<div class="item-main-row">
                <span class="inventory-item-drag-handle" aria-hidden="true" title="Перетащите предмет">⠿</span>
                <div class="item-name-wrapper">
                    <span class="item-name">${item.name}`;
            if (item.equipped) content += ` <span class="equipped-badge">●</span>`;
            if (item.learnable) content += ` <span class="learnable-badge" title="Можно изучать" aria-label="Можно изучать"><svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5ZM4 18.5A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10h6"/></svg></span>`;
            content += `</span>`;

            if (detailText) {
                content += `<span class="item-detail">${detailText}</span>`;
            }
            content += `</div>`;

            content += `<div class="item-actions">`;

            if (item.count > 1) {
                content += `<div class="item-counter">
                    <button class="item-counter-btn minus" onclick="changeItemCount('${type}', ${index}, -1)">−</button>
                    <span class="item-counter-value">${item.count}</span>
                    <button class="item-counter-btn plus" onclick="changeItemCount('${type}', ${index}, 1)">+</button>
                </div>`;
            }

            content += `<button class="item-edit" onclick="editItem('${type}', ${index})" aria-label="Редактировать">✎</button>
            <button class="item-delete desktop-only" onclick="deleteItem('${type}', ${index})" aria-label="Удалить">×</button>
            </div></div>`;

            if (item.learnable) {
                const progress = (item.progress / item.target * 100).toFixed(0);
                const isCompleted = item.progress >= item.target;
                const progressText = appSettings.language === 'en'
                    ? `Progress: ${item.progress}/${item.target}`
                    : `Прогресс: ${item.progress}/${item.target}`;

                content += `
                <div class="learn-progress">
                    <div class="learn-bar">
                        <div class="learn-bar-fill" style="width: ${progress}%"></div>
                    </div>
                    <div class="learn-controls">
                        <span class="learn-text">${progressText} (${item.dice} + ${item.ability.toUpperCase()})</span>
                        <div class="learn-buttons">
                            ${!isCompleted ? `
                                <button class="btn-train-small" onclick='trainItem("${type}", ${index})' title="Тренировать (бросок ${item.dice})">🎲 Бросок</button>
                                <button class="btn-add-progress" onclick='addProgressManual("${type}", ${index})' title="Добавить очки вручную">✏️ +</button>
                            ` : `
                                <button class="btn-convert-small" onclick='convertToAbility("${type}", ${index})' title="Конвертировать в способность"><svg class="flat-icon ability-ready-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z"/></svg> Способность</button>
                            `}
                        </div>
                    </div>
                </div>`;
            }

            div.innerHTML = content;

            // Добавляем свайпы для мобильных
            if (window.innerWidth <= 680) {
                let startX = 0;
                let currentX = 0;
                let startTime = 0;
                let isSwiping = false;

                div.addEventListener('touchstart', (e) => {
                    // Игнорируем тач на кнопках
                    if (e.target.closest('button')) return;

                    startX = e.touches[0].clientX;
                    currentX = startX;
                    startTime = Date.now();
                    isSwiping = false;
                });

                div.addEventListener('touchmove', (e) => {
                    // Игнорируем если начали на кнопке
                    if (e.target.closest('button')) return;

                    currentX = e.touches[0].clientX;
                    const diff = currentX - startX;

                    // Начинаем свайп только если сдвинули больше 10px
                    if (Math.abs(diff) > 10) {
                        isSwiping = true;
                        div.style.transition = 'none';
                        div.style.transform = `translateX(${diff}px)`;
                        e.preventDefault(); // Предотвращаем прокрутку страницы
                    }
                });

                div.addEventListener('touchend', () => {
                    if (!isSwiping) {
                        // Это был тап, а не свайп - ничего не делаем
                        div.style.transform = '';
                        return;
                    }

                    const diff = currentX - startX;
                    const duration = Date.now() - startTime;
                    div.style.transition = 'transform 0.3s ease';

                    if (diff < -100 && duration < 500) {
                        // Свайп влево - удалить
                        div.style.transform = 'translateX(-100%)';
                        setTimeout(() => {
                            if (confirm(`Удалить "${item.name}"?`)) {
                                deleteItem(type, index);
                            } else {
                                div.style.transform = '';
                            }
                        }, 300);
                    } else if (diff > 100 && duration < 500) {
                        // Свайп вправо - добавить +1
                        changeItemCount(type, index, 1);
                        div.style.transform = '';
                    } else {
                        div.style.transform = '';
                    }

                    isSwiping = false;
                });
            }

            block.appendChild(div);
        });

        if (!items.length) {
            const emptyHint = document.createElement('div');
            emptyHint.className = 'inventory-empty-dropzone';
            emptyHint.textContent = 'Пусто · перетащите сюда предмет';
            block.appendChild(emptyHint);
        }
        container.appendChild(block);
    });

    if (typeof renderWeaponAttacks === 'function') renderWeaponAttacks();
}

// === ДЕНЬГИ ===
function renderMoney() {
    const moneyKey = `${activeCharacterId}-money`;
    const money = JSON.parse(localStorage.getItem(moneyKey)) || character.money || { platinum: 0, gold: 0, silver: 0, copper: 0 };

    document.getElementById('money-platinum').textContent = money.platinum || 0;
    document.getElementById('money-gold').textContent = money.gold || 0;
    document.getElementById('money-silver').textContent = money.silver || 0;
    document.getElementById('money-copper').textContent = money.copper || 0;
}

window.editMoney = function(type) {
    const moneyKey = `${activeCharacterId}-money`;
    const money = JSON.parse(localStorage.getItem(moneyKey)) || character.money || { platinum: 0, gold: 0, silver: 0, copper: 0 };

    const labels = {
        platinum: 'платины (пм)',
        gold: 'золота (зм)',
        silver: 'серебра (см)',
        copper: 'меди (мм)'
    };

    const currentValue = money[type] || 0;
    const newValue = prompt(`Введите количество ${labels[type]}:`, currentValue);

    if (newValue === null) return; // Отмена

    const parsedValue = parseInt(newValue);
    if (isNaN(parsedValue) || parsedValue < 0) {
        alert('Введите корректное число (0 или больше)');
        return;
    }

    money[type] = parsedValue;
    localStorage.setItem(moneyKey, JSON.stringify(money));
    renderMoney();
};

let moneyModalMode = 'add'; // 'add' или 'subtract'

window.openMoneyModal = function(mode = 'add') {
    moneyModalMode = mode;

    const moneyKey = `${activeCharacterId}-money`;
    const money = JSON.parse(localStorage.getItem(moneyKey)) || character.money || { platinum: 0, gold: 0, silver: 0, copper: 0 };

    // Меняем заголовок в зависимости от режима
    document.getElementById('money-modal-title').textContent = mode === 'add' ? 'Добавить' : 'Потратить';

    // Меняем текст кнопок в зависимости от режима
    const buttonText = mode === 'add' ? '+' : '−';
    document.getElementById('btn-platinum').textContent = buttonText;
    document.getElementById('btn-gold').textContent = buttonText;
    document.getElementById('btn-silver').textContent = buttonText;
    document.getElementById('btn-copper').textContent = buttonText;

    // Отображаем текущие значения
    document.getElementById('modal-platinum-current').textContent = money.platinum || 0;
    document.getElementById('modal-gold-current').textContent = money.gold || 0;
    document.getElementById('modal-silver-current').textContent = money.silver || 0;
    document.getElementById('modal-copper-current').textContent = money.copper || 0;

    // Очищаем поля ввода
    document.getElementById('modal-platinum-input').value = '';
    document.getElementById('modal-gold-input').value = '';
    document.getElementById('modal-silver-input').value = '';
    document.getElementById('modal-copper-input').value = '';

    document.getElementById('money-modal').classList.add('active');
};

window.closeMoneyModal = function() {
    document.getElementById('money-modal').classList.remove('active');
};

window.adjustMoneyModal = function(type, delta) {
    const input = document.getElementById(`modal-${type}-input`);
    const currentValue = parseInt(input.value) || 0;
    input.value = Math.max(0, currentValue + delta);
};

window.saveMoneyModal = function() {
    const moneyKey = `${activeCharacterId}-money`;
    const money = JSON.parse(localStorage.getItem(moneyKey)) || character.money || { platinum: 0, gold: 0, silver: 0, copper: 0 };

    // Получаем значения из полей ввода
    const platinumChange = parseInt(document.getElementById('modal-platinum-input').value) || 0;
    const goldChange = parseInt(document.getElementById('modal-gold-input').value) || 0;
    const silverChange = parseInt(document.getElementById('modal-silver-input').value) || 0;
    const copperChange = parseInt(document.getElementById('modal-copper-input').value) || 0;

    if (moneyModalMode === 'add') {
        // Режим добавления
        let copper = Math.max(0, (money.copper || 0) + copperChange);
        let silver = Math.max(0, (money.silver || 0) + silverChange);
        let gold = Math.max(0, (money.gold || 0) + goldChange);
        let platinum = Math.max(0, (money.platinum || 0) + platinumChange);

        // Конвертация: 10 медных = 1 серебро
        if (copper >= 10) {
            const copperToSilver = Math.floor(copper / 10);
            silver += copperToSilver;
            copper = copper % 10;
        }

        // Конвертация: 10 серебра = 1 золото
        if (silver >= 10) {
            const silverToGold = Math.floor(silver / 10);
            gold += silverToGold;
            silver = silver % 10;
        }

        // Конвертация: 10 золота = 1 платина
        if (gold >= 10) {
            const goldToPlatinum = Math.floor(gold / 10);
            platinum += goldToPlatinum;
            gold = gold % 10;
        }

        money.platinum = platinum;
        money.gold = gold;
        money.silver = silver;
        money.copper = copper;
    } else {
        // Режим вычитания с автоматической конвертацией
        // Переводим всё в медь (1 платина = 1000 медных, 1 золото = 100 медных, 1 серебро = 10 медных)
        let totalCopper = (money.platinum || 0) * 1000 + (money.gold || 0) * 100 + (money.silver || 0) * 10 + (money.copper || 0);
        const spendCopper = platinumChange * 1000 + goldChange * 100 + silverChange * 10 + copperChange;

        // Проверяем, достаточно ли денег
        if (totalCopper < spendCopper) {
            alert('Недостаточно денег!');
            return;
        }

        // Вычитаем
        totalCopper -= spendCopper;

        // Конвертируем обратно
        money.platinum = Math.floor(totalCopper / 1000);
        totalCopper = totalCopper % 1000;
        money.gold = Math.floor(totalCopper / 100);
        totalCopper = totalCopper % 100;
        money.silver = Math.floor(totalCopper / 10);
        money.copper = totalCopper % 10;
    }

    localStorage.setItem(moneyKey, JSON.stringify(money));
    renderMoney();
    closeMoneyModal();
};

// Переменная для отслеживания режима редактирования
let editingItem = null;

function toggleAddItemForm() {
    const form = document.getElementById('add-item-form');
    const isVisible = form.style.display !== 'none';

    if (isVisible) {
        form.style.display = 'none';
        editingItem = null;
        document.getElementById('item-name-input').value = '';
        document.getElementById('item-detail-input').value = '';
        document.getElementById('item-count-input').value = '1';
        document.getElementById('item-equipped-input').checked = false;
        document.getElementById('item-learnable-input').checked = false;
        document.getElementById('learnable-fields').style.display = 'none';
        // Очищаем поля награды
        document.getElementById('item-reward-name-input').value = '';
        document.getElementById('item-reward-desc-input').value = '';
        document.getElementById('item-reward-uses-input').value = '1';
        document.getElementById('item-reward-recharge-input').value = 'long';
    } else {
        form.style.display = 'block';
        document.getElementById('item-name-input').focus();
    }
}

function toggleLearnableFields() {
    const isChecked = document.getElementById('item-learnable-input').checked;
    document.getElementById('learnable-fields').style.display = isChecked ? 'block' : 'none';
}

function editItem(type, index) {
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    const item = inventory[type][index];

    if (!item) return;

    // Сохраняем информацию о редактируемом предмете
    editingItem = { type, index };

    // Заполняем форму
    document.getElementById('item-name-input').value = item.name;
    document.getElementById('item-type-input').value = type;
    document.getElementById('item-detail-input').value = item.detail || '';
    document.getElementById('item-count-input').value = item.count || 1;
    document.getElementById('item-equipped-input').checked = item.equipped || false;
    document.getElementById('item-learnable-input').checked = item.learnable || false;

    if (item.learnable) {
        document.getElementById('learnable-fields').style.display = 'block';
        document.getElementById('item-target-input').value = item.target || 50;
        document.getElementById('item-dice-input').value = item.dice || '1d4';
        document.getElementById('item-ability-input').value = item.ability || 'int';

        // Заполняем поля награды, если они есть
        if (item.reward) {
            document.getElementById('item-reward-name-input').value = item.reward.name || '';
            document.getElementById('item-reward-desc-input').value = item.reward.description || '';
            document.getElementById('item-reward-uses-input').value = item.reward.uses || 1;
            document.getElementById('item-reward-recharge-input').value = item.reward.recharge || 'long';
        } else {
            // Очищаем поля
            document.getElementById('item-reward-name-input').value = '';
            document.getElementById('item-reward-desc-input').value = '';
            document.getElementById('item-reward-uses-input').value = '1';
            document.getElementById('item-reward-recharge-input').value = 'long';
        }
    }

    // Открываем форму
    document.getElementById('add-item-form').style.display = 'block';
    document.getElementById('item-name-input').focus();
}

function addInventoryItem() {
    const name = document.getElementById('item-name-input').value.trim();
    const type = document.getElementById('item-type-input').value;
    const detail = document.getElementById('item-detail-input').value.trim();
    const count = parseInt(document.getElementById('item-count-input').value) || 1;
    const equipped = document.getElementById('item-equipped-input').checked;
    const learnable = document.getElementById('item-learnable-input').checked;

    if (!name) {
        const msg = 'Введите название предмета';
        alert(msg);
        return;
    }

    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    if (!inventory[type]) inventory[type] = [];

    const item = { name, detail, count, equipped };

    // Если можно изучать - добавляем параметры
    if (learnable) {
        item.learnable = true;
        item.target = parseInt(document.getElementById('item-target-input').value) || 50;
        item.dice = document.getElementById('item-dice-input').value;
        item.ability = document.getElementById('item-ability-input').value;

        // Сохраняем данные о будущей способности, если указаны
        const rewardName = document.getElementById('item-reward-name-input').value.trim();
        const rewardDesc = document.getElementById('item-reward-desc-input').value.trim();

        if (rewardName || rewardDesc) {
            item.reward = {
                name: rewardName || `Мастерство: ${name}`,
                description: rewardDesc || 'Способность не описана',
                uses: parseInt(document.getElementById('item-reward-uses-input').value) || 1,
                recharge: document.getElementById('item-reward-recharge-input').value || 'long'
            };
        }

        // Если редактируем - сохраняем прогресс
        if (editingItem && editingItem.type === type) {
            const oldItem = inventory[editingItem.type][editingItem.index];
            item.progress = oldItem.progress || 0;
        } else {
            item.progress = 0;
        }
    }

    // Если редактируем - заменяем, иначе добавляем
    if (editingItem) {
        // Удаляем старый предмет
        inventory[editingItem.type].splice(editingItem.index, 1);
        // Добавляем обновлённый в новую категорию
        inventory[type].push(item);
    } else {
        inventory[type].push(item);
    }

    localStorage.setItem(inventoryKey, JSON.stringify(inventory));

    renderInventory();
    toggleAddItemForm();
}

function changeItemCount(type, index, delta) {
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();

    if (!inventory[type][index]) return;

    const newCount = inventory[type][index].count + delta;

    // Если количество становится 0, удаляем предмет
    if (newCount <= 0) {
        const confirmMsg = appSettings.language === 'en'
            ? 'Remove this item completely?'
            : 'Удалить предмет полностью?';

        if (confirm(confirmMsg)) {
            inventory[type].splice(index, 1);
        } else {
            return;
        }
    } else {
        inventory[type][index].count = newCount;
    }

    localStorage.setItem(inventoryKey, JSON.stringify(inventory));
    renderInventory();
}

function deleteItem(type, index) {
    const confirmMsg = appSettings.language === 'en'
        ? 'Delete this item?'
        : 'Удалить предмет?';

    if (!confirm(confirmMsg)) return;

    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    inventory[type].splice(index, 1);
    localStorage.setItem(inventoryKey, JSON.stringify(inventory));
    renderInventory();
}

// Инициализация
function unifyUiPictograms(root = document.body) {
    const iconParents = 'h1, h2, h3, h4, h5, h6, button, .item-category, .item-name, .equipped-badge, .learnable-badge, .condition-name, .modal-note';
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(node => {
        const parent = node.parentElement;
        if (!parent || parent.closest('.ui-flat-glyph, svg, input, textarea, select, option') || !parent.closest(iconParents)) return;
        const parts = node.textContent.split(/(\p{Extended_Pictographic}(?:\uFE0F)?)/gu);
        if (parts.length < 2) return;
        const fragment = document.createDocumentFragment();
        parts.forEach(part => {
            if (/^\p{Extended_Pictographic}(?:\uFE0F)?$/u.test(part)) {
                const icon = document.createElement('span');
                icon.className = 'ui-flat-glyph';
                icon.setAttribute('aria-hidden', 'true');
                icon.textContent = part;
                fragment.appendChild(icon);
            } else if (part) {
                fragment.appendChild(document.createTextNode(part));
            }
        });
        node.replaceWith(fragment);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('🎲 Интерактивный лист персонажа загружен!');

    const mobileHeader = document.querySelector('.header');
    if (mobileHeader && typeof ResizeObserver !== 'undefined') {
        const syncMobileHeaderHeight = () => {
            document.documentElement.style.setProperty('--mobile-header-height', `${Math.ceil(mobileHeader.getBoundingClientRect().height)}px`);
            fitMobileCharacterName();
        };
        new ResizeObserver(syncMobileHeaderHeight).observe(mobileHeader);
        syncMobileHeaderHeight();
    }

    // Принудительно закрываем все модальные окна при загрузке
    const modals = document.querySelectorAll('.modal');
    console.log('📦 Найдено модальных окон:', modals.length);
    modals.forEach(modal => {
        modal.classList.remove('active');
        console.log('  - Модальное окно закрыто:', modal.id);
    });

    // Загружаем настройки приложения
    loadAppSettings();

    // Загружаем персонажей
    loadCharacters();

    // Устанавливаем имя персонажа
    const nameDisplay = document.getElementById('character-name-display');
    if (nameDisplay) {
        nameDisplay.textContent = character.name;
    }
    const editionTag = document.getElementById('character-edition-display');
    if (editionTag) editionTag.textContent = `5e · ${character.edition || '2014'}`;

    // Загружаем хиты текущего персонажа
    const savedHP = localStorage.getItem(`${activeCharacterId}-hp`);
    const currentHP = savedHP ? parseInt(savedHP) : character.hpMax;
    const hpDisplay = document.getElementById('hp-current-display');
    if (hpDisplay) {
        hpDisplay.textContent = currentHP;
    }

    // Обновляем все расчеты
    updateAllCalculations();

    // Рендерим инвентарь и обучение
    renderInventory();
    renderMoney();
    renderTraining();
    renderLearnedAbilities();

    // Явно рендерим атаки
    console.log('🎯 Явный вызов renderWeaponAttacks');
    renderWeaponAttacks();

    // Загружаем вдохновение, истощение и состояния
    loadInspiration();
    updateExhaustionDisplay();
    loadConditions();

    // Рендерим события
    renderEvents();

    // Переключение вкладок
    applyTabOrder();
    applyNotesModuleOrder();
    setupLayoutDragAndDrop();
    const tabs = document.querySelectorAll('.tab');
    console.log('📑 Найдено вкладок:', tabs.length);
    console.log('📄 Найдено секций контента:', document.querySelectorAll('.tab-content').length);

    tabs.forEach((tab, index) => {
        console.log(`  - Вкладка ${index + 1}: ${tab.getAttribute('data-tab')}`);
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');
            console.log('✅ Клик на вкладку:', targetTab);
            setActiveTab(targetTab);
        });
    });

    // Восстанавливаем вкладку
    const savedTab = localStorage.getItem('activeTab');
    const firstVisibleTab = [...tabs].find(tab => !tab.hidden);
    const savedTabButton = savedTab ? document.querySelector(`.tabs .tab[data-tab="${savedTab}"]`) : null;
    setActiveTab(savedTabButton && !savedTabButton.hidden ? savedTab : firstVisibleTab?.dataset.tab);

    // Слоты заклинаний
    document.querySelectorAll('.spell-slot-check').forEach((slot, index) => {
        const savedState = localStorage.getItem(`spell-slot-${index}`);
        if (savedState === 'checked') slot.checked = true;

        slot.addEventListener('change', () => {
            localStorage.setItem(`spell-slot-${index}`, slot.checked ? 'checked' : 'unchecked');
        });
    });

    console.log('✅ Инициализация завершена успешно!');
    unifyUiPictograms();
    const pictogramObserver = new MutationObserver(records => {
        records.forEach(record => record.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE) unifyUiPictograms(node);
            else if (node.nodeType === Node.TEXT_NODE && node.parentElement) unifyUiPictograms(node.parentElement);
        }));
    });
    pictogramObserver.observe(document.body, { childList: true, subtree: true });
});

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

// Конструктор персонажа
// === МАСТЕР СОЗДАНИЯ ПЕРСОНАЖА ===
let currentWizardStep = 1;
let selectedClass = null;
let wizardSelectedClassSkills = new Set();
let wizardEquipmentTouched = false;
let wizardManualCombatStats = false;
let wizardEdition = '2014';
let wizardRuleEquipmentSelections = [];

const RULES_2024_RU = { barbarian: 'Варвар', bard: 'Бард', cleric: 'Жрец', druid: 'Друид', fighter: 'Воин', monk: 'Монах', paladin: 'Паладин', ranger: 'Следопыт', rogue: 'Плут', sorcerer: 'Чародей', warlock: 'Колдун', wizard: 'Волшебник', dwarf: 'Дварф', elf: 'Эльф', halfling: 'Полурослик', human: 'Человек', dragonborn: 'Драконорождённый', gnome: 'Гном', goliath: 'Голиаф', orc: 'Орк', tiefling: 'Тифлинг', acolyte: 'Послушник', criminal: 'Преступник', sage: 'Мудрец', soldier: 'Солдат' };
const RULES_2024_SKILLS_RU = Object.fromEntries(Object.entries({ 'Акробатика':'Acrobatics','Атлетика':'Athletics','Внимательность':'Perception','Выживание':'Survival','Выступление':'Performance','Запугивание':'Intimidation','История':'History','Ловкость рук':'Sleight of Hand','Магия':'Arcana','Медицина':'Medicine','Обман':'Deception','Природа':'Nature','Проницательность':'Insight','Расследование':'Investigation','Религия':'Religion','Скрытность':'Stealth','Убеждение':'Persuasion','Уход за животными':'Animal Handling' }).map(([ru,en]) => [en,ru]));
function rules2024Backgrounds() {
    return Object.fromEntries(RULES_2024.backgrounds.map(bg => [bg.index, {
        name: RULES_2024_RU[bg.index] || bg.name, description: `${bg.name} • Черта: ${bg.feat.name}`,
        skillProficiencies: bg.proficiencies.filter(p => p.index.startsWith('skill-')).map(p => RULES_2024_SKILLS_RU[p.index.replace(/^skill-/, '')] || p.name.replace(/^(?:Skill|Навык):\s*/,'')),
        toolProficiencies: bg.proficiencies.filter(p => p.index.startsWith('tool-')).map(p => p.name.replace(/^(?:Tool|Инструмент):\s*/i,'')), languages: 0,
        equipment: [bg.equipment_options?.[0]?.desc || 'Выберите стартовое снаряжение по правилам предыстории'], feature: { name: bg.feat.name, description: RULES_2024.feats.find(f => f.index === bg.feat.index)?.description || `Черта происхождения SRD 2024: ${bg.feat.name}` }, abilityScores: bg.ability_scores.map(a => a.index), feat: bg.feat.index
    }]));
}
function rules2024Species() {
    return Object.fromEntries(RULES_2024.species.map(sp => [sp.index, {
        name: RULES_2024_RU[sp.index] || sp.name, description: `${sp.name} • Вид SRD 2024`, abilityBonus: {}, speed: sp.speed, size: sp.size,
        languages: ['Общий'], features: sp.traits.map(t => ({ name: t.name, description: RULES_2024.traits.find(rule => rule.index === t.index)?.description || 'Особенность вида из SRD 2024' })), subraces: null
    }]));
}
function getWizardBackgrounds() { return wizardEdition === '2024' ? rules2024Backgrounds() : backgrounds; }
function getWizardRaces() { return wizardEdition === '2024' ? rules2024Species() : races; }
function getWizardSkillOptions(classKey) {
    if (wizardEdition !== '2024') return CLASS_SKILL_OPTIONS[classKey] || [];
    const data = RULES_2024.classes.find(c => c.index === classKey);
    const choice = data?.proficiency_choices?.find(c => c.type === 'proficiencies' && /skill|навык/i.test(c.desc || ''));
    return choice?.from?.options?.map(o => (o.item?.index || o.index || '').replace(/^skill-/, '')).filter(Boolean) || CLASS_SKILL_OPTIONS[classKey] || [];
}
function getWizardSkillCount(classKey) {
    if (wizardEdition !== '2024') return classData[classKey]?.skillsCount || 2;
    const data = RULES_2024.classes.find(c => c.index === classKey);
    return data?.proficiency_choices?.find(c => c.type === 'proficiencies' && /skill|навык/i.test(c.desc || ''))?.choose || 2;
}
function parseStartingSpellEntries() {
    return (document.getElementById('starting-spells')?.value || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean).map(line => {
        const match = line.match(/^\s*([01])\s*[:—-]\s*(.+)$/);
        return { level: match ? Number(match[1]) : 1, name: (match ? match[2] : line).trim() };
    });
}
function renderStartingSpellOptions() {
    const results = document.getElementById('spell-catalog-results');
    const filter = document.getElementById('spell-level-filter');
    if (!results || !filter) return;
    const list = SPELLS_CATALOG[wizardEdition]?.[selectedClass] || [];
    const level = Number(filter.value);
    const spellcastingStartsAtLevelTwo = wizardEdition === '2014' && ['paladin', 'ranger'].includes(selectedClass);
    const chosen = parseStartingSpellEntries();
    const currentCount = chosen.filter(spell => spell.level === level).length;
    const maxCount = selectedClass === 'wizard' ? (level === 0 ? 3 : 6) : Infinity;
    const atLimit = currentCount >= maxCount;
    const selectedNames = new Set(chosen.map(spell => spell.name.toLocaleLowerCase('ru')));
    const query = document.getElementById('spell-search-input')?.value.trim().toLocaleLowerCase('ru') || '';
    const choices = list.filter(spell => !(spellcastingStartsAtLevelTwo && level > 0) && spell.level === level && !selectedNames.has(spell.name.toLocaleLowerCase('ru')) && spell.name.toLocaleLowerCase('ru').includes(query));
    const counter = document.getElementById('spell-choice-count');
    if (counter) counter.textContent = selectedClass === 'wizard'
        ? `Волшебник: заговоры ${chosen.filter(s => s.level === 0).length}/3 · заклинания в книге ${chosen.filter(s => s.level === 1).length}/6`
        : `Добавлено: ${chosen.length}`;
    results.innerHTML = '';
    if (atLimit) {
        results.textContent = `Лимит выбранных заклинаний этого уровня: ${maxCount}.`;
        return;
    }
    choices.slice(0, 10).forEach(spell => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'spell-catalog-option';
        button.setAttribute('role', 'option');
        button.textContent = `${spell.name}  +`;
        button.addEventListener('click', () => addStartingSpell(spell.name, spell.level));
        results.appendChild(button);
    });
    if (!choices.length) results.textContent = query ? 'Ничего не найдено.' : 'Нет доступных заклинаний этого уровня для выбранного класса.';
    else if (choices.length > 10) {
        const more = document.createElement('p');
        more.className = 'spell-results-more';
        more.textContent = `Показаны первые 10 из ${choices.length}. Уточните поиск.`;
        results.appendChild(more);
    }
}
function addStartingSpell(name, level) {
    const textarea = document.getElementById('starting-spells');
    if (!name || !textarea) return;
    const lines = textarea.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    if (selectedClass === 'wizard') {
        const count = parseStartingSpellEntries().filter(spell => spell.level === level).length;
        const max = level === 0 ? 3 : 6;
        if (count >= max) return;
    }
    lines.push(`${level}: ${name}`);
    textarea.value = lines.join('\n');
    renderStartingSpellOptions();
}
function describeEquipmentOption(option) {
    if (!option) return '';
    if (option.option_type === 'multiple') return (option.items || []).map(describeEquipmentOption).filter(Boolean).join(', ');
    if (option.option_type === 'counted_reference') return `${option.count || 1} ${option.of?.name || 'Предмет'}`;
    if (option.option_type === 'reference') return option.item?.name || 'Предмет';
    if (option.option_type === 'money') return `${option.count} ${(option.unit || 'ЗМ').toUpperCase()}`;
    if (option.option_type === 'choice') return `Выбор: ${option.choice?.desc || 'см. список выбора'}`;
    if (option.of?.name) return `${option.count || 1} ${option.of.name}`;
    return option.item?.name || '';
}
function flattenEquipmentOption(option) {
    if (!option) return [];
    if (option.option_type === 'multiple') return (option.items || []).flatMap(flattenEquipmentOption);
    if (option.option_type === 'counted_reference') return [`${option.count || 1} ${option.of?.name || 'Предмет'}`];
    if (option.option_type === 'reference') return [option.item?.name || 'Предмет'];
    if (option.option_type === 'money') return [`${option.count} ${option.unit || 'ЗМ'}`];
    if (option.option_type === 'choice') return flattenEquipmentOption(option.choice?.from?.options?.[0]);
    if (option.of?.name) return [`${option.count || 1} ${option.of.name}`];
    if (option.item?.name) return [option.item.name];
    return [];
}
function getWizardEquipmentGroups() {
    if (wizardEdition !== '2024') return [];
    const cls = RULES_2024.classes.find(c => c.index === selectedClass);
    const bg = RULES_2024.backgrounds.find(x => x.index === document.getElementById('new-char-background').value);
    return [
        ...(cls?.starting_equipment_options || []).map((group, index) => ({ label: `Снаряжение класса ${classData[selectedClass]?.name || ''} · выбор ${index + 1}`, group })),
        ...(bg?.equipment_options || []).map((group, index) => ({ label: `Снаряжение предыстории · выбор ${index + 1}`, group }))
    ];
}
function updateRuleEquipmentText() {
    const groups = getWizardEquipmentGroups();
    const lines = groups.flatMap((entry, index) => flattenEquipmentOption(entry.group.from?.options?.[wizardRuleEquipmentSelections[index] || 0]));
    const textarea = document.getElementById('starting-equipment-text');
    if (textarea) textarea.value = lines.join('\n');
    wizardEquipmentTouched = false;
}
function renderRuleEquipmentChoices() {
    const container = document.getElementById('equipment-rule-choices');
    if (!container) return;
    const groups = getWizardEquipmentGroups();
    container.innerHTML = '';
    wizardRuleEquipmentSelections = groups.map(() => 0);
    groups.forEach((entry, groupIndex) => {
        const options = entry.group.from?.options || [];
        const field = document.createElement('label');
        field.className = 'equipment-rule-choice';
        field.innerHTML = `<span>${entry.label}</span><select class="form-input" aria-label="${entry.label}">${options.map((option, index) => `<option value="${index}">${String.fromCharCode(65 + index)}. ${describeEquipmentOption(option)}</option>`).join('')}</select>`;
        field.querySelector('select').addEventListener('change', event => {
            wizardRuleEquipmentSelections[groupIndex] = Number(event.target.value);
            updateRuleEquipmentText();
            wizardEquipmentTouched = true;
            updateWizardCombatStats();
        });
        container.appendChild(field);
    });
    container.style.display = groups.length ? 'grid' : 'none';
    updateRuleEquipmentText();
}
const STARTING_WEAPON_DAMAGE = [
    [/greatsword|двуручн\w* меч|двуруч\w* меч/, '2к6 рубящий'], [/greataxe|секир\w*|двуручн\w* топор/, '1к12 рубящий'],
    [/heavy crossbow|тяж[её]л\w* арбалет/, '1к10 колющий'], [/longbow|длинн\w* лук/, '1к8 колющий'], [/shortbow|коротк\w* лук/, '1к6 колющий'],
    [/hand crossbow|ручн\w* арбалет/, '1к6 колющий'], [/light crossbow|л[её]гк\w* арбалет|арбалет/, '1к8 колющий'],
    [/longsword|длинн\w* меч/, '1к8 рубящий'], [/shortsword|коротк\w* меч/, '1к6 колющий'], [/rapier|рапир\w*/, '1к8 колющий'],
    [/scimitar|скимитар/, '1к6 рубящий'], [/battleaxe|боев\w* топор/, '1к8 рубящий'], [/handaxe|ручн\w* топор/, '1к6 рубящий'],
    [/warhammer|боев\w* молот|молот/, '1к8 дробящий'], [/maul|молот\w* двуруч|кувалд/, '2к6 дробящий'], [/mace|булав\w*/, '1к6 дробящий'],
    [/quarterstaff|боев\w* посох|посох/, '1к6 дробящий'], [/spear|коп[ьё]?[её]|метательн\w* коп/, '1к6 колющий'], [/javelin/, '1к6 колющий'],
    [/dagger|кинжал/, '1к4 колющий'], [/greatclub|тяж[её]л\w* дубин/, '1к8 дробящий'], [/club|дубинк/, '1к4 дробящий'],
    [/light hammer|л[её]гк\w* молот/, '1к4 дробящий'], [/sickle|серп/, '1к4 рубящий'], [/dart|дротик/, '1к4 колющий'],
    [/sling|пращ/, '1к4 дробящий'], [/flail|цеп\w*|кистен/, '1к8 дробящий'], [/glaive|глеф/, '1к10 рубящий'],
    [/halberd|алебард/, '1к10 рубящий'], [/pike|пик\w*/, '1к10 колющий'], [/trident|трезуб/, '1к6 колющий'],
    [/morningstar|моргенштерн/, '1к8 колющий'], [/war pick|боев\w* кирк/, '1к8 колющий'], [/whip|кнут/, '1к4 рубящий'],
    [/unarmed|безоружн/, '1 + модификатор Силы дробящий']
];
function getStartingWeaponDamage(itemName) {
    const rule = STARTING_WEAPON_DAMAGE.find(([pattern]) => pattern.test(itemName.toLocaleLowerCase('ru')));
    return rule ? `Урон: ${rule[1]}` : '';
}
function changeWizardEdition() {
    wizardEdition = document.getElementById('new-char-edition').value;
    const hint = document.getElementById('edition-rules-hint');
    if (hint) hint.textContent = wizardEdition === '2024'
        ? 'SRD 2024: классы, виды и 4 предыстории из базовых правил. Бонусы характеристик выбираются от предыстории.'
        : 'Каталоги и расчёты соответствуют редакции 2014 года.';
    document.getElementById('new-char-race').value = '';
    document.getElementById('new-char-background').value = '';
    wizardSelectedClassSkills = new Set();
    loadRaces(); loadBackgrounds(); renderClassCards();
    if (selectedClass) selectClass(selectedClass);
    document.getElementById('background-ability-choice').innerHTML = '';
    updateSubraceOptions(); updateBackgroundInfo();
}

const CLASS_SKILL_OPTIONS = {
    barbarian: ['Athletics', 'Animal Handling', 'Intimidation', 'Nature', 'Perception', 'Survival'],
    bard: ['Acrobatics', 'Animal Handling', 'Arcana', 'Athletics', 'Deception', 'History', 'Insight', 'Intimidation', 'Investigation', 'Medicine', 'Nature', 'Perception', 'Performance', 'Persuasion', 'Religion', 'Sleight of Hand', 'Stealth', 'Survival'],
    cleric: ['History', 'Insight', 'Medicine', 'Persuasion', 'Religion'],
    druid: ['Animal Handling', 'Arcana', 'Insight', 'Medicine', 'Nature', 'Perception', 'Religion', 'Survival'],
    fighter: ['Acrobatics', 'Animal Handling', 'Athletics', 'History', 'Insight', 'Intimidation', 'Perception', 'Survival'],
    monk: ['Acrobatics', 'Athletics', 'History', 'Insight', 'Religion', 'Stealth'],
    paladin: ['Athletics', 'Insight', 'Intimidation', 'Medicine', 'Persuasion', 'Religion'],
    ranger: ['Animal Handling', 'Athletics', 'Insight', 'Investigation', 'Nature', 'Perception', 'Stealth', 'Survival'],
    rogue: ['Acrobatics', 'Athletics', 'Deception', 'Insight', 'Intimidation', 'Investigation', 'Perception', 'Performance', 'Persuasion', 'Sleight of Hand', 'Stealth'],
    sorcerer: ['Arcana', 'Deception', 'Insight', 'Intimidation', 'Persuasion', 'Religion'],
    warlock: ['Arcana', 'Deception', 'History', 'Intimidation', 'Investigation', 'Nature', 'Religion'],
    wizard: ['Arcana', 'History', 'Insight', 'Investigation', 'Medicine', 'Religion']
};
const CLASS_STARTING_GEAR = {
    barbarian: ['Секира', '2 ручных топора', 'Набор исследователя подземелий', '4 дротика'],
    bard: ['Рапира', 'Набор дипломата', 'Музыкальный инструмент', 'Кожаная броня', 'Кинжал'],
    cleric: ['Булава', 'Чешуйчатый доспех', 'Лёгкий арбалет и 20 болтов', 'Набор священника', 'Щит', 'Священный символ'],
    druid: ['Деревянный щит', 'Скимитар', 'Набор исследователя подземелий', 'Кожаная броня', 'Друидический фокус'],
    fighter: ['Кольчуга', 'Воинское оружие', 'Щит', 'Лёгкий арбалет и 20 болтов', 'Набор исследователя подземелий'],
    monk: ['Короткий меч', 'Набор исследователя подземелий', '10 дротиков'],
    paladin: ['Воинское оружие', 'Щит', '5 копий', 'Набор священника', 'Кольчуга', 'Священный символ'],
    ranger: ['Чешуйчатый доспех', '2 коротких меча', 'Набор исследователя подземелий', 'Длинный лук и 20 стрел'],
    rogue: ['Рапира', 'Короткий лук и 20 стрел', 'Набор взломщика', 'Кожаная броня', '2 кинжала', 'Воровские инструменты'],
    sorcerer: ['Лёгкий арбалет и 20 болтов', 'Мешочек с компонентами', 'Набор исследователя подземелий', '2 кинжала'],
    warlock: ['Лёгкий арбалет и 20 болтов', 'Мешочек с компонентами', 'Набор учёного', 'Кожаная броня', 'Простое оружие', '2 кинжала'],
    wizard: ['Боевой посох', 'Мешочек с компонентами', 'Набор учёного', 'Книга заклинаний']
};
const SKILL_LABELS_EN = {
    'Акробатика':'Acrobatics','Атлетика':'Athletics','Внимательность':'Perception','Выживание':'Survival','Выступление':'Performance',
    'Запугивание':'Intimidation','История':'History','Ловкость рук':'Sleight of Hand','Магия':'Arcana','Медицина':'Medicine',
    'Обман':'Deception','Природа':'Nature','Проницательность':'Insight','Расследование':'Investigation','Религия':'Religion',
    'Скрытность':'Stealth','Убеждение':'Persuasion','Уход за животными':'Animal Handling'
};

function renderClassSkillOptions() {
    const container = document.getElementById('class-skill-options');
    if (!container || !selectedClass) return;
    const count = getWizardSkillCount(selectedClass);
    const eligible = getWizardSkillOptions(selectedClass);
    const backgroundSkills = getWizardBackgrounds()[document.getElementById('new-char-background').value]?.skillProficiencies || [];
    const backgroundSet = new Set(backgroundSkills);
    [...wizardSelectedClassSkills].forEach(skill => { if (!eligible.includes(SKILL_LABELS_EN[skill])) wizardSelectedClassSkills.delete(skill); });
    const hint = document.getElementById('skill-choice-hint');
    if (hint) hint.textContent = `Выберите ${count} навыка класса. Навыки предыстории добавляются автоматически${backgroundSkills.length ? `: ${backgroundSkills.join(', ')}` : ''}.`;
    container.innerHTML = skills.filter(s => eligible.includes(SKILL_LABELS_EN[s.name]) && !backgroundSet.has(s.name)).map(skill => `
        <label class="class-skill-option"><input type="checkbox" value="${skill.name}" ${wizardSelectedClassSkills.has(skill.name) ? 'checked' : ''} onchange="toggleClassSkill(this)"><span>${skill.name}</span><small>${abilityShort[skill.ability]}</small></label>
    `).join('');
}

function toggleClassSkill(input) {
    if (input.checked) {
        const max = getWizardSkillCount(selectedClass);
        if (wizardSelectedClassSkills.size >= max) { input.checked = false; return; }
        wizardSelectedClassSkills.add(input.value);
    } else wizardSelectedClassSkills.delete(input.value);
}

function updateWizardCombatStats() {
    if (wizardManualCombatStats || !selectedClass || !classData[selectedClass]) return;
    const con = parseInt(document.getElementById('new-con').value) || 8;
    const dex = parseInt(document.getElementById('new-dex').value) || 8;
    const wizardRaces = getWizardRaces();
    let conBonus = (wizardRaces[document.getElementById('new-char-race').value]?.abilityBonus?.con || 0) + (wizardRaces[document.getElementById('new-char-race').value]?.subraces?.[document.getElementById('new-char-subrace').value]?.abilityBonus?.con || 0);
    let dexBonus = (wizardRaces[document.getElementById('new-char-race').value]?.abilityBonus?.dex || 0) + (wizardRaces[document.getElementById('new-char-race').value]?.subraces?.[document.getElementById('new-char-subrace').value]?.abilityBonus?.dex || 0);
    if (wizardEdition === '2024') {
        const bg = getWizardBackgrounds()[document.getElementById('new-char-background').value];
        const ability2 = document.getElementById('background-ability-2')?.value || bg?.abilityScores?.[0];
        const ability1 = document.getElementById('background-ability-1')?.value || bg?.abilityScores?.[1];
        if (ability2 === 'con') conBonus += 2; if (ability1 === 'con' && ability1 !== ability2) conBonus++;
        if (ability2 === 'dex') dexBonus += 2; if (ability1 === 'dex' && ability1 !== ability2) dexBonus++;
    }
    const die = parseInt(classData[selectedClass].hitDie?.replace(/\D/g, '')) || 8;
    document.getElementById('new-hp-max').value = Math.max(1, die + calculateModifier(con + conBonus));
    const dexMod = calculateModifier(dex + dexBonus);
    const emptyInventory = document.querySelector('input[name="starting-equipment"]:checked')?.value === 'empty';
    const gear = emptyInventory ? '' : (document.getElementById('starting-equipment-text')?.value.toLowerCase() || '');
    let ac = 10 + dexMod;
    if (/кольчуг/.test(gear)) ac = 16;
    else if (/чешуйчат/.test(gear)) ac = 14 + Math.max(0, Math.min(2, dexMod));
    else if (/панцир|кирас/.test(gear)) ac = 14;
    else if (/кольчужн.*рубах|клепан.*кожан/.test(gear)) ac = 12 + dexMod;
    else if (/кожан.*брон/.test(gear)) ac = 11 + dexMod;
    else if (/шкурн.*брон/.test(gear)) ac = 12 + Math.max(0, Math.min(2, dexMod));
    else if (/стеган.*брон/.test(gear)) ac = 11 + dexMod;
    if (/щит/.test(gear)) ac += 2;
    document.getElementById('new-ac').value = Math.max(10, ac);
}

function toggleStartingEquipment() {
    const empty = document.querySelector('input[name="starting-equipment"]:checked')?.value === 'empty';
    const input = document.getElementById('starting-equipment-text');
    input.disabled = empty;
    document.querySelectorAll('#equipment-rule-choices select').forEach(select => { select.disabled = empty; });
}

function openCharacterCreator() {
    closeCharacterList();
    // Сброс формы
    document.getElementById('new-char-name').value = '';
    document.getElementById('new-char-edition').value = '2014';
    wizardEdition = '2014';
    document.getElementById('new-char-race').value = '';
    document.getElementById('new-char-class').value = '';
    document.getElementById('new-char-level').value = '1';
    document.getElementById('starting-equipment-text').value = '';
    document.getElementById('starting-spells').value = '';
    document.querySelector('input[name="starting-equipment"][value="selected"]').checked = true;
    wizardSelectedClassSkills = new Set();
    loadRaces(); loadBackgrounds();
    wizardEquipmentTouched = false;
    wizardManualCombatStats = false;
    toggleStartingEquipment();

    // Point Buy - все характеристики начинаются с 8
    document.getElementById('new-str').value = '8';
    document.getElementById('new-dex').value = '8';
    document.getElementById('new-con').value = '8';
    document.getElementById('new-int').value = '8';
    document.getElementById('new-wis').value = '8';
    document.getElementById('new-cha').value = '8';

    document.getElementById('new-ac').value = '10';
    document.getElementById('new-hp-max').value = '10';

    selectedClass = null;
    currentWizardStep = 1;

    resetStatsMode();

    // Отрисовать карточки классов
    renderClassCards();

    // Загрузить расы, происхождения и мировоззрения
    loadRaces();
    loadBackgrounds();
    loadAlignments();

    goToWizardStep(1);
    updateWizardProgress();
    calculatePointBuy();
    document.getElementById('character-creator-modal').classList.add('active');
}

function renderClassCards() {
    const grid = document.getElementById('class-grid');
    if (!grid) return;

    grid.innerHTML = '';

    // Проверяем, доступен ли classData
    if (typeof classData === 'undefined') {
        grid.innerHTML = '<p>Ошибка: данные классов не загружены</p>';
        return;
    }

    Object.keys(classData).forEach(classKey => {
        const classInfo = classData[classKey];

        const card = document.createElement('div');
        card.className = 'class-card';
        card.setAttribute('data-class', classKey);
        card.onclick = () => selectClass(classKey);

        const complexityClass = `complexity-${classInfo.complexity === 'низкая' ? 'low' : classInfo.complexity === 'средняя' ? 'medium' : 'high'}`;

        card.innerHTML = `
            <div class="class-card-header">
                <div class="class-name">${classInfo.name}</div>
                <div class="class-name-en">${classInfo.nameEn}</div>
            </div>
            <div class="class-hit-die">${classInfo.hitDie}</div>
            <div class="class-description">${classInfo.description}</div>
            <div class="class-stat">
                <span class="class-stat-icon">⭐</span>
                <span class="class-stat-label">Характеристика:</span>
            </div>
            <div class="class-stat-value">${classInfo.primaryStat}</div>
            <div class="class-complexity ${complexityClass}">
                <span class="complexity-dot"></span>
                <span>Сложность: ${classInfo.complexity}</span>
            </div>
        `;

        grid.appendChild(card);
    });
}

function selectClass(classKey) {
    selectedClass = classKey;
    document.getElementById('new-char-class').value = classKey;

    // Снять выделение со всех карточек
    document.querySelectorAll('.class-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Выделить выбранную карточку
    const selectedCard = document.querySelector(`.class-card[data-class="${classKey}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    renderClassSkillOptions();
    wizardManualCombatStats = false;
    updateWizardCombatStats();
}

// === РАСЫ, ПРОИСХОЖДЕНИЯ, МИРОВОЗЗРЕНИЯ ===

function loadRaces() {
    const raceSelect = document.getElementById('new-char-race');
    if (!raceSelect || typeof races === 'undefined') return;

    raceSelect.innerHTML = '<option value="">-- Выберите расу --</option>';

    const wizardRaces = getWizardRaces();
    Object.keys(wizardRaces).forEach(raceKey => {
        const race = wizardRaces[raceKey];
        const option = document.createElement('option');
        option.value = raceKey;
        option.textContent = race.name;
        raceSelect.appendChild(option);
    });
}

function updateSubraceOptions() {
    const raceKey = document.getElementById('new-char-race').value;
    const subraceContainer = document.getElementById('subrace-container');
    const subraceSelect = document.getElementById('new-char-subrace');
    const raceInfo = document.getElementById('race-info');
    wizardManualCombatStats = false;
    updateWizardCombatStats();

    const wizardRaces = getWizardRaces();
    if (!raceKey || !wizardRaces[raceKey]) {
        subraceContainer.style.display = 'none';
        raceInfo.innerHTML = '';
        return;
    }

    const race = wizardRaces[raceKey];

    // Показать родословные если есть
    if (race.subraces) {
        subraceContainer.style.display = 'block';
        subraceSelect.innerHTML = '<option value="">-- Выберите родословную --</option>';

        Object.keys(race.subraces).forEach(subraceKey => {
            const subrace = race.subraces[subraceKey];
            const option = document.createElement('option');
            option.value = subraceKey;
            option.textContent = subrace.name;
            subraceSelect.appendChild(option);
        });

        // Добавляем обработчик изменения родословной
        subraceSelect.onchange = updateSubraceInfo;
    } else {
        subraceContainer.style.display = 'none';
        subraceSelect.value = '';
    }

    // Показать информацию о расе
    let info = `
        <h4>${race.name}</h4>
        <p><em>${race.description}</em></p>
        <p><strong>Скорость:</strong> ${race.speed} фт • <strong>Размер:</strong> ${race.size}</p>
        <p><strong>Языки:</strong> ${race.languages.join(', ')}</p>
        ${wizardEdition === '2014' ? `<p><strong>Бонус к характеристикам:</strong> ${formatAbilityBonus(race.abilityBonus)}</p>` : '<p><strong>Бонус к характеристикам:</strong> задаётся предысторией, а не видом.</p>'}
        <p><strong>Особенности расы:</strong></p>
        <ul>
            ${race.features.map(f => `<li><strong>${f.name}:</strong> ${f.description}</li>`).join('')}
        </ul>
    `;

    raceInfo.innerHTML = info;
}

function updateSubraceInfo() {
    const raceKey = document.getElementById('new-char-race').value;
    const subraceKey = document.getElementById('new-char-subrace').value;
    const raceInfo = document.getElementById('race-info');

    if (!raceKey || !subraceKey || !getWizardRaces()[raceKey]) {
        // Показываем только расовую информацию
        updateSubraceOptions();
        return;
    }

    const race = getWizardRaces()[raceKey];
    const subrace = race.subraces[subraceKey];

    // Показать информацию о расе И родословной
    let info = `
        <h4>${race.name} — ${subrace.name}</h4>
        <p><em>${race.description}</em></p>
        <p><strong>Скорость:</strong> ${race.speed} фт • <strong>Размер:</strong> ${race.size}</p>
        <p><strong>Языки:</strong> ${race.languages.join(', ')}</p>
        <p><strong>Бонус к характеристикам:</strong> ${formatAbilityBonus(race.abilityBonus)}${subrace.abilityBonus ? ' + ' + formatAbilityBonus(subrace.abilityBonus) : ''}</p>
        <p><strong>Особенности расы:</strong></p>
        <ul>
            ${race.features.map(f => `<li><strong>${f.name}:</strong> ${f.description}</li>`).join('')}
        </ul>
        <p><strong>Особенности родословной (${subrace.name}):</strong></p>
        <ul>
            ${subrace.features.map(f => `<li><strong>${f.name}:</strong> ${f.description}</li>`).join('')}
        </ul>
    `;

    raceInfo.innerHTML = info;
}

function formatAbilityBonus(bonus) {
    const abilityNames = {
        str: 'Сила', dex: 'Ловкость', con: 'Телосложение',
        int: 'Интеллект', wis: 'Мудрость', cha: 'Харизма'
    };

    const parts = [];
    for (let key in bonus) {
        if (key === 'any') {
            parts.push(`+${bonus[key]} к любым ${bonus[key]} характеристикам на выбор`);
        } else {
            parts.push(`${abilityNames[key]} +${bonus[key]}`);
        }
    }
    return parts.join(', ');
}

function loadBackgrounds() {
    const backgroundSelect = document.getElementById('new-char-background');
    if (!backgroundSelect || typeof backgrounds === 'undefined') return;

    backgroundSelect.innerHTML = '<option value="">-- Выберите происхождение --</option>';

    const wizardBackgrounds = getWizardBackgrounds();
    Object.keys(wizardBackgrounds).forEach(bgKey => {
        const bg = wizardBackgrounds[bgKey];
        const option = document.createElement('option');
        option.value = bgKey;
        option.textContent = bg.name;
        backgroundSelect.appendChild(option);
    });
}

function updateBackgroundInfo() {
    const bgKey = document.getElementById('new-char-background').value;
    const bgInfo = document.getElementById('background-info');
    wizardEquipmentTouched = false;
    renderClassSkillOptions();

    const wizardBackgrounds = getWizardBackgrounds();
    if (!bgKey || !wizardBackgrounds[bgKey]) {
        bgInfo.innerHTML = '';
        document.getElementById('background-ability-choice').innerHTML = '';
        return;
    }

    const bg = wizardBackgrounds[bgKey];
    const abilityChoice = document.getElementById('background-ability-choice');
    if (wizardEdition === '2024') {
        const choices = bg.abilityScores.map(key => `<option value="${key}">${({str:'Сила',dex:'Ловкость',con:'Телосложение',int:'Интеллект',wis:'Мудрость',cha:'Харизма'})[key]}</option>`).join('');
        abilityChoice.innerHTML = `<p><strong>Бонусы предыстории:</strong> выберите одну характеристику для +2 и другую для +1.</p><label>+2 <select id="background-ability-2" class="form-input" onchange="updateWizardCombatStats()">${choices}</select></label><label>+1 <select id="background-ability-1" class="form-input" onchange="updateWizardCombatStats()">${choices}</select></label>`;
    } else abilityChoice.innerHTML = '';

    let info = `
        <h4>${bg.name}</h4>
        <p><em>${bg.description}</em></p>
        <p><strong>Владение навыками:</strong> ${bg.skillProficiencies.join(', ')}</p>
        ${bg.toolProficiencies.length > 0 ? `<p><strong>Владение инструментами:</strong> ${bg.toolProficiencies.join(', ')}</p>` : ''}
        ${bg.languages > 0 ? `<p><strong>Языки:</strong> ${bg.languages} на выбор</p>` : ''}
        <p><strong>Особенность — ${bg.feature.name}:</strong> ${bg.feature.description}</p>
        <p><strong>Снаряжение:</strong></p>
        <ul>
            ${bg.equipment.map(item => `<li>${item}</li>`).join('')}
        </ul>
    `;

    bgInfo.innerHTML = info;
}

function loadAlignments() {
    const alignmentSelect = document.getElementById('new-char-alignment');
    if (!alignmentSelect || typeof alignments === 'undefined') return;

    alignmentSelect.innerHTML = '<option value="">-- Выберите мировоззрение --</option>';

    Object.keys(alignments).forEach(alignKey => {
        const align = alignments[alignKey];
        const option = document.createElement('option');
        option.value = alignKey;
        option.textContent = `${align.name} (${align.short})`;
        alignmentSelect.appendChild(option);
    });

    // Добавляем обработчик изменения мировоззрения
    alignmentSelect.onchange = updateAlignmentInfo;
}

function updateAlignmentInfo() {
    const alignKey = document.getElementById('new-char-alignment').value;
    const alignInfo = document.getElementById('alignment-info');

    if (!alignKey || typeof alignments === 'undefined') {
        alignInfo.innerHTML = '';
        return;
    }

    const align = alignments[alignKey];

    let info = `
        <h4>Мировоззрение: ${align.name} (${align.short})</h4>
        <p><em>${align.description}</em></p>
        <p><strong>Что это значит:</strong></p>
        <p style="font-size: 0.8125rem;">${getAlignmentDetails(alignKey)}</p>
    `;

    alignInfo.innerHTML = info;
}

function getAlignmentDetails(alignKey) {
    const details = {
        'lg': 'Вы верите в порядок, честь и добро. Соблюдаете законы и помогаете другим. Примеры: благородный рыцарь, праведный паладин.',
        'ng': 'Вы делаете добро без привязки к законам. Помогаете людям руководствуясь совестью. Примеры: добрый отшельник, щедрый авантюрист.',
        'cg': 'Вы цените свободу и доброту. Действуете по совести, игнорируя несправедливые законы. Примеры: благородный разбойник, мятежный герой.',
        'ln': 'Вы цените порядок и структуру выше личных убеждений. Следуете закону или кодексу. Примеры: судья, солдат, чиновник.',
        'tn': 'Вы не склоняетесь ни к добру, ни ко злу, ни к закону, ни к хаосу. Действуете исходя из ситуации. Примеры: крестьянин, наёмник, друид.',
        'cn': 'Вы цените личную свободу превыше всего. Непредсказуемы и независимы. Примеры: вольный дух, пират, анархист.',
        'le': 'Вы используете законы и систему для личной выгоды. Методичны и расчётливы в своём зле. Примеры: тиран, коррумпированный чиновник.',
        'ne': 'Вы делаете то, что хотите, без угрызений совести и без привязки к порядку. Эгоистичны и жестоки. Примеры: наёмный убийца, жадный торговец.',
        'ce': 'Вы творите зло спонтанно и жестоко. Насилие и хаос — ваша природа. Примеры: демон, безумный убийца, разрушитель.'
    };
    return details[alignKey] || 'Описание мировоззрения';
}

function closeCharacterCreator() {
    document.getElementById('character-creator-modal').classList.remove('active');
    currentWizardStep = 1;
}

function goToWizardStep(step) {
    currentWizardStep = step;

    // Скрыть все шаги
    document.querySelectorAll('.wizard-step').forEach(s => s.classList.remove('active'));

    // Показать нужный шаг
    const targetStep = document.getElementById(`wizard-step-${step}`);
    if (targetStep) {
        targetStep.classList.add('active');
    }

    // Обновить прогресс-бар
    updateWizardProgress();

    // Обновить кнопки навигации
    updateWizardButtons();

    // Если шаг 2 - обновить характеристики под выбранный класс
    if (step === 2 && typeof onStatsStepEnter === 'function') {
        onStatsStepEnter();
    }

    // Если шаг 5 - заполнить сводку
    if (step === 3) renderClassSkillOptions();
    if (step === 4) updateWizardCombatStats();
    if (step === 5 && !wizardEquipmentTouched) {
        const bg = getWizardBackgrounds()[document.getElementById('new-char-background').value];
        if (wizardEdition === '2024') {
            renderRuleEquipmentChoices();
            document.getElementById('background-equipment-preview').textContent = 'Выберите вариант снаряжения класса и предыстории. Предметы и монеты из наборов попадут в инвентарь и кошелёк. Вложенный выбор внутри набора подставлен первым вариантом; при необходимости замените его в списке ниже.';
        } else {
            document.getElementById('equipment-rule-choices').style.display = 'none';
            const classGear = CLASS_STARTING_GEAR[selectedClass] || [];
            document.getElementById('starting-equipment-text').value = [...classGear, ...(bg?.equipment || [])].join('\n');
            document.getElementById('background-equipment-preview').textContent = `Добавлены начальные предметы класса${bg ? ` и ${bg.name}` : ''}. Список можно редактировать.`;
        }
    }
    if (step === 6) {
        const caster = ['bard','cleric','druid','paladin','ranger','sorcerer','warlock','wizard'].includes(selectedClass);
        document.getElementById('spellcasting-step-note').textContent = caster ? (wizardEdition === '2014' && ['paladin','ranger'].includes(selectedClass) ? `В редакции 2014 года класс «${classData[selectedClass]?.name || selectedClass}» получает заклинания со 2-го уровня. На 1-м уровне выберите заговоры, если они доступны.` : `Показан каталог заклинаний SRD редакции ${wizardEdition} для класса «${classData[selectedClass]?.name || selectedClass}». Выберите заговор или заклинание 1-го уровня; список можно дополнить вручную.`) : 'У этого класса нет списка заклинаний на первом уровне. Шаг можно пропустить.';
        renderStartingSpellOptions();
    }
    if (step === 7) {
        updateWizardCombatStats();
        renderCharacterSummary();
    }
}

function updateWizardProgress() {
    // Обновить круги прогресс-бара
    document.querySelectorAll('.wizard-step-circle').forEach((circle, index) => {
        const stepNum = index + 1;
        circle.classList.remove('active', 'completed');

        if (stepNum < currentWizardStep) {
            circle.classList.add('completed');
            circle.textContent = ''; // Будет показан галочка через CSS
        } else if (stepNum === currentWizardStep) {
            circle.classList.add('active');
            circle.textContent = stepNum;
        } else {
            circle.textContent = stepNum;
        }
    });

    // Обновить линии
    document.querySelectorAll('.wizard-step-line').forEach((line, index) => {
        if (index < currentWizardStep - 1) {
            line.classList.add('completed');
        } else {
            line.classList.remove('completed');
        }
    });
}

function updateWizardButtons() {
    const btnBack = document.getElementById('wizard-btn-back');
    const btnNext = document.getElementById('wizard-btn-next');
    const btnCreate = document.getElementById('wizard-btn-create');

    // Показать/скрыть кнопки в зависимости от текущего шага
    if (currentWizardStep === 1) {
        btnBack.style.display = 'none';
        btnNext.style.display = 'block';
        btnCreate.style.display = 'none';
    } else if (currentWizardStep === 7) {
        btnBack.style.display = 'block';
        btnNext.style.display = 'none';
        btnCreate.style.display = 'block';
    } else {
        btnBack.style.display = 'block';
        btnNext.style.display = 'block';
        btnCreate.style.display = 'none';
    }
}

function wizardNextStep() {
    // Валидация текущего шага
    if (!validateWizardStep(currentWizardStep)) {
        return;
    }

    // Перейти на следующий шаг
    if (currentWizardStep < 7) {
        goToWizardStep(currentWizardStep + 1);
    }
}

function wizardPrevStep() {
    // Перейти на предыдущий шаг
    if (currentWizardStep > 1) {
        goToWizardStep(currentWizardStep - 1);
    }
}

function validateWizardStep(step) {
    switch(step) {
        case 1: // Имя, Класс, Раса, Происхождение
            const name = document.getElementById('new-char-name').value.trim();
            const charClass = document.getElementById('new-char-class').value;
            const race = document.getElementById('new-char-race').value;
            const background = document.getElementById('new-char-background').value;

            if (!name) {
                alert('Введите имя персонажа');
                return false;
            }
            if (!charClass || !selectedClass) {
                alert('Выберите класс');
                return false;
            }
            if (!race) {
                alert('Выберите расу');
                return false;
            }

            // Проверяем выбор родословной если она есть
            const raceData = getWizardRaces()[race];
            if (raceData && raceData.subraces) {
                const subrace = document.getElementById('new-char-subrace').value;
                if (!subrace) {
                    alert('Выберите родословную для выбранной расы');
                    return false;
                }
            }

            if (!background) {
                alert('Выберите происхождение');
                return false;
            }
            return true;

        case 2: // Характеристики
            return validateStatsStep();

        case 3: {
            const count = getWizardSkillCount(selectedClass);
            if (wizardSelectedClassSkills.size !== count) { alert(`Выберите ровно ${count} навыка класса`); return false; }
            return true;
        }

        case 4:
        case 5:
            return true; // Пока без валидации

        case 6:
            if (selectedClass === 'wizard') {
                const spells = parseStartingSpellEntries();
                const cantrips = spells.filter(spell => spell.level === 0).length;
                const firstLevel = spells.filter(spell => spell.level === 1).length;
                if (cantrips !== 3 || firstLevel !== 6) {
                    alert(`Для волшебника 1-го уровня выберите 3 заговора и 6 заклинаний 1-го уровня. Сейчас: ${cantrips}/3 и ${firstLevel}/6.`);
                    return false;
                }
            }
            return true;

        default:
            return true;
    }
}

// Point Buy система
function calculatePointBuy() {
    const pointCosts = {
        8: 0,
        9: 1,
        10: 2,
        11: 3,
        12: 4,
        13: 5,
        14: 7,
        15: 9
    };

    const str = parseInt(document.getElementById('new-str').value) || 8;
    const dex = parseInt(document.getElementById('new-dex').value) || 8;
    const con = parseInt(document.getElementById('new-con').value) || 8;
    const int = parseInt(document.getElementById('new-int').value) || 8;
    const wis = parseInt(document.getElementById('new-wis').value) || 8;
    const cha = parseInt(document.getElementById('new-cha').value) || 8;

    const totalCost = (pointCosts[str] || 0) +
                     (pointCosts[dex] || 0) +
                     (pointCosts[con] || 0) +
                     (pointCosts[int] || 0) +
                     (pointCosts[wis] || 0) +
                     (pointCosts[cha] || 0);

    const remaining = 27 - totalCost;

    const remainingEl = document.getElementById('points-remaining');
    if (remainingEl) {
        remainingEl.textContent = remaining;
        remainingEl.style.color = remaining === 0 ? '#22c55e' : (remaining < 0 ? '#ef4444' : 'white');
    }

    return remaining;
}

// === РЕЖИМЫ РАСПРЕДЕЛЕНИЯ ХАРАКТЕРИСТИК ===
const STAT_KEYS = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8]; // ровно 27 очков Point Buy

// Приоритет характеристик по классам (от самой важной к наименее важной)
const CLASS_STAT_PRIORITY = {
    barbarian: ['str', 'con', 'dex', 'wis', 'cha', 'int'],
    bard:      ['cha', 'dex', 'con', 'wis', 'int', 'str'],
    cleric:    ['wis', 'con', 'str', 'dex', 'cha', 'int'],
    druid:     ['wis', 'con', 'dex', 'int', 'cha', 'str'],
    fighter:   ['str', 'con', 'dex', 'wis', 'cha', 'int'],
    monk:      ['dex', 'wis', 'con', 'str', 'int', 'cha'],
    paladin:   ['str', 'cha', 'con', 'wis', 'dex', 'int'],
    ranger:    ['dex', 'wis', 'con', 'str', 'int', 'cha'],
    rogue:     ['dex', 'con', 'int', 'cha', 'wis', 'str'],
    sorcerer:  ['cha', 'con', 'dex', 'wis', 'int', 'str'],
    warlock:   ['cha', 'con', 'dex', 'wis', 'int', 'str'],
    wizard:    ['int', 'con', 'dex', 'wis', 'cha', 'str']
};

let statsMode = 'pointbuy'; // 'pointbuy' | 'optimized' | 'random'
let statsRolls = [];
let lastStatsClass = null;

function getStatPriority() {
    return CLASS_STAT_PRIORITY[selectedClass] || STAT_KEYS;
}

function setStatInputs(values) {
    STAT_KEYS.forEach(k => {
        document.getElementById(`new-${k}`).value = values[k];
    });
}

function updateStatsHint() {
    const hint = document.getElementById('stats-mode-hint');
    if (!hint) return;
    const className = selectedClass && classData[selectedClass] ? classData[selectedClass].name : 'вашего класса';

    if (statsMode === 'optimized') {
        hint.textContent = `Набор 15, 14, 13, 12, 10, 8 расставлен под класс «${className}». Можно подправить вручную, потратив все 27 очков.`;
    } else if (statsMode === 'random') {
        hint.textContent = 'Для каждой характеристики бросается 4к6, меньший кубик отбрасывается. Можно перебросить сколько угодно раз.';
    } else {
        hint.textContent = 'У вас есть 27 очков для распределения. Значения от 8 до 15.';
    }
}

function setStatsMode(mode) {
    statsMode = mode;

    const radio = document.querySelector(`input[name="stats-mode"][value="${mode}"]`);
    if (radio) radio.checked = true;

    const isRandom = mode === 'random';
    STAT_KEYS.forEach(k => {
        const el = document.getElementById(`new-${k}`);
        el.min = isRandom ? 3 : 8;
        el.max = isRandom ? 18 : 15;
    });

    document.getElementById('point-buy-info').style.display = isRandom ? 'none' : '';
    document.getElementById('random-stats-panel').style.display = isRandom ? 'block' : 'none';

    if (mode === 'pointbuy') {
        const base = {};
        STAT_KEYS.forEach(k => base[k] = 8);
        setStatInputs(base);
    } else if (mode === 'optimized') {
        applyOptimizedStats();
    } else {
        rollStats();
    }

    updateStatsHint();
    calculatePointBuy();
}

function applyOptimizedStats() {
    const values = {};
    getStatPriority().forEach((k, i) => values[k] = STANDARD_ARRAY[i]);
    setStatInputs(values);
    lastStatsClass = selectedClass;
}

function roll4d6DropLowest() {
    const rolls = rollMultipleDice(4, 6).sort((a, b) => a - b);
    return { rolls, total: rolls[1] + rolls[2] + rolls[3] };
}

function rollStats() {
    statsRolls = Array.from({ length: 6 }, roll4d6DropLowest);
    applyRolledStats();
}

function applyRolledStats() {
    if (!statsRolls.length) return;

    const byClass = document.getElementById('random-by-class').checked;
    let totals = statsRolls.map(r => r.total);
    let keys = STAT_KEYS;

    if (byClass) {
        totals = [...totals].sort((a, b) => b - a);
        keys = getStatPriority();
    }

    const values = {};
    keys.forEach((k, i) => values[k] = totals[i]);
    setStatInputs(values);
    lastStatsClass = selectedClass;

    document.getElementById('random-rolls').innerHTML = statsRolls.map(r => `
        <span class="roll-chip">
            <strong>${r.total}</strong>
            <small><s>${r.rolls[0]}</s> ${r.rolls.slice(1).join(' ')}</small>
        </span>
    `).join('');
}

// При возврате на шаг 2 подстраиваем значения, если класс сменился
function onStatsStepEnter() {
    if (lastStatsClass !== selectedClass) {
        if (statsMode === 'optimized') {
            applyOptimizedStats();
            calculatePointBuy();
        } else if (statsMode === 'random' && statsRolls.length &&
                   document.getElementById('random-by-class').checked) {
            applyRolledStats();
        }
    }
    updateStatsHint();
}

function resetStatsMode() {
    statsRolls = [];
    lastStatsClass = null;
    const cb = document.getElementById('random-by-class');
    if (cb) cb.checked = false;
    const rolls = document.getElementById('random-rolls');
    if (rolls) rolls.innerHTML = '';
    setStatsMode('pointbuy');
}

function validateStatsStep() {
    if (statsMode === 'random') {
        if (!statsRolls.length) {
            alert('Сначала бросьте кости');
            return false;
        }
        const bad = STAT_KEYS.some(k => {
            const v = parseInt(document.getElementById(`new-${k}`).value);
            return isNaN(v) || v < 3 || v > 18;
        });
        if (bad) {
            alert('Значения характеристик должны быть от 3 до 18');
            return false;
        }
        return true;
    }

    const remaining = calculatePointBuy();
    if (remaining !== 0) {
        alert(`У вас осталось ${remaining} очков. Вы должны потратить все 27 очков.`);
        return false;
    }
    return true;
}

window.setStatsMode = setStatsMode;
window.rollStats = rollStats;
window.applyRolledStats = applyRolledStats;

function renderCharacterSummary() {
    const name = document.getElementById('new-char-name').value;

    // Раса и родословная
    const raceSelect = document.getElementById('new-char-race');
    const raceKey = raceSelect.value;
    const raceName = raceSelect.selectedOptions[0]?.text || 'Не выбрана';

    const subraceSelect = document.getElementById('new-char-subrace');
    const subraceKey = subraceSelect.value;
    const subraceName = subraceKey ? ` (${subraceSelect.selectedOptions[0]?.text})` : '';

    // Происхождение
    const backgroundSelect = document.getElementById('new-char-background');
    const backgroundKey = backgroundSelect.value;
    const backgroundName = backgroundSelect.selectedOptions[0]?.text || 'Не выбрано';

    // Мировоззрение
    const alignmentSelect = document.getElementById('new-char-alignment');
    const alignmentKey = alignmentSelect.value;
    const alignmentName = alignmentKey ? alignmentSelect.selectedOptions[0]?.text : 'Не выбрано';

    // Класс
    const classSelect = document.getElementById('new-char-class');
    const charClass = selectedClass && classData[selectedClass] ? classData[selectedClass].name : 'Не выбран';
    const level = document.getElementById('new-char-level').value;

    // Характеристики (базовые из формы)
    const str = document.getElementById('new-str').value;
    const dex = document.getElementById('new-dex').value;
    const con = document.getElementById('new-con').value;
    const int = document.getElementById('new-int').value;
    const wis = document.getElementById('new-wis').value;
    const cha = document.getElementById('new-cha').value;

    // Финальные характеристики с расовыми бонусами
    let finalStr = parseInt(str), finalDex = parseInt(dex), finalCon = parseInt(con);
    let finalInt = parseInt(int), finalWis = parseInt(wis), finalCha = parseInt(cha);

    if (raceKey && getWizardRaces()[raceKey]) {
        const race = getWizardRaces()[raceKey];
        if (race.abilityBonus.str) finalStr += race.abilityBonus.str;
        if (race.abilityBonus.dex) finalDex += race.abilityBonus.dex;
        if (race.abilityBonus.con) finalCon += race.abilityBonus.con;
        if (race.abilityBonus.int) finalInt += race.abilityBonus.int;
        if (race.abilityBonus.wis) finalWis += race.abilityBonus.wis;
        if (race.abilityBonus.cha) finalCha += race.abilityBonus.cha;

        if (subraceKey && race.subraces && race.subraces[subraceKey]) {
            const subrace = race.subraces[subraceKey];
            if (subrace.abilityBonus.str) finalStr += subrace.abilityBonus.str;
            if (subrace.abilityBonus.dex) finalDex += subrace.abilityBonus.dex;
            if (subrace.abilityBonus.con) finalCon += subrace.abilityBonus.con;
            if (subrace.abilityBonus.int) finalInt += subrace.abilityBonus.int;
            if (subrace.abilityBonus.wis) finalWis += subrace.abilityBonus.wis;
            if (subrace.abilityBonus.cha) finalCha += subrace.abilityBonus.cha;
        }
    }
    if (wizardEdition === '2024') {
        const bg = getWizardBackgrounds()[backgroundKey];
        const ability2 = document.getElementById('background-ability-2')?.value || bg?.abilityScores?.[0];
        const ability1 = document.getElementById('background-ability-1')?.value || bg?.abilityScores?.[1];
        const finals = { str: finalStr, dex: finalDex, con: finalCon, int: finalInt, wis: finalWis, cha: finalCha };
        if (ability2) finals[ability2] += 2;
        if (ability1 && ability1 !== ability2) finals[ability1] += 1;
        ({ str: finalStr, dex: finalDex, con: finalCon, int: finalInt, wis: finalWis, cha: finalCha } = finals);
    }

    const ac = document.getElementById('new-ac').value;
    const hpMax = document.getElementById('new-hp-max').value;

    const summary = document.getElementById('character-summary');
    summary.innerHTML = `
        <div class="summary-row">
            <span class="summary-label">Имя:</span>
            <span class="summary-value">${name}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">Раса:</span>
            <span class="summary-value">${raceName}${subraceName}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">Происхождение:</span>
            <span class="summary-value">${backgroundName}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">Мировоззрение:</span>
            <span class="summary-value">${alignmentName}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">Класс:</span>
            <span class="summary-value">${charClass} ${level} уровня</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">Характеристики:</span>
            <span class="summary-value">
                СЛ ${finalStr} (${str}),
                ЛВ ${finalDex} (${dex}),
                ТЛ ${finalCon} (${con}),
                ИН ${finalInt} (${int}),
                МД ${finalWis} (${wis}),
                ХР ${finalCha} (${cha})
            </span>
        </div>
        <div class="summary-row">
            <span class="summary-label">КД:</span>
            <span class="summary-value">${ac}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">Хиты:</span>
            <span class="summary-value">${hpMax}</span>
        </div>
        <div class="summary-row"><span class="summary-label">Редакция:</span><span class="summary-value">D&amp;D 5e (${wizardEdition})</span></div>
        <div class="summary-row"><span class="summary-label">Навыки:</span><span class="summary-value">${[...new Set([...(getWizardBackgrounds()[backgroundKey]?.skillProficiencies || []), ...wizardSelectedClassSkills])].join(', ') || '—'}</span></div>
        <div class="summary-row"><span class="summary-label">Снаряжение:</span><span class="summary-value">${document.querySelector('input[name="starting-equipment"]:checked')?.value === 'empty' ? 'Пустой инвентарь' : document.getElementById('starting-equipment-text').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean).join(', ') || '—'}</span></div>
        <div class="summary-row"><span class="summary-label">Заклинания:</span><span class="summary-value">${parseStartingSpellEntries().map(spell => `${spell.level === 0 ? 'Заговор: ' : ''}${spell.name}`).join(', ') || '—'}</span></div>
        <div class="summary-info">
            <p><small>Финальные характеристики учитывают бонусы выбранной редакции. В скобках указаны базовые значения.</small></p>
        </div>
    `;
}

function createNewCharacter() {
    const name = document.getElementById('new-char-name').value.trim();
    const raceKey = document.getElementById('new-char-race').value;
    const subraceKey = document.getElementById('new-char-subrace').value;
    const backgroundKey = document.getElementById('new-char-background').value;
    const alignmentKey = document.getElementById('new-char-alignment').value;

    if (!name) {
        alert('Введите имя персонажа');
        return;
    }
    if (!raceKey) {
        alert('Выберите расу');
        return;
    }
    if (!backgroundKey) {
        alert('Выберите происхождение');
        return;
    }

    // Базовые характеристики
    let baseStr = parseInt(document.getElementById('new-str').value);
    let baseDex = parseInt(document.getElementById('new-dex').value);
    let baseCon = parseInt(document.getElementById('new-con').value);
    let baseInt = parseInt(document.getElementById('new-int').value);
    let baseWis = parseInt(document.getElementById('new-wis').value);
    let baseCha = parseInt(document.getElementById('new-cha').value);

    // Бонусы характеристик зависят от редакции.
    const race = getWizardRaces()[raceKey];
    const subrace = subraceKey && race.subraces ? race.subraces[subraceKey] : null;

    // Бонусы от основной расы
    if (race.abilityBonus.str) baseStr += race.abilityBonus.str;
    if (race.abilityBonus.dex) baseDex += race.abilityBonus.dex;
    if (race.abilityBonus.con) baseCon += race.abilityBonus.con;
    if (race.abilityBonus.int) baseInt += race.abilityBonus.int;
    if (race.abilityBonus.wis) baseWis += race.abilityBonus.wis;
    if (race.abilityBonus.cha) baseCha += race.abilityBonus.cha;

    // Бонусы от родословной
    if (subrace && subrace.abilityBonus) {
        if (subrace.abilityBonus.str) baseStr += subrace.abilityBonus.str;
        if (subrace.abilityBonus.dex) baseDex += subrace.abilityBonus.dex;
        if (subrace.abilityBonus.con) baseCon += subrace.abilityBonus.con;
        if (subrace.abilityBonus.int) baseInt += subrace.abilityBonus.int;
        if (subrace.abilityBonus.wis) baseWis += subrace.abilityBonus.wis;
        if (subrace.abilityBonus.cha) baseCha += subrace.abilityBonus.cha;
    }

    if (wizardEdition === '2024') {
        const bg = getWizardBackgrounds()[backgroundKey];
        const ability2 = document.getElementById('background-ability-2')?.value || bg.abilityScores[0];
        const ability1 = document.getElementById('background-ability-1')?.value || bg.abilityScores[1];
        if (ability1 === ability2) { alert('Выберите две разные характеристики для бонусов +2 и +1.'); return; }
        const scores = { str: baseStr, dex: baseDex, con: baseCon, int: baseInt, wis: baseWis, cha: baseCha };
        scores[ability2] += 2; scores[ability1] += 1;
        ({ str: baseStr, dex: baseDex, con: baseCon, int: baseInt, wis: baseWis, cha: baseCha } = scores);
    }

    const newChar = {
        id: generateCharacterId(),
        edition: wizardEdition,
        name: name,
        race: raceKey,
        subrace: subraceKey || '',
        background: backgroundKey,
        originFeat: wizardEdition === '2024' ? getWizardBackgrounds()[backgroundKey].feat : '',
        abilityScoreBonuses: wizardEdition === '2024' ? { [document.getElementById('background-ability-2').value]: 2, [document.getElementById('background-ability-1').value]: 1 } : {},
        alignment: alignmentKey || '',
        class: document.getElementById('new-char-class').value,
        level: parseInt(document.getElementById('new-char-level').value),
        skillProficiencies: [...new Set([...(getWizardBackgrounds()[backgroundKey]?.skillProficiencies || []), ...wizardSelectedClassSkills])],
        startingSpells: document.getElementById('starting-spells').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean),
        str: baseStr,
        dex: baseDex,
        con: baseCon,
        int: baseInt,
        wis: baseWis,
        cha: baseCha,
        ac: parseInt(document.getElementById('new-ac').value),
        hpMax: parseInt(document.getElementById('new-hp-max').value),
        money: { gold: 0, silver: 0, copper: 0 }
    };

    // Инициализируем инвентарь с снаряжением от происхождения
    const background = getWizardBackgrounds()[backgroundKey];
    const inventory = {
        weapon: [],
        armor: [],
        tool: [],
        consumable: [],
        ingredient: [],
        misc: []
    };

    // Добавляем снаряжение от происхождения
    // Кошель с деньгами превращаем в золото, а не в предмет
    const startMoney = { gold: 0, silver: 0, copper: 0 };
    const equipmentMode = document.querySelector('input[name="starting-equipment"]:checked')?.value;
    const equipmentItems = equipmentMode === 'empty' ? [] : document.getElementById('starting-equipment-text').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    equipmentItems.forEach(item => {
        // Суммы в стартовом списке переносим в кошелёк персонажа.
        const coinPattern = /(\d+)\s*(зм|см|мм|gp|sp|cp|gold(?:\s+pieces?)?|silver(?:\s+pieces?)?|copper(?:\s+pieces?)?)/gi;
        let coinMatch;
        while ((coinMatch = coinPattern.exec(item)) !== null) {
            const unit = coinMatch[2].toLocaleLowerCase('ru');
            const key = /^(?:зм|gp|gold)/.test(unit) ? 'gold' : /^(?:см|sp|silver)/.test(unit) ? 'silver' : 'copper';
            startMoney[key] += parseInt(coinMatch[1], 10);
        }
        const itemWithoutCoins = item.replace(coinPattern, '').replace(/[()\[\],;:]/g, ' ').replace(/\s+/g, ' ').trim();
        if (!itemWithoutCoins || /^кошел[её]к?\s+с?$/i.test(itemWithoutCoins)) return;
        const quantityMatch = itemWithoutCoins.match(/^(\d+)\s+/);
        const count = quantityMatch ? parseInt(quantityMatch[1], 10) : 1;
        const name = quantityMatch ? itemWithoutCoins.slice(quantityMatch[0].length) : itemWithoutCoins;
        const detail = background.equipment.includes(item) ? 'От предыстории' : 'Стартовое снаряжение';
        if (/^(?:простое|воинское) оружие(?:\s+.*)?$/i.test(name)) {
            inventory.misc.push({ name, detail: 'Категория выбора. Замените на конкретное оружие, чтобы для него был указан урон.', count: 1, equipped: false });
            return;
        }
        const damage = getStartingWeaponDamage(name);
        if (damage || /меч|секир|топор|лук|арбалет|булав|копь|посох|кинжал|дротик|рапир|скимитар|оружие|sword|axe|bow|crossbow|mace|spear|staff|dagger|dart|rapier|scimitar|javelin|weapon/i.test(name)) {
            inventory.weapon.push({ name, detail: damage || `${detail}. Укажите точные свойства оружия.`, description: damage || '', count, equipped: true });
        } else if (/брон|доспех|кольчуг|щит/i.test(name)) {
            inventory.armor.push({ name, detail, count, equipped: true });
        } else if (/инструмент|набор|фокус|символ/i.test(name)) {
            inventory.tool.push({ name, detail, count, equipped: false });
        } else {
            inventory.misc.push({ name, detail, count, equipped: false });
        }
    });

    localStorage.setItem(`${newChar.id}-inventory`, JSON.stringify(inventory));
    const spellEntries = newChar.startingSpells.map((line, index) => {
        const levelMatch = line.match(/^(?:([0-9])\s*[:—-]\s*)/);
        return { id: Date.now() + index, name: levelMatch ? line.slice(levelMatch[0].length).trim() : line, level: levelMatch ? parseInt(levelMatch[1], 10) : 1, time: '', range: '', duration: '', components: [], material: '', roll: '', description: '' };
    }).filter(spell => spell.name);
    localStorage.setItem(`${newChar.id}-spells`, JSON.stringify(spellEntries));

    // Инициализируем хиты для нового персонажа
    localStorage.setItem(`${newChar.id}-hp`, newChar.hpMax);

    // Инициализируем деньги для нового персонажа
    newChar.money = startMoney;
    localStorage.setItem(`${newChar.id}-money`, JSON.stringify(newChar.money));

    // Инициализируем вдохновение для нового персонажа
    localStorage.setItem(`${newChar.id}-inspiration-player`, 'false');
    localStorage.setItem(`${newChar.id}-inspiration-dm`, 'false');

    // Инициализируем истощение для нового персонажа
    localStorage.setItem(`${newChar.id}-exhaustion`, '0');

    // Инициализируем состояния для нового персонажа
    localStorage.setItem(`${newChar.id}-conditions`, JSON.stringify([]));

    // Сохраняем способности от расы и происхождения
    const raceAbilities = [];

    // Добавляем способности расы
    race.features.forEach(feature => {
        raceAbilities.push({
            id: Date.now() + Math.random(),
            name: feature.name,
            description: feature.description,
            source: `${race.name} (расовая черта)`,
            maxUses: 0,
            currentUses: 0,
            recharge: 'passive'
        });
    });

    // Добавляем способности родословной если есть
    if (subrace && subrace.features) {
        subrace.features.forEach(feature => {
            raceAbilities.push({
                id: Date.now() + Math.random(),
                name: feature.name,
                description: feature.description,
                source: `${subrace.name} (родословная)`,
                maxUses: 0,
                currentUses: 0,
                recharge: 'passive'
            });
        });
    }

    // Добавляем способность от происхождения
    raceAbilities.push({
        id: Date.now() + Math.random(),
        name: background.feature.name,
        description: background.feature.description,
        source: `${background.name} (происхождение)`,
        maxUses: 0,
        currentUses: 0,
        recharge: 'passive'
    });

    localStorage.setItem(`${newChar.id}-learned-abilities`, JSON.stringify(raceAbilities));

    // Сохраняем заметки о персонаже
    const notes = [];

    // Информация о расе и родословной
    let raceText = `Раса: ${race.name}`;
    if (subrace) {
        raceText += ` (${subrace.name})`;
    }
    raceText += ` • Скорость: ${race.speed} фт • Языки: ${race.languages.join(', ')}`;
    notes.push({
        text: raceText,
        timestamp: Date.now()
    });

    // Бонусы к характеристикам
    let bonusText = 'Расовые бонусы: ' + formatAbilityBonus(race.abilityBonus);
    if (subrace && subrace.abilityBonus) {
        bonusText += ' + ' + formatAbilityBonus(subrace.abilityBonus);
    }
    notes.push({
        text: bonusText,
        timestamp: Date.now() + 1
    });

    // Мировоззрение
    if (alignmentKey && alignments[alignmentKey]) {
        const align = alignments[alignmentKey];
        notes.push({
            text: `Мировоззрение: ${align.name} (${align.short}) — ${align.description}`,
            timestamp: Date.now() + 2
        });
    }

    // Навыки от происхождения
    const bgSkills = background.skillProficiencies.join(', ');
    notes.push({
        text: `Владение навыками от происхождения (${background.name}): ${bgSkills}`,
        timestamp: Date.now() + 3
    });

    const classInfo = classData[newChar.class];
    if (classInfo) {
        notes.push({
            text: `Класс: ${classInfo.name}. Спасброски: ${classInfo.savingThrows.join(', ')}. Доспехи: ${classInfo.armorProficiency.join(', ')}. Оружие: ${classInfo.weaponProficiency.join(', ')}.`,
            timestamp: Date.now() + 8
        });
    }
    if (wizardSelectedClassSkills.size) {
        notes.push({ text: `Навыки класса: ${[...wizardSelectedClassSkills].join(', ')}`, timestamp: Date.now() + 9 });
    }
    if (newChar.startingSpells.length) {
        notes.push({ text: `Стартовые заклинания: ${parseStartingSpellEntries().map(spell => `${spell.level === 0 ? 'Заговор: ' : ''}${spell.name}`).join(', ')}`, timestamp: Date.now() + 10 });
    }

    // Инструменты от происхождения
    if (background.toolProficiencies.length > 0) {
        notes.push({
            text: `Владение инструментами: ${background.toolProficiencies.join(', ')}`,
            timestamp: Date.now() + 4
        });
    }

    // Языки от происхождения
    if (background.languages > 0) {
        notes.push({
            text: `Дополнительные языки: ${background.languages} на выбор`,
            timestamp: Date.now() + 5
        });
    }

    // Особенность происхождения
    notes.push({
        text: `Особенность происхождения — ${background.feature.name}: ${background.feature.description}`,
        timestamp: Date.now() + 6
    });

    localStorage.setItem(`${newChar.id}-notes`, JSON.stringify(notes));

    characters.push(newChar);
    saveCharacters();
    switchCharacter(newChar.id);
    closeCharacterCreator();

    // Показываем уведомление
    const alignText = alignmentKey && alignments[alignmentKey] ? alignments[alignmentKey].short : '';
    showRollResult('✓ Персонаж создан!', `${name} готов к приключениям`,
        `${race.name}${subrace ? ' (' + subrace.name + ')' : ''} ${alignText ? '• ' + alignText : ''} • ${background.name}`);
}

// Управление настройками приложения
function loadAppSettings() {
    const saved = localStorage.getItem('appSettings');
    if (saved) {
        try {
            appSettings = { ...appSettings, ...JSON.parse(saved) };
        } catch (error) {
            localStorage.removeItem('appSettings');
        }
    }
    applyAppSettings();
}

function saveAppSettings() {
    localStorage.setItem('appSettings', JSON.stringify(appSettings));
}

function applyAppSettings() {
    document.documentElement.lang = appSettings.language || 'ru';
    applyTabPreferences();
    // Применяем онлайн режим
    if (appSettings.onlineMode) {
        document.body.classList.add('online-mode');
    } else {
        document.body.classList.remove('online-mode');
    }
    const onlineBtn = document.getElementById('online-btn');
    if (onlineBtn) {
        onlineBtn.classList.toggle('active', appSettings.onlineMode);
    }

    // Применяем тему
    if (appSettings.darkTheme) {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        themeBtn.innerHTML = appSettings.darkTheme
            ? '<svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
            : '<svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/></svg>';
        themeBtn.classList.toggle('active', appSettings.darkTheme);
    }
    const themeSelect = document.getElementById('setting-theme');
    const languageSelect = document.getElementById('setting-language');
    const diceModeSelect = document.getElementById('setting-dice-mode');
    const mobileHPLabel = document.getElementById('mobile-hp-label');
    const tabReorderToggle = document.getElementById('setting-tab-reorder');
    if (themeSelect) themeSelect.value = appSettings.darkTheme ? 'dark' : 'light';
    if (languageSelect) languageSelect.value = appSettings.language || 'ru';
    if (diceModeSelect) diceModeSelect.value = appSettings.onlineMode ? 'online' : 'offline';
    if (mobileHPLabel) mobileHPLabel.textContent = appSettings.language === 'en' ? 'HP' : 'ХП';
    if (tabReorderToggle) tabReorderToggle.checked = Boolean(appSettings.tabReorderEnabled);
    document.querySelectorAll('[data-setting-tab]').forEach(toggle => {
        toggle.checked = !appSettings.hiddenTabs.includes(toggle.dataset.settingTab);
    });
}

function toggleOnlineMode() {
    appSettings.onlineMode = !appSettings.onlineMode;
    saveAppSettings();
    applyAppSettings();
}

function toggleTheme() {
    appSettings.darkTheme = !appSettings.darkTheme;
    saveAppSettings();
    applyAppSettings();
}

function openSettingsModal() {
    applyAppSettings();
    document.getElementById('settings-modal')?.classList.add('active');
}

function closeSettingsModal() {
    document.getElementById('settings-modal')?.classList.remove('active');
}

function updateAppSetting(setting, value) {
    if (setting === 'theme') appSettings.darkTheme = value === 'dark';
    else if (setting === 'language') appSettings.language = value === 'en' ? 'en' : 'ru';
    else if (setting === 'diceMode') appSettings.onlineMode = value === 'online';
    else if (setting === 'tabReorderEnabled') appSettings.tabReorderEnabled = Boolean(value);
    const settingElement = document.getElementById({
        theme: 'setting-theme', language: 'setting-language', diceMode: 'setting-dice-mode', tabReorderEnabled: 'setting-tab-reorder'
    }[setting]);
    settingElement?.closest('.settings-field, .settings-option')?.classList.add('is-changed');
    saveAppSettings();
    applyAppSettings();
}

function updateTabVisibility(tabId, isVisible) {
    const hiddenTabs = new Set(appSettings.hiddenTabs || []);
    if (isVisible) hiddenTabs.delete(tabId);
    else hiddenTabs.add(tabId);
    document.querySelector(`[data-setting-tab="${tabId}"]`)?.closest('.settings-option')?.classList.add('is-changed');
    appSettings.hiddenTabs = [...hiddenTabs];
    saveAppSettings();
    applyAppSettings();
}

// === ВДОХНОВЕНИЕ ===
function toggleInspirationPlayer(event) {
    event.stopPropagation();
    const btn = document.getElementById('inspiration-player');
    const isActive = btn.classList.contains('active');
    btn.classList.toggle('active');
    localStorage.setItem(`${activeCharacterId}-inspiration-player`, !isActive);
    syncMobileHUD();
    console.log('Вдохновение игрока:', !isActive);
}

function toggleInspirationDM(event) {
    event.stopPropagation();
    const btn = document.getElementById('inspiration-dm');
    const isActive = btn.classList.contains('active');
    btn.classList.toggle('active');
    localStorage.setItem(`${activeCharacterId}-inspiration-dm`, !isActive);
    syncMobileHUD();
    console.log('Вдохновение мастера:', !isActive);
}

function loadInspiration() {
    const playerInsp = localStorage.getItem(`${activeCharacterId}-inspiration-player`) === 'true';
    const dmInsp = localStorage.getItem(`${activeCharacterId}-inspiration-dm`) === 'true';

    document.getElementById('inspiration-player')?.classList.toggle('active', playerInsp);
    document.getElementById('inspiration-dm')?.classList.toggle('active', dmInsp);
    syncMobileHUD();
}

// === ИСТОЩЕНИЕ ===
function openExhaustionModal() {
    document.getElementById('exhaustion-modal').classList.add('active');
    updateExhaustionVisual();
}

function closeExhaustionModal() {
    document.getElementById('exhaustion-modal').classList.remove('active');
}

function changeExhaustion(delta) {
    const current = parseInt(localStorage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    const newValue = Math.max(0, Math.min(6, current + delta));
    localStorage.setItem(`${activeCharacterId}-exhaustion`, newValue);
    updateExhaustionDisplay();
    updateExhaustionVisual();
}

function updateExhaustionDisplay() {
    const value = parseInt(localStorage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    document.getElementById('exhaustion-display').textContent = value;
    const levelEl = document.getElementById('exhaustion-level');
    if (levelEl) levelEl.textContent = value;
    syncMobileHUD();
}

function updateExhaustionVisual() {
    const level = parseInt(localStorage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    document.querySelectorAll('.exhaustion-item').forEach((item, index) => {
        if (index < level) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// === МОДАЛЬНОЕ ОКНО ОБУЧЕНИЯ ===
function openTrainingModal() {
    renderTrainingModal();
    document.getElementById('training-modal').classList.add('active');
}

function closeTrainingModal() {
    document.getElementById('training-modal').classList.remove('active');
}

function renderTrainingModal() {
    const container = document.getElementById('training-modal-container');
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();

    container.innerHTML = '';

    let hasLearnableItems = false;

    // Собираем все изучаемые предметы (только не завершённые)
    Object.keys(inventory).forEach(type => {
        inventory[type].forEach((item, index) => {
            if (item.learnable && item.progress < item.target) {
                hasLearnableItems = true;
                const div = document.createElement('div');
                div.className = 'training-card';

                const progress = Math.min(100, (item.progress / item.target * 100));

                let statusText = '';
                let statusClass = '';
                if (item.progress === 0) {
                    statusText = 'Не начато';
                    statusClass = 'status-not-started';
                } else {
                    statusText = `Прогресс: ${item.progress}/${item.target}`;
                    statusClass = 'status-in-progress';
                }

                div.innerHTML = `
                    <div class="training-header">
                        <h4>${item.name}</h4>
                        <span class="training-status ${statusClass}">${statusText}</span>
                    </div>
                    <div class="training-progress">
                        <div class="training-bar">
                            <div class="training-bar-fill" style="width: ${progress}%"></div>
                        </div>
                        <div class="training-info">
                            <span>${item.dice} + ${item.ability.toUpperCase()}</span>
                            <span>${Math.floor(progress)}%</span>
                        </div>
                    </div>
                    <button class="btn-train" onclick="trainItem('${type}', ${index}); renderTrainingModal()">Тренировать</button>
                `;

                container.appendChild(div);
            }
        });
    });

    if (!hasLearnableItems) {
        container.innerHTML = `<div class="empty-state">
            <p>Нет изучаемых предметов.</p>
        </div>`;
    }
}

// === ТРЕКЕР СОБЫТИЙ ===
function toggleEventForm() {
    const form = document.getElementById('event-form');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

function addEvent() {
    const name = document.getElementById('event-name').value.trim();
    const location = document.getElementById('event-location').value.trim();
    const days = parseInt(document.getElementById('event-days').value);

    if (!name || isNaN(days) || days < 0) {
        showRollResult('Ошибка', 'Заполните название и количество дней', '');
        return;
    }

    const events = getEvents();
    const newEvent = {
        id: Date.now(),
        name: name,
        location: location,
        daysLeft: days,
        createdAt: new Date().toISOString()
    };

    events.push(newEvent);
    localStorage.setItem(`${activeCharacterId}-events`, JSON.stringify(events));

    // Очищаем форму
    document.getElementById('event-name').value = '';
    document.getElementById('event-location').value = '';
    document.getElementById('event-days').value = '';
    toggleEventForm();

    renderEvents();
    showRollResult('Событие добавлено', name, location || `Через ${days} дней`);
}

function getEvents() {
    const saved = localStorage.getItem(`${activeCharacterId}-events`);
    return saved ? JSON.parse(saved) : [];
}

function renderEvents() {
    const container = document.getElementById('events-container');
    if (!container) return;
    const events = getEvents();

    if (events.length === 0) {
        container.innerHTML = `<div class="empty-state">
            <p>Нет событий. Нажмите "+ Событие" чтобы добавить.</p>
        </div>`;
        return;
    }

    // Сортируем по количеству дней
    events.sort((a, b) => a.daysLeft - b.daysLeft);

    container.innerHTML = events.map(event => {
        let statusClass = '';
        let statusText = '';

        if (event.daysLeft === 0) {
            statusClass = 'event-today';
            statusText = 'Сегодня!';
        } else if (event.daysLeft <= 3) {
            statusClass = 'event-soon';
            statusText = `Через ${event.daysLeft} дн.`;
        } else {
            statusClass = 'event-future';
            statusText = `Через ${event.daysLeft} дн.`;
        }

        return `
            <div class="event-card ${statusClass}">
                <div class="event-header">
                    <div class="event-info">
                        <h4 class="event-name">${typeof escHtml === 'function' ? escHtml(event.name) : event.name}</h4>
                        ${event.location ? `<span class="event-location">📍 ${typeof escHtml === 'function' ? escHtml(event.location) : event.location}</span>` : ''}
                    </div>
                    <div class="event-controls">
                        <span class="event-countdown">${statusText}</span>
                        <button class="event-btn" onclick="advanceEventDay(${event.id}, -1)" title="Вычесть день">−</button>
                        <button class="event-btn" onclick="advanceEventDay(${event.id}, 1)" title="Добавить день">+</button>
                        <button class="event-btn delete" onclick="deleteEvent(${event.id})" title="Удалить">×</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function advanceEventDay(eventId, delta) {
    const events = getEvents();
    const event = events.find(e => e.id === eventId);

    if (event) {
        event.daysLeft = Math.max(0, event.daysLeft + delta);
        localStorage.setItem(`${activeCharacterId}-events`, JSON.stringify(events));
        renderEvents();
    }
}

function deleteEvent(eventId) {
    if (!confirm('Удалить это событие?')) return;

    const events = getEvents();
    const filtered = events.filter(e => e.id !== eventId);
    localStorage.setItem(`${activeCharacterId}-events`, JSON.stringify(filtered));
    renderEvents();
}

// === СОСТОЯНИЯ ===
function openConditionsModal() {
    document.getElementById('conditions-modal').classList.add('active');
    loadConditions();
}

function closeConditionsModal() {
    document.getElementById('conditions-modal').classList.remove('active');
}

function updateConditions() {
    const conditions = [];
    document.querySelectorAll('.condition-check:checked').forEach(checkbox => {
        conditions.push(checkbox.dataset.condition);
    });

    localStorage.setItem(`${activeCharacterId}-conditions`, JSON.stringify(conditions));
    document.getElementById('conditions-count').textContent = conditions.length;
    syncMobileHUD();
}

function loadConditions() {
    const saved = localStorage.getItem(`${activeCharacterId}-conditions`);
    const conditions = saved ? JSON.parse(saved) : [];

    document.querySelectorAll('.condition-check').forEach(checkbox => {
        checkbox.checked = conditions.includes(checkbox.dataset.condition);
    });

    document.getElementById('conditions-count').textContent = conditions.length;
    syncMobileHUD();
}

// Экспорт функций
window.openHPModal = openHPModal;
window.closeHPModal = closeHPModal;
window.healHP = healHP;
window.damageHP = damageHP;
window.changeHitDice = changeHitDice;
window.levelUp = levelUp;
window.openStatsModal = openStatsModal;
window.closeStatsModal = closeStatsModal;
window.saveCharacterStats = saveCharacterStats;
window.toggleOnlineMode = toggleOnlineMode;
window.toggleTheme = toggleTheme;
window.openSettingsModal = openSettingsModal;
window.closeSettingsModal = closeSettingsModal;
window.updateAppSetting = updateAppSetting;
window.updateTabVisibility = updateTabVisibility;
window.rollAttack = rollAttack;
window.rollDamage = rollDamage;
window.rollSneakAttack = rollSneakAttack;
window.rollSpell = rollSpell;
window.toggleAddItemForm = toggleAddItemForm;
window.toggleLearnableFields = toggleLearnableFields;
window.addInventoryItem = addInventoryItem;
window.editItem = editItem;
window.deleteItem = deleteItem;
window.changeItemCount = changeItemCount;
window.trainItem = trainItem;
window.addProgressManual = addProgressManual;
window.trainAll = trainAll;
window.saveProgress = saveProgress;
window.openCharacterList = openCharacterList;
window.closeCharacterList = closeCharacterList;
window.deleteCharacter = deleteCharacter;
window.openCharacterCreator = openCharacterCreator;
window.closeCharacterCreator = closeCharacterCreator;
// window.goToCreatorStep = goToCreatorStep; // Функция не определена, закомментирована
window.createNewCharacter = createNewCharacter;
window.toggleInspirationPlayer = toggleInspirationPlayer;
window.toggleInspirationDM = toggleInspirationDM;
window.openExhaustionModal = openExhaustionModal;
window.closeExhaustionModal = closeExhaustionModal;
window.changeExhaustion = changeExhaustion;
window.openConditionsModal = openConditionsModal;
window.closeConditionsModal = closeConditionsModal;
window.updateConditions = updateConditions;
window.toggleEventForm = toggleEventForm;
window.addEvent = addEvent;
window.advanceEventDay = advanceEventDay;
window.deleteEvent = deleteEvent;
window.openTrainingModal = openTrainingModal;
window.closeTrainingModal = closeTrainingModal;

// Функции shortRest и longRest теперь определены в начале файла

// Отображение вкладки обучения (устаревшая - теперь используется модальное окно)
function renderTraining() {
    const container = document.getElementById('training-container');
    if (!container) return; // Контейнер больше не существует

    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();

    container.innerHTML = '';

    let hasLearnableItems = false;

    // Собираем все изучаемые предметы
    Object.keys(inventory).forEach(type => {
        inventory[type].forEach((item, index) => {
            if (item.learnable) {
                hasLearnableItems = true;
                const div = document.createElement('div');
                div.className = 'training-card';

                const progress = Math.min(100, (item.progress / item.target * 100));
                const isMastered = item.progress >= item.target;

                let statusText = '';
                let statusClass = '';
                if (isMastered) {
                    statusText = 'Освоено!';
                    statusClass = 'status-mastered';
                } else if (item.progress === 0) {
                    statusText = 'Не начато';
                    statusClass = 'status-not-started';
                } else {
                    statusText = `Прогресс: ${item.progress}/${item.target}`;
                    statusClass = 'status-in-progress';
                }

                div.innerHTML = `
                    <div class="training-header">
                        <h4>${item.name}</h4>
                        <span class="training-status ${statusClass}">${statusText}</span>
                    </div>
                    <div class="training-progress">
                        <div class="training-bar">
                            <div class="training-bar-fill" style="width: ${progress}%"></div>
                        </div>
                        <div class="training-info">
                            <span>${item.dice} + ${item.ability.toUpperCase()}</span>
                            <span>${Math.floor(progress)}%</span>
                        </div>
                    </div>
                    <div class="training-manual">
                        <label>Прогресс вручную:</label>
                        <div class="manual-progress-controls">
                            <input type="number" class="progress-input" value="${item.progress}" min="0" max="${item.target}" id="progress-${type}-${index}">
                            <span class="progress-max">/ ${item.target}</span>
                            <button class="btn-save-progress" onclick="saveProgress('${type}', ${index})">💾</button>
                        </div>
                    </div>
                    ${!isMastered
                        ? `<button class="btn-train" onclick="trainItem('${type}', ${index})" data-i18n="train">Тренировать</button>`
                        : `<button class="btn-convert" onclick="convertToAbility('${type}', ${index})">✨ Конвертировать в способность</button>`
                    }
                `;

                container.appendChild(div);
            }
        });
    });

    if (!hasLearnableItems) {
        container.innerHTML = `<div class="empty-state">
            <p>${'Нет изучаемых предметов. Добавьте их во вкладке Инвентарь!'}</p>
        </div>`;
    }
}

// Сохранение прогресса вручную
function saveProgress(type, index) {
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    const item = inventory[type][index];

    const input = document.getElementById(`progress-${type}-${index}`);
    const newProgress = parseInt(input.value);

    if (isNaN(newProgress) || newProgress < 0) {
        showRollResult('Ошибка', 'Некорректное значение', '');
        return;
    }

    const oldProgress = item.progress;
    item.progress = Math.min(newProgress, item.target);

    localStorage.setItem(inventoryKey, JSON.stringify(inventory));
    renderTraining();
    renderInventory();

    showRollResult('Прогресс обновлён', `${oldProgress} → ${item.progress}`, item.name);
}

// Тренировка одного предмета
function trainItem(type, index) {
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    const item = inventory[type][index];

    if (!item || !item.learnable || item.progress >= item.target) return;

    // Делаем бросок
    const [count, sides] = item.dice.split('d').map(Number);
    const rolls = rollMultipleDice(count, sides);
    const sum = rolls.reduce((a, b) => a + b, 0);
    const mod = getMod(item.ability);
    const total = sum + mod;

    // Добавляем к прогрессу
    const oldProgress = item.progress;
    inventory[type][index].progress = Math.min(item.progress + total, item.target);
    const newProgress = inventory[type][index].progress;

    // Сохраняем
    localStorage.setItem(inventoryKey, JSON.stringify(inventory));

    // Показываем результат
    const resultMsg = `${item.name}: +${total} (${newProgress}/${item.target})`;
    showRollResult('📚 Тренировка', resultMsg, `${item.dice}(${rolls.join(', ')}) + ${mod}`);

    // Если достигнута цель
    if (newProgress >= item.target && oldProgress < item.target) {
        const completedMsg = appSettings.language === 'en'
            ? `🎉 You have mastered: ${item.name}!`
            : `🎉 Вы овладели: ${item.name}!`;

        setTimeout(() => {
            showRollResult('✓', completedMsg, '');
        }, 1000);
    }

    // Перерисовываем
    renderTraining();
    renderInventory();
}

// Тренировка всех предметов
function trainAll() {
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();

    let trained = 0;

    Object.keys(inventory).forEach(type => {
        inventory[type].forEach((item, index) => {
            if (item.learnable && item.progress < item.target) {
                // Делаем бросок
                const [count, sides] = item.dice.split('d').map(Number);
                const rolls = rollMultipleDice(count, sides);
                const sum = rolls.reduce((a, b) => a + b, 0);
                const mod = getMod(item.ability);
                const total = sum + mod;

                // Добавляем к прогрессу
                const oldProgress = item.progress;
                inventory[type][index].progress = Math.min(item.progress + total, item.target);
                const newProgress = inventory[type][index].progress;

                trained++;

                // Показываем результат
                const resultMsg = `${item.name}: +${total} (${newProgress}/${item.target})`;
                showRollResult('📚 Тренировка', resultMsg, `${item.dice}(${rolls.join(', ')}) + ${mod}`);

                // Если достигнута цель
                if (newProgress >= item.target && oldProgress < item.target) {
                    const completedMsg = appSettings.language === 'en'
                        ? `🎉 You have mastered: ${item.name}!`
                        : `🎉 Вы овладели: ${item.name}!`;

                    setTimeout(() => {
                        showRollResult('✓', completedMsg, '');
                    }, (trained + 1) * 1000);
                }
            }
        });
    });

    if (trained === 0) {
        const msg = appSettings.language === 'en'
            ? 'No items to train!'
            : 'Нет предметов для тренировки!';
        alert(msg);
        return;
    }

    // Сохраняем
    localStorage.setItem(inventoryKey, JSON.stringify(inventory));

    // Перерисовываем
    setTimeout(() => {
        renderTraining();
        renderInventory();
    }, trained * 1000 + 500);
}

// Добавить очки вручную
function addProgressManual(type, index) {
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    const item = inventory[type][index];

    if (!item || !item.learnable || item.progress >= item.target) return;

    const pointsToAdd = prompt(`Сколько очков добавить к "${item.name}"?\nТекущий прогресс: ${item.progress}/${item.target}`, '5');

    if (pointsToAdd === null) return; // Отмена

    const points = parseInt(pointsToAdd);
    if (isNaN(points) || points <= 0) {
        alert('Введите положительное число');
        return;
    }

    // Добавляем очки
    const oldProgress = item.progress;
    inventory[type][index].progress = Math.min(item.progress + points, item.target);
    const newProgress = inventory[type][index].progress;

    // Сохраняем
    localStorage.setItem(inventoryKey, JSON.stringify(inventory));

    // Показываем результат
    showRollResult('✏️ Очки добавлены', `${item.name}: +${points}`, `${oldProgress} → ${newProgress}/${item.target}`);

    // Если достигнута цель
    if (newProgress >= item.target && oldProgress < item.target) {
        setTimeout(() => {
            showRollResult('🎉 Изучение завершено!', `Вы овладели: ${item.name}`, 'Можете конвертировать в способность');
        }, 1000);
    }

    // Перерисовываем
    renderInventory();
    renderTraining();
}

// === КОНВЕРТАЦИЯ В СПОСОБНОСТИ ===

// Открыть модальное окно конвертации
function convertToAbility(type, index) {
    console.log('🔧 convertToAbility вызвана:', type, index);
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    const item = inventory[type][index];
    console.log('📦 Предмет:', item);

    if (!item || !item.learnable || item.progress < item.target) {
        console.log('❌ Проверка не пройдена:', { item, learnable: item?.learnable, progress: item?.progress, target: item?.target });
        alert('Этот предмет еще не освоен!');
        return;
    }

    // Сохраняем информацию о предмете
    convertingItem = { type, index, item };

    // Показываем название предмета
    document.getElementById('convert-item-name').textContent = item.name;

    let suggestedName = '';
    let suggestedDescription = '';
    let suggestedUses = 1;
    let suggestedRecharge = 'long';

    // Проверяем, есть ли предварительно заданная награда
    if (item.reward && (item.reward.name || item.reward.description)) {
        // Используем заранее заданные данные
        suggestedName = item.reward.name || `Мастерство: ${item.name}`;
        suggestedDescription = item.reward.description || 'Способность не описана';
        suggestedUses = item.reward.uses || 1;
        suggestedRecharge = item.reward.recharge || 'long';
    } else {
        // Умные подсказки в зависимости от типа предмета
        if (item.name.toLowerCase().includes('веревк')) {
            suggestedName = 'Мастерство веревки';
            suggestedDescription = 'Раз в день можете совершить бросок с использованием веревки с преимуществом (бросаете 2к20, берёте больший результат). Работает для: связывания, лазания, создания ловушек, спасения союзников.';
            suggestedUses = 1;
            suggestedRecharge = 'long';
        } else if (item.name.toLowerCase().includes('оружи')) {
            suggestedName = `Владение: ${item.name}`;
            suggestedDescription = 'Получаете владение этим оружием. Можете добавлять бонус мастерства к броскам атаки.';
            suggestedUses = 0; // Пассивная способность
            suggestedRecharge = 'passive';
        } else if (item.name.toLowerCase().includes('книг') || item.name.toLowerCase().includes('том')) {
            suggestedName = `Знания из "${item.name}"`;
            suggestedDescription = 'Получили знания из книги. Опишите, какую способность или преимущество вы получили.';
            suggestedUses = 1;
            suggestedRecharge = 'long';
        } else {
            suggestedName = `Мастерство: ${item.name}`;
            suggestedDescription = `Способность, полученная от изучения предмета "${item.name}". Опишите эффект.`;
            suggestedUses = 1;
            suggestedRecharge = 'long';
        }
    }

    // Заполняем форму
    document.getElementById('ability-name').value = suggestedName;
    document.getElementById('ability-description').value = suggestedDescription;
    document.getElementById('ability-uses').value = suggestedUses;
    document.getElementById('ability-recharge').value = suggestedRecharge;

    // Добавляем слушатели для предпросмотра
    setupAbilityPreview();

    // Показываем модальное окно
    const modal = document.getElementById('convert-modal');
    modal.style.display = 'flex';
    modal.classList.add('active');

    // Обновляем предпросмотр
    updateAbilityPreview();
}

// Настройка предпросмотра способности
function setupAbilityPreview() {
    const nameInput = document.getElementById('ability-name');
    const descInput = document.getElementById('ability-description');
    const usesInput = document.getElementById('ability-uses');
    const rechargeSelect = document.getElementById('ability-recharge');

    [nameInput, descInput, usesInput, rechargeSelect].forEach(el => {
        if (el) {
            el.removeEventListener('input', updateAbilityPreview);
            el.addEventListener('input', updateAbilityPreview);
        }
    });
}

// Обновить предпросмотр способности
function updateAbilityPreview() {
    const preview = document.getElementById('ability-preview');
    const name = document.getElementById('ability-name').value.trim();
    const description = document.getElementById('ability-description').value.trim();
    const uses = parseInt(document.getElementById('ability-uses').value);
    const recharge = document.getElementById('ability-recharge').value;

    if (!name || !description) {
        preview.style.display = 'none';
        return;
    }

    preview.style.display = 'block';

    const rechargeText = {
        'short': 'после Короткого отдыха',
        'long': 'после Длинного отдыха',
        'dawn': 'на Рассвете',
        'passive': 'Пассивная способность'
    }[recharge] || 'после отдыха';

    const usesText = uses === 0 ? 'Без ограничений' : `${uses} использований в день`;

    document.querySelector('.preview-name').innerHTML = `<strong>✨ ${name}</strong>`;
    document.querySelector('.preview-description').textContent = description;
    document.querySelector('.preview-uses').innerHTML = `<small>${usesText} • Восстановление: ${rechargeText}</small>`;
}

// Закрыть модальное окно конвертации
function closeConvertModal() {
    const modal = document.getElementById('convert-modal');
    modal.style.display = 'none';
    modal.classList.remove('active');
    convertingItem = null;
}

// Сохранить способность
function saveAbility() {
    if (!convertingItem) return;

    const name = document.getElementById('ability-name').value.trim();
    const description = document.getElementById('ability-description').value.trim();
    const maxUses = parseInt(document.getElementById('ability-uses').value);
    const recharge = document.getElementById('ability-recharge').value;

    if (!name || !description) {
        alert('Заполните название и описание способности!');
        return;
    }

    // Получаем текущие способности
    const abilitiesKey = `${activeCharacterId}-learned-abilities`;
    const abilities = JSON.parse(localStorage.getItem(abilitiesKey)) || [];

    // Создаем новую способность
    const newAbility = {
        id: Date.now(),
        name,
        description,
        source: convertingItem.item.name,
        maxUses,
        currentUses: maxUses,
        recharge
    };

    abilities.push(newAbility);

    // Сохраняем
    localStorage.setItem(abilitiesKey, JSON.stringify(abilities));

    // Удаляем предмет из инвентаря (или помечаем как конвертированный)
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    inventory[convertingItem.type].splice(convertingItem.index, 1);
    localStorage.setItem(inventoryKey, JSON.stringify(inventory));

    // Закрываем модальное окно
    closeConvertModal();

    // Перерисовываем
    renderLearnedAbilities();
    renderInventory();
    renderTraining();

    showRollResult('✨ Способность создана!', `"${name}" добавлена в изученные способности`, '');
}

// Отобразить изученные способности
function renderLearnedAbilities() {
    const container = document.getElementById('learned-abilities-container');
    if (!container) return;

    const abilitiesKey = `${activeCharacterId}-learned-abilities`;
    const abilities = JSON.parse(localStorage.getItem(abilitiesKey)) || [];

    if (abilities.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Нет изученных способностей. Освойте предмет и конвертируйте его!</p></div>';
        setupContentCardDragAndDrop();
        return;
    }

    container.innerHTML = abilities.map(ability => {
        const rechargeText = {
            'short': 'Короткого отдыха',
            'long': 'Длинного отдыха',
            'dawn': 'Рассвета',
            'passive': 'Пассивная'
        }[ability.recharge] || 'Отдыха';

        const isPassive = ability.maxUses === 0;
        const usesDisplay = isPassive ? '∞' : `${ability.currentUses}/${ability.maxUses}`;
        const isAvailable = isPassive || ability.currentUses > 0;

        let usesSection = '';
        if (!isPassive) {
            usesSection = `
                <div class="ability-uses">
                    <span class="uses-count ${!isAvailable ? 'depleted' : ''}">${usesDisplay}</span>
                    <button class="use-ability-btn" onclick="useAbility(${ability.id})" ${!isAvailable ? 'disabled' : ''}>
                        ${isAvailable ? 'Использовать' : 'Недоступно'}
                    </button>
                </div>
            `;
        } else {
            usesSection = `
                <div class="ability-uses">
                    <span class="passive-badge">Пассивная</span>
                </div>
            `;
        }

        return `
            <div class="feature-card feature-learned ${!isAvailable && !isPassive ? 'depleted' : ''}" data-layout-id="ability-${escapeSkillBonusText(ability.id)}">
                <div class="ability-header">
                    <h4><svg class="flat-icon ability-title-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z"/></svg>${ability.name}</h4>
                    ${usesSection}
                </div>
                <p>${ability.description}</p>
                <p class="ability-meta"><small>Источник: ${ability.source}${!isPassive ? ' • Восстановление: ' + rechargeText : ''}</small></p>
                <button class="ability-delete-btn" onclick="deleteAbility(${ability.id})">×</button>
            </div>
        `;
    }).join('');
    setupContentCardDragAndDrop();
}

// Использовать способность
function useAbility(id) {
    const abilitiesKey = `${activeCharacterId}-learned-abilities`;
    const abilities = JSON.parse(localStorage.getItem(abilitiesKey)) || [];

    const ability = abilities.find(a => a.id === id);
    if (!ability) return;

    // Пассивные способности нельзя использовать
    if (ability.maxUses === 0) {
        showRollResult(`✨ ${ability.name}`, 'Это пассивная способность', 'Она действует постоянно');
        return;
    }

    if (ability.currentUses <= 0) {
        showRollResult(`✨ ${ability.name}`, 'Использования закончились', `Восстановится после ${ability.recharge === 'short' ? 'короткого' : 'длинного'} отдыха`);
        return;
    }

    ability.currentUses--;
    localStorage.setItem(abilitiesKey, JSON.stringify(abilities));

    renderLearnedAbilities();
    showRollResult(`✨ ${ability.name}`, 'Способность использована!', ability.maxUses === 1 ? 'До конца дня использовано' : `Осталось: ${ability.currentUses}/${ability.maxUses}`);
}

// Удалить способность
function deleteAbility(id) {
    if (!confirm('Удалить эту способность?')) return;

    const abilitiesKey = `${activeCharacterId}-learned-abilities`;
    const abilities = JSON.parse(localStorage.getItem(abilitiesKey)) || [];

    const filtered = abilities.filter(a => a.id !== id);
    localStorage.setItem(abilitiesKey, JSON.stringify(filtered));

    renderLearnedAbilities();
}

// Восстановить способности после отдыха
function restoreAbilities(restType) {
    const abilitiesKey = `${activeCharacterId}-learned-abilities`;
    const abilities = JSON.parse(localStorage.getItem(abilitiesKey)) || [];

    abilities.forEach(ability => {
        if (restType === 'short' && ability.recharge === 'short') {
            ability.currentUses = ability.maxUses;
        } else if (restType === 'long' && (ability.recharge === 'short' || ability.recharge === 'long' || ability.recharge === 'dawn')) {
            ability.currentUses = ability.maxUses;
        }
    });

    localStorage.setItem(abilitiesKey, JSON.stringify(abilities));
    renderLearnedAbilities();
}

// Экспорт функций конвертации
window.convertToAbility = convertToAbility;
window.closeConvertModal = closeConvertModal;
window.saveAbility = saveAbility;
window.useAbility = useAbility;
window.deleteAbility = deleteAbility;

console.log('🎲 Интерактивный лист персонажа загружен!');
console.log('✅ Функция convertToAbility экспортирована:', typeof window.convertToAbility);
