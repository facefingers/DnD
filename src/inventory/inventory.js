import { moveToTrash, registerRestore } from '../trash/trash.js';
import { getDefaultInventory } from '../seed/seeds.js';
import { getLocale } from '../i18n/i18n.js';
import { readDamage, writeDamage } from './weapon-damage.js';
import { activeCharacterId, character } from '../characters/characters.js';
import { localizedDetail, localizedItemName, onTextIndexReady } from '../i18n/stored-text-loader.js';
import { getWeaponProficiencyStatus, getWeaponTypeAndProperties } from '../sheet/sheet.js';
import { localizedDice, t, onLocaleChange } from '../i18n/i18n.js';
import { renderWeaponAttacks } from '../spells/custom-content.js';
import { storage } from '../storage/storage.js';
import { inventoryColumns } from './columns.js';
import { carriedWeight, carryingCapacity, weightLookup } from './weight.js';

// Начальный инвентарь с категориями



const INVENTORY_CATEGORIES = {
    weapon: 'Оружие',
    armor: 'Броня',
    tool: 'Инструменты',
    consumable: 'Расходники',
    ingredient: 'Ингредиенты',
    misc: 'Разное'
};


// Every inventory write goes through here so the sheet can react (armor class follows the worn armor).
function saveInventory(inventory, key = `${activeCharacterId}-inventory`) {
    storage.setItem(key, JSON.stringify(inventory));
    document.dispatchEvent(new CustomEvent('inventory-saved'));
}

function getCharacterInventory(characterId = activeCharacterId) {
    const saved = storage.getItem(`${characterId}-inventory`);
    const inventory = saved ? JSON.parse(saved) : getDefaultInventory(activeCharacterId);
    Object.keys(INVENTORY_CATEGORIES).forEach(type => {
        if (!Array.isArray(inventory[type])) inventory[type] = [];
    });
    return inventory;
}


function getInventoryCategoryOrder() {
    const defaults = Object.keys(INVENTORY_CATEGORIES);
    const saved = storage.getItem(`${activeCharacterId}-inventory-category-order`);
    if (!saved) return defaults;
    try {
        const order = JSON.parse(saved);
        return [...new Set([...(Array.isArray(order) ? order : []).filter(type => defaults.includes(type)), ...defaults])];
    } catch (error) {
        return defaults;
    }
}


function saveInventoryCategoryOrder(order) {
    storage.setItem(`${activeCharacterId}-inventory-category-order`, JSON.stringify(order));
}


const columnsKey = () => `${activeCharacterId}-inventory-category-columns`;

function getInventoryColumns(inventory = getCharacterInventory()) {
    const counts = Object.fromEntries(Object.keys(INVENTORY_CATEGORIES).map(type => [type, inventory[type]?.length || 0]));
    let saved;
    try { saved = JSON.parse(storage.getItem(columnsKey())); } catch (error) { saved = null; }
    return inventoryColumns(getInventoryCategoryOrder(), counts, saved);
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
        if (!block) {
            // A category may be dropped on the free space under a column.
            if (event.target.closest('.inventory-column') && event.dataTransfer.types.includes(INVENTORY_CATEGORY_DRAG_TYPE)) event.preventDefault();
            return;
        }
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
        if (!block) {
            const column = event.target.closest('.inventory-column');
            const moved = event.dataTransfer.getData(INVENTORY_CATEGORY_DRAG_TYPE);
            if (!column || !moved) return;
            event.preventDefault();
            moveInventoryCategoryToColumn(moved, Number(column.dataset.column));
            return;
        }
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

    saveInventory(inventory);
    renderInventory();
}


