import { activeCharacterId } from '../characters/characters.js';
import { getCharacterInventory, renderInventory } from '../inventory/inventory.js';
import { rollMultipleDice, showRollResult } from '../rolls/rolls.js';
import { escapeSkillBonusText, getMod } from '../sheet/sheet.js';
import { appSettings } from '../settings/settings.js';
import { setupContentCardDragAndDrop } from '../layout/layout.js';

// Конвертация предметов в способности
let convertingItem = null;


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

export { addProgressManual, closeConvertModal, closeTrainingModal, convertToAbility, deleteAbility, openTrainingModal, renderLearnedAbilities, renderTraining, renderTrainingModal, restoreAbilities, saveAbility, saveProgress, trainAll, trainItem, useAbility };
