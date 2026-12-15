import { activeCharacterId } from '../characters/characters.js';
import { getWeaponTypeAndProperties } from '../sheet/sheet.js';
import { appSettings } from '../settings/settings.js';
import { renderWeaponAttacks } from '../spells/custom-content.js';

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

export { addInventoryItem, changeItemCount, defaultInventory, deleteItem, editItem, getCharacterInventory, renderInventory, toggleAddItemForm, toggleLearnableFields };