function moveInventoryCategory(fromType, toType, after = false) {
    if (fromType === toType || !INVENTORY_CATEGORIES[fromType] || !INVENTORY_CATEGORIES[toType]) return;
    const order = getInventoryCategoryOrder();
    const fromIndex = order.indexOf(fromType);
    const toIndex = order.indexOf(toType);
    if (fromIndex < 0 || toIndex < 0) return;
    // It joins the column of the category it is dropped on.
    const columns = getInventoryColumns();
    storage.setItem(columnsKey(), JSON.stringify({ ...columns, [fromType]: columns[toType] }));

    const [category] = order.splice(fromIndex, 1);
    let insertAt = toIndex + (after ? 1 : 0);
    if (fromIndex < insertAt) insertAt -= 1;
    order.splice(insertAt, 0, category);
    saveInventoryCategoryOrder(order);
    renderInventory();
}


function moveInventoryCategoryToColumn(type, column) {
    if (!INVENTORY_CATEGORIES[type]) return;
    storage.setItem(columnsKey(), JSON.stringify({ ...getInventoryColumns(), [type]: column }));
    saveInventoryCategoryOrder([...getInventoryCategoryOrder().filter(one => one !== type), type]);
    renderInventory();
}


// The equipment lists of the character's edition, in both locales, so an item is found by whichever name it was saved.
const EQUIPMENT_LISTS = {
    '2014': [() => import('../data/catalog/2014/ru/equipment.js'), () => import('../data/catalog/2014/en/equipment.js')],
    '2024': [() => import('../data/catalog/2024/ru/equipment.js'), () => import('../data/catalog/2024/en/equipment.js')]
};
const lookups = {};
function weightsFor(edition) {
    if (!(edition in lookups)) {
        lookups[edition] = null;
        Promise.all((EQUIPMENT_LISTS[edition] || EQUIPMENT_LISTS['2014']).map(load => load()))
            .then(modules => { lookups[edition] = weightLookup(modules.map(module => module.EQUIPMENT)); renderWeight(); })
            .catch(error => { console.error(error); delete lookups[edition]; });
    }
    return lookups[edition];
}

function renderWeight() {
    const line = document.getElementById('inventory-weight');
    if (!line || !character) return;
    const lookup = weightsFor(character.edition || '2014');
    if (!lookup) return;
    const money = JSON.parse(storage.getItem(`${activeCharacterId}-money`)) || character.money;
    const { total, unknown } = carriedWeight(getCharacterInventory(), money, lookup);
    const max = carryingCapacity(character.str);
    line.textContent = t('inventory.weight.line', { total, max });
    if (unknown) line.textContent += ` · ${t('inventory.weight.unknown', { count: unknown })}`;
    line.classList.toggle('over', total > max);
    if (total > max) {
        const note = document.createElement('span');
        note.className = 'inventory-weight-note';
        note.textContent = t('inventory.weight.over', { drag: max * 2 });
        line.appendChild(note);
    }
}


// The weight field shows what is counted: the player's own figure, else the catalog's.
let shownWeight = '';
const weightInput = () => document.getElementById('item-weight-input');

function showWeight(item) {
    shownWeight = String(item.weight ?? weightsFor(character.edition || '2014')?.(item) ?? '');
    weightInput().value = shownWeight;
}

// A new item typed by its catalog name gets the weight at once, unless the player has typed one.
document.getElementById('item-name-input')?.addEventListener('change', event => {
    if (!editingItem && weightInput().value === shownWeight) showWeight({ name: event.target.value });
});


function renderInventory() {
    // The item being edited was deleted or moved: saving would overwrite a different one.
    if (editingItem) {
        const now = getCharacterInventory()[editingItem.type]?.[editingItem.index];
        if (now?.name !== editingItem.name) toggleAddItemForm();
    }
    renderInventoryList();
    renderWeight();
}


function renderInventoryList() {
    const container = document.getElementById('inventory-container');
    if (!container) return;
    const inventory = getCharacterInventory();
    container.innerHTML = '';
    bindInventoryDragAndDrop(container);

    const places = getInventoryColumns(inventory);
    const columns = [0, 1].map(column => {
        const element = document.createElement('div');
        element.className = 'inventory-column';
        element.dataset.column = column;
        container.appendChild(element);
        return element;
    });

    getInventoryCategoryOrder().forEach((type, position) => {
        const items = inventory[type];
        const block = document.createElement('div');
        block.className = `inventory-category-block${items.length ? '' : ' empty'}`;
        block.dataset.categoryBlock = type;
        block.style.order = position; // the one-column phone layout keeps the plain order

        const header = document.createElement('div');
        header.className = 'category-header';
        // The whole heading is what a category is dragged by.
        header.draggable = true;
        header.dataset.categoryDrag = type;
        header.title = t('inventory.drag.categoryTitle');
        header.innerHTML = `
            <span class="item-category category-${type}">${t(`inventory.category.${type}`)}</span>
            <span class="category-count">${items.length}</span>
        `;
        block.appendChild(header);

        items.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'inventory-item';
            div.setAttribute('data-category', type);
            div.dataset.inventoryIndex = index;
            div.draggable = true;
            div.title = t('inventory.item.dragTitle');
            div.classList.add(`category-${type}`);
            if (item.equipped) div.classList.add('equipped');
            if (item.learnable) div.classList.add('learnable');
            if (item.learnable && Number(item.progress) >= Number(item.target)) div.classList.add('learnable-ready');

            // Формируем описание
            let detailText = localizedDetail(character, item.detail || '');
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

            let content = `<div class="item-main-row">
                <span class="inventory-item-drag-handle" aria-hidden="true" title="${t('inventory.item.handleTitle')}">⠿</span>
                <div class="item-name-wrapper">
                    <span class="item-name">`;
            let marks = '';
            // The square is the proficiency mark, the same as on the attack cards (unknown weapons count as proficient).
            if (type === 'weapon' && getWeaponProficiencyStatus(item) !== false) marks += `<span class="prof-mark" role="img" aria-label="${t('combat.weapon.proficient')}" title="${t('combat.weapon.proficient')}"></span>`;
            if (item.equipped) marks += `<span class="equip-mark" role="img" aria-label="${t('inventory.form.equipped')}" title="${t('inventory.form.equipped')}"></span>`;
            if (item.learnable) marks += `<span class="learnable-badge" title="${t('inventory.item.learnable')}" aria-label="${t('inventory.item.learnable')}"><span class="flat-icon ui-glyph ui-icon-book" aria-hidden="true"></span></span>`;
            // The last word and the marks wrap together, so no mark is left alone on a line.
            const name = String(localizedItemName(character, item));
            const cut = marks ? name.lastIndexOf(' ') + 1 : name.length;
            content += `${name.slice(0, cut)}<span class="item-name-tail">${name.slice(cut)}${marks}</span>`;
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

            content += `<button class="item-edit" onclick="editItem('${type}', ${index})" aria-label="${t('inventory.item.edit')}">✎</button>
            <button class="item-delete desktop-only" onclick="deleteItem('${type}', ${index})" aria-label="${t('inventory.item.delete')}">×</button>
            </div></div>`;

            if (item.learnable) {
                const progress = Math.min(100, item.progress / item.target * 100).toFixed(0);
                const isCompleted = item.progress >= item.target;

                content += `
                <div class="learn-progress">
                    <div class="learn-controls">
                        <div class="learn-count"><span class="learn-number">${item.progress}</span><span class="learn-target"> / ${item.target}</span></div>
                        <div class="learn-text"><strong>${t('inventory.item.progressTitle')}</strong><small>${t('inventory.item.progressRoll', { roll: `${localizedDice(item.dice)} + ${t(`creator.abilityShort.${item.ability}`)}` })}</small></div>
                        <div class="learn-buttons">
                            ${!isCompleted ? `
                                <button class="btn-add-progress dice-offline-only" onclick="openTrainingModal()">${t('learned.training.edit')}</button>
                            ` : `
                                <button class="btn-convert-small" onclick='convertToAbility("${type}", ${index})' title="${t('inventory.item.convertTitle')}"><span class="flat-icon ability-ready-icon ui-glyph ui-icon-sparkle" aria-hidden="true"></span> ${t('inventory.item.convert')}</button>
                            `}
                        </div>
                    </div>
                    <div class="learn-bar"><div class="learn-bar-fill" style="width: ${progress}%"></div></div>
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
                            if (confirm(t('inventory.item.deleteConfirm', { name: item.name }))) {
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
            emptyHint.textContent = t('inventory.item.emptyDropzone');
            block.appendChild(emptyHint);
        }
        columns[places[type]].appendChild(block);
    });

    if (typeof renderWeaponAttacks === 'function') renderWeaponAttacks();
}


// Переменная для отслеживания режима редактирования
let editingItem = null;

// The one dialog serves both a new item and an edited one.
function setItemModal(open) {
    document.getElementById('item-modal').classList.toggle('active', open);
}

// Unless the player ticks it themselves, the box follows what the class is proficient with.
function syncProficiencyBox(item) {
    const box = document.getElementById('item-proficient-input');
    delete box.dataset.touched;
    box.checked = getWeaponProficiencyStatus(item);
}

globalThis.document?.addEventListener('input', event => {
    if (event.target.id === 'item-proficient-input') event.target.dataset.touched = 'yes';
    if (event.target.id === 'item-name-input' && !editingItem) {
        const box = document.getElementById('item-proficient-input');
        if (!box.dataset.touched) box.checked = getWeaponProficiencyStatus({ name: event.target.value });
    }
});


function toggleAddItemForm() {
    const isVisible = document.getElementById('item-modal').classList.contains('active');

    if (isVisible) {
        setItemModal(false);
        editingItem = null;
        document.getElementById('item-name-input').value = '';
        document.getElementById('item-detail-input').value = '';
        document.getElementById('item-count-input').value = '1';
        weightInput().value = shownWeight = '';
        document.getElementById('item-equipped-input').checked = false;
        document.getElementById('item-learnable-input').checked = false;
        document.getElementById('learnable-fields').style.display = 'none';
        // Очищаем поля награды
        document.getElementById('item-reward-name-input').value = '';
        document.getElementById('item-reward-desc-input').value = '';
        document.getElementById('item-reward-uses-input').value = '1';
        document.getElementById('item-reward-recharge-input').value = 'long';
    } else {
        fillDamageFields('');
        toggleWeaponFields();
        syncProficiencyBox({ name: '' });
        setItemModal(true);
        document.getElementById('item-name-input').focus();
    }
}


// What the damage fields showed when the form opened; untouched fields leave the description as typed.
let shownDamage = '1:0';
const damageCount = () => document.getElementById('item-damage-count-input');
const damageSides = () => document.getElementById('item-damage-sides-input');
const typedDamage = () => `${parseInt(damageCount().value, 10) || 1}:${damageSides().value}`;

function fillDamageFields(detail) {
    const { count, sides } = readDamage(detail);
    damageCount().value = count || 1;
    // A die the list lacks (d100) shows as none, and stays in the description.
    damageSides().value = [4, 6, 8, 10, 12].includes(sides) ? sides : 0;
    shownDamage = typedDamage();
}


function toggleWeaponFields() {
    const isWeapon = document.getElementById('item-type-input').value === 'weapon';
    document.getElementById('item-damage-fields').style.display = isWeapon ? 'block' : 'none';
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
    editingItem = { type, index, name: item.name };

    // Заполняем форму
    document.getElementById('item-name-input').value = localizedItemName(character, item);
    document.getElementById('item-type-input').value = type;
    document.getElementById('item-detail-input').value = localizedDetail(character, item.detail || '');
    document.getElementById('item-count-input').value = item.count || 1;
    showWeight(item);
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
    document.getElementById('learnable-fields').style.display = item.learnable ? 'block' : 'none';
    fillDamageFields(item.detail);
    toggleWeaponFields();
    syncProficiencyBox(item);
    setItemModal(true);
    document.getElementById('item-name-input').focus();
}


function addInventoryItem() {
    let name = document.getElementById('item-name-input').value.trim();
    const type = document.getElementById('item-type-input').value;
    let detail = document.getElementById('item-detail-input').value.trim();
    const count = parseInt(document.getElementById('item-count-input').value) || 1;
    const equipped = document.getElementById('item-equipped-input').checked;
    const learnable = document.getElementById('item-learnable-input').checked;

    if (!name) {
        const msg = t('inventory.alert.nameRequired');
        alert(msg);
        return;
    }

    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    if (!inventory[type]) inventory[type] = [];

    // The form shows translated text: a field left as shown keeps what is stored, so it goes on following the language.
    const edited = editingItem ? inventory[editingItem.type]?.[editingItem.index] : null;
    const renamed = !edited || name !== localizedItemName(character, edited);
    if (!renamed) name = edited.name;
    if (edited && detail === localizedDetail(character, edited.detail || '')) detail = edited.detail || '';

    if (type === 'weapon' && typedDamage() !== shownDamage) {
        const [dice, sides] = typedDamage().split(':').map(Number);
        detail = writeDamage(detail, dice, sides, getLocale() === 'ru' ? 'к' : 'd');
    }

    const item = { name, detail, count, equipped };
    // A catalog figure left as shown is not stored; a renamed item keeps it, since its name no longer finds it.
    const weight = parseFloat(weightInput().value);
    const fromCatalog = weightInput().value === shownWeight && edited?.weight === undefined && !(edited && renamed);
    if (weight >= 0 && !fromCatalog) item.weight = weight;
    // Editing keeps what the form does not show. A renamed item is no longer the catalog's.
    if (edited?.itemId && !renamed) item.itemId = edited.itemId;
    for (const key of ['description', 'proficient', 'attackAbility', 'damageAbility']) {
        if (edited?.[key] !== undefined) item[key] = edited[key];
    }

    const proficientBox = document.getElementById('item-proficient-input');
    if (type === 'weapon' && proficientBox.dataset.touched) item.proficient = proficientBox.checked;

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
                name: rewardName || t('inventory.reward.defaultName', { name }),
                description: rewardDesc || t('inventory.reward.noDescription'),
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

    // An edited item keeps its place in the list; a new one, or one moved to another category, goes to the end.
    if (editingItem && editingItem.type === type) {
        inventory[type].splice(editingItem.index, 1, item);
    } else {
        if (editingItem) inventory[editingItem.type].splice(editingItem.index, 1);
        inventory[type].push(item);
    }

    saveInventory(inventory, inventoryKey);

    toggleAddItemForm();
    renderInventory();
}


function changeItemCount(type, index, delta) {
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();

    if (!inventory[type][index]) return;

    const newCount = inventory[type][index].count + delta;

    // Если количество становится 0, удаляем предмет
    if (newCount <= 0) {
        const confirmMsg = t('inventory.confirm.removeCompletely');

        if (confirm(confirmMsg)) {
            inventory[type].splice(index, 1);
        } else {
            return;
        }
    } else {
        inventory[type][index].count = newCount;
    }

    saveInventory(inventory, inventoryKey);
    renderInventory();
}


function deleteItem(type, index) {
    const confirmMsg = t('inventory.confirm.delete');

    if (!confirm(confirmMsg)) return;

    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    const [item] = inventory[type].splice(index, 1);
    saveInventory(inventory, inventoryKey);
    renderInventory();
    if (item) moveToTrash(activeCharacterId, 'item', item.name, { type, index, item });
}

registerRestore('item', ({ type, index, item }) => {
    const inventory = getCharacterInventory();
    inventory[type].splice(index, 0, item);
    saveInventory(inventory);
    renderInventory();
});

onLocaleChange(renderInventory);
onTextIndexReady(renderInventory);

export { addInventoryItem, changeItemCount, deleteItem, editItem, getCharacterInventory, renderInventory, renderWeight, toggleAddItemForm, toggleLearnableFields, toggleWeaponFields };
