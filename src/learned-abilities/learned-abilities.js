import { getEvents } from '../journal/events.js';
import { escHtml } from '../spells/custom-content.js';
import { moveToTrash, registerRestore } from '../trash/trash.js';
import { activeCharacterId, character } from '../characters/characters.js';
import { localizedItemName, localizedSource, localizedText, onTextIndexReady } from '../i18n/stored-text-loader.js';
import { getCharacterInventory, renderInventory } from '../inventory/inventory.js';
import { rollMultipleDice, showRollResult } from '../rolls/rolls.js';
import { escapeSkillBonusText, getMod } from '../sheet/sheet.js';
import { localizedDice, t, onLocaleChange } from '../i18n/i18n.js';
import { setupContentCardDragAndDrop } from '../layout/layout.js';
import { storage } from '../storage/storage.js';
import { abilitySource } from './ability-source.js';
import { renderFeats } from '../feats/sheet-feats.js';
import { classData } from '../data/catalog/active-catalogs.js';
import { featureContext } from './feature-context.js';
import { limitedUses, readSpent, restoreSpent, setSpent, updateCounter, usesById, usesRow } from './uses.js';

// Конвертация предметов в способности
let convertingItem = null;


// === МОДАЛЬНОЕ ОКНО ОБУЧЕНИЯ ===
// After a long rest the dialog also lists the events, so their counters can be set right there.
let restEvents = false;

function openTrainingModal(options) {
    restEvents = Boolean(options?.events);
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

                div.innerHTML = `
                    <h4>${localizedItemName(character, item)}</h4>
                    <div class="training-head">
                        <div class="training-count"><span class="training-number">${item.progress}</span><span class="training-target"> / ${item.target}</span></div>
                        <div class="training-text"><strong>${t('inventory.item.progressTitle')}</strong><small>${t('inventory.item.progressRoll', { roll: `${localizedDice(item.dice)} + ${t(`creator.abilityShort.${item.ability}`)}` })}</small></div>
                    </div>
                    <div class="training-bar"><div class="training-bar-fill" style="width: ${progress}%"></div></div>
                    <div class="training-actions">
                        <button class="btn-train dice-online-only" onclick="trainItem('${type}', ${index}); renderTrainingModal()">${t('inventory.item.train')}</button>
                        <span class="progress-edit dice-offline-only">
                            <input type="number" class="progress-input" value="${item.progress}" min="0" max="${item.target}" aria-label="${t('learned.training.manual')}">
                            <span class="progress-max">/ ${item.target}</span>
                            <button class="btn-add-points" onclick="saveProgress('${type}', ${index}, this.parentElement.querySelector('input').value); renderTrainingModal()">${t('learned.training.save')}</button>
                        </span>
                    </div>
                `;

                container.appendChild(div);
            }
        });
    });

    const events = restEvents ? getEvents().sort((a, b) => a.daysLeft - b.daysLeft) : [];
    if (!hasLearnableItems && !events.length) {
        container.innerHTML = `<div class="empty-state">
            <p>${t('learned.training.empty')}</p>
        </div>`;
    }
    renderRestParts(container, events, hasLearnableItems);
}


function renderRestParts(container, events, hasLearnableItems) {
    const modal = document.getElementById('training-modal');
    const title = modal.querySelector('.modal-header h2');
    const description = modal.querySelector('.modal-description');
    title.textContent = t(restEvents ? 'learned.rest.title' : 'learned.modal.title');
    description.textContent = t(restEvents ? 'learned.rest.description' : 'learned.modal.description');
    const trainAllRow = modal.querySelector('.modal-body > .section-header');
    if (trainAllRow) trainAllRow.hidden = !hasLearnableItems;
    if (!events.length) return;

    const block = document.createElement('div');
    block.className = 'rest-events';
    block.innerHTML = `<h3>${t('learned.rest.events')}</h3>` + events.map(event => `
        <div class="event-card">
            <div class="event-header">
                <div class="event-info">
                    <strong class="event-name">${escHtml(event.name)}</strong>
                    ${event.location ? `<span class="event-location">${escHtml(event.location)}</span>` : ''}
                </div>
                <div class="event-controls">
                    <span class="event-countdown">${event.daysLeft === 0 ? t('journal.events.today') : t('journal.events.inDaysShort', { days: event.daysLeft })}</span>
                    <button class="event-btn" onclick="advanceEventDay(${event.id}, -1); renderTrainingModal()" title="${t('journal.events.subtractDay')}">−</button>
                    <button class="event-btn" onclick="advanceEventDay(${event.id}, 1); renderTrainingModal()" title="${t('journal.events.addDay')}">+</button>
                </div>
            </div>
        </div>`).join('');
    container.appendChild(block);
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
                    statusText = t('learned.training.mastered');
                    statusClass = 'status-mastered';
                } else if (item.progress === 0) {
                    statusText = t('learned.training.notStarted');
                    statusClass = 'status-not-started';
                } else {
                    statusText = t('learned.training.progress', { progress: item.progress, target: item.target });
                    statusClass = 'status-in-progress';
                }

                div.innerHTML = `
                    <div class="training-header">
                        <h4>${localizedItemName(character, item)}</h4>
                        <span class="training-status ${statusClass}">${statusText}</span>
                    </div>
                    <div class="training-progress">
                        <div class="training-bar">
                            <div class="training-bar-fill" style="width: ${progress}%"></div>
                        </div>
                        <div class="training-info">
                            <span>${localizedDice(item.dice)} + ${t(`creator.abilityShort.${item.ability}`)}</span>
                            <span>${Math.floor(progress)}%</span>
                        </div>
                    </div>
                    <div class="training-manual">
                        <label>${t('learned.training.manual')}</label>
                        <div class="manual-progress-controls">
                            <input type="number" class="progress-input" value="${item.progress}" min="0" max="${item.target}" id="progress-${type}-${index}">
                            <span class="progress-max">/ ${item.target}</span>
                            <button class="btn-save-progress" onclick="saveProgress('${type}', ${index}, this.parentElement.querySelector('input').value)">${t('learned.training.save')}</button>
                        </div>
                    </div>
                    ${!isMastered
                        ? `<button class="btn-train" onclick="trainItem('${type}', ${index})">${t('learned.training.train')}</button>`
                        : `<button class="btn-convert" onclick="convertToAbility('${type}', ${index})">${t('learned.training.convert')}</button>`
                    }
                `;

                container.appendChild(div);
            }
        });
    });

    if (!hasLearnableItems) {
        container.innerHTML = `<div class="empty-state">
            <p>${t('learned.training.emptyHint')}</p>
        </div>`;
    }
}


// Сохранение прогресса вручную
function saveProgress(type, index, value) {
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    const item = inventory[type][index];

    const newProgress = parseInt(value, 10);

    if (isNaN(newProgress) || newProgress < 0) {
        showRollResult(t('learned.training.errorTitle'), t('learned.training.invalidValue'), '');
        return;
    }

    const oldProgress = item.progress;
    item.progress = Math.min(newProgress, item.target);

    storage.setItem(inventoryKey, JSON.stringify(inventory));
    renderTraining();
    renderInventory();

    showRollResult(t('learned.training.updated'), `${oldProgress} → ${item.progress}`, item.name);
    if (item.progress >= item.target && oldProgress < item.target) {
        setTimeout(() => showRollResult(t('learned.points.doneTitle'), t('learned.points.doneMsg', { name: item.name }), t('learned.points.doneHint')), 1000);
    }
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
    storage.setItem(inventoryKey, JSON.stringify(inventory));

    // Показываем результат
    const resultMsg = `${item.name}: +${total} (${newProgress}/${item.target})`;
    showRollResult(t('learned.training.rollTitle'), resultMsg, `${localizedDice(item.dice)}(${rolls.join(', ')}) + ${mod}`);

    // Если достигнута цель
    if (newProgress >= item.target && oldProgress < item.target) {
        const completedMsg = t('learned.training.masteredMsg', { name: item.name });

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
                showRollResult(t('learned.training.rollTitle'), resultMsg, `${localizedDice(item.dice)}(${rolls.join(', ')}) + ${mod}`);

                // Если достигнута цель
                if (newProgress >= item.target && oldProgress < item.target) {
                    const completedMsg = t('learned.training.masteredMsg', { name: item.name });

                    setTimeout(() => {
                        showRollResult('✓', completedMsg, '');
                    }, (trained + 1) * 1000);
                }
            }
        });
    });

    if (trained === 0) {
        const msg = t('learned.training.nothingToTrain');
        alert(msg);
        return;
    }

    // Сохраняем
    storage.setItem(inventoryKey, JSON.stringify(inventory));

    // Перерисовываем
    setTimeout(() => {
        renderTraining();
        renderInventory();
    }, trained * 1000 + 500);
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
        alert(t('learned.convert.notMastered'));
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
        suggestedName = item.reward.name || t('learned.suggest.default.name', { name: item.name });
        suggestedDescription = item.reward.description || t('learned.suggest.noDescription');
        suggestedUses = item.reward.uses || 1;
        suggestedRecharge = item.reward.recharge || 'long';
    } else {
        // Умные подсказки в зависимости от типа предмета
        if (/веревк|rope/i.test(item.name)) {
            suggestedName = t('learned.suggest.rope.name');
            suggestedDescription = t('learned.suggest.rope.desc');
            suggestedUses = 1;
            suggestedRecharge = 'long';
        } else if (/оружи|weapon/i.test(item.name)) {
            suggestedName = t('learned.suggest.weapon.name', { name: item.name });
            suggestedDescription = t('learned.suggest.weapon.desc');
            suggestedUses = 0; // Пассивная способность
            suggestedRecharge = 'passive';
        } else if (/книг|том|book|tome/i.test(item.name)) {
            suggestedName = t('learned.suggest.book.name', { name: item.name });
            suggestedDescription = t('learned.suggest.book.desc');
            suggestedUses = 1;
            suggestedRecharge = 'long';
        } else {
            suggestedName = t('learned.suggest.default.name', { name: item.name });
            suggestedDescription = t('learned.suggest.default.desc', { name: item.name });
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

    const rechargeKey = ['short', 'long', 'dawn', 'passive'].includes(recharge) ? recharge : 'other';
    const rechargeText = t(`learned.preview.recharge.${rechargeKey}`);

    const usesText = uses === 0 ? t('learned.preview.unlimited') : t('learned.preview.usesPerDay', { count: uses });

    document.querySelector('.preview-name').innerHTML = `<strong>${name}</strong>`;
    document.querySelector('.preview-description').textContent = description;
    document.querySelector('.preview-uses').innerHTML = `<small>${t('learned.preview.line', { uses: usesText, recharge: rechargeText })}</small>`;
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
        alert(t('learned.convert.missing'));
        return;
    }

    // Получаем текущие способности
    const abilitiesKey = `${activeCharacterId}-learned-abilities`;
    const abilities = JSON.parse(storage.getItem(abilitiesKey)) || [];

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
    storage.setItem(abilitiesKey, JSON.stringify(abilities));

    // Удаляем предмет из инвентаря (или помечаем как конвертированный)
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    inventory[convertingItem.type].splice(convertingItem.index, 1);
    storage.setItem(inventoryKey, JSON.stringify(inventory));

    // Закрываем модальное окно
    closeConvertModal();

    // Перерисовываем
    renderLearnedAbilities();
    renderInventory();
    renderTraining();

    showRollResult(t('learned.convert.created'), t('learned.convert.createdMsg', { name }), '');
}


// Отобразить изученные способности
function renderLearnedAbilities() {
    const container = document.getElementById('learned-abilities-container');
    if (!container) return;

    const abilitiesKey = `${activeCharacterId}-learned-abilities`;
    const abilities = JSON.parse(storage.getItem(abilitiesKey)) || [];

    const classNames = Object.values(classData).map(entry => entry.name);
    const sources = new Map(abilities.map(ability => [ability, abilitySource(ability.source, classNames)]));
    const card = ability => {
        const rechargeKey = ['short', 'long', 'dawn', 'passive'].includes(ability.recharge) ? ability.recharge : 'other';
        const rechargeText = t(`learned.card.recharge.${rechargeKey}`);

        // A feature the rules limit gets its boxes even though it was saved as passive.
        const limited = ability.maxUses === 0 ? limitedUses(ability.name, featureContext()) : null;
        const isPassive = ability.maxUses === 0 && !limited;
        const isAvailable = isPassive || Boolean(limited) || ability.currentUses > 0;

        let usesSection = '';
        if (limited) {
            usesSection = usesRow('data-feature', limited.id, { ...limited, spent: readSpent(activeCharacterId)[limited.id]?.spent || 0 });
        } else if (!isPassive) {
            usesSection = usesRow('data-ability', escapeSkillBonusText(ability.id), { max: ability.maxUses, spent: ability.maxUses - ability.currentUses, recharge: rechargeKey });
        } else {
            usesSection = `
                <div class="ability-uses">
                    <span class="passive-badge">${t('learned.card.passive')}</span>
                </div>
            `;
        }

        // Under a source's own heading a card reads like a written feature: no star, no "passive", no source line.
        const grouped = sources.get(ability);
        if (grouped && isPassive) usesSection = '';
        const star = grouped ? '' : '<span class="flat-icon ability-title-icon ui-glyph ui-icon-sparkle" aria-hidden="true"></span>';
        // The row of uses already says when they come back, so the meta line is only about the source.
        const meta = ability.source && !grouped ? t('learned.card.source', { source: localizedSource(character, ability.source) }) : '';

        return `
            <div class="feature-card feature-learned ${!isAvailable && !isPassive ? 'depleted' : ''}" data-layout-id="ability-${escapeSkillBonusText(ability.id)}">
                <div class="ability-header">
                    <h4>${star}${localizedText(character, ability.name)}</h4>
                    ${grouped ? '' : `<button type="button" class="ability-edit-btn" data-edit-ability="${escapeSkillBonusText(ability.id)}" aria-label="${t('learned.own.edit')}">✎</button>`}
                    ${isPassive ? usesSection : ''}
                    ${grouped ? '' : `<button type="button" class="ability-delete-btn" onclick="deleteAbility(${ability.id})">×</button>`}
                </div>
                ${isPassive ? '' : usesSection}
                <p>${localizedText(character, ability.description)}</p>
                ${meta ? `<p class="ability-meta"><small>${meta}</small></p>` : ''}
            </div>
        `;
    };

    for (const kind of ['race', 'class', 'background']) {
        const own = abilities.filter(ability => sources.get(ability)?.kind === kind);
        const module = document.querySelector(`[data-notes-module="source-${kind}"]`);
        module.hidden = !own.length;
        document.getElementById(`source-${kind}-container`).innerHTML = own.map(card).join('');
        if (!own.length) continue;
        const names = [...new Set(own.map(ability => localizedText(character, sources.get(ability).name)))];
        module.querySelector('.source-title').textContent = t(`learned.section.${kind}`, { name: names.join(', ') });
    }
    const others = abilities.filter(ability => !sources.get(ability));
    container.innerHTML = others.length ? others.map(card).join('')
        : '<div class="empty-state"><p>' + t('learned.card.empty') + '</p></div>';
    setupContentCardDragAndDrop();
}


// Использовать способность
function useAbility(id) {
    const abilitiesKey = `${activeCharacterId}-learned-abilities`;
    const abilities = JSON.parse(storage.getItem(abilitiesKey)) || [];

    const ability = abilities.find(a => a.id === id);
    if (!ability) return;

    // Пассивные способности нельзя использовать
    if (ability.maxUses === 0) {
        showRollResult(`${ability.name}`, t('learned.use.passive'), t('learned.use.passiveNote'));
        return;
    }

    if (ability.currentUses <= 0) {
        showRollResult(`${ability.name}`, t('learned.use.depleted'), t(ability.recharge === 'short' ? 'learned.use.restoresShort' : 'learned.use.restoresLong'));
        return;
    }

    ability.currentUses--;
    storage.setItem(abilitiesKey, JSON.stringify(abilities));

    renderLearnedAbilities();
    showRollResult(`${ability.name}`, t('learned.use.used'), ability.maxUses === 1 ? t('learned.use.oneUse') : t('learned.use.remaining', { current: ability.currentUses, max: ability.maxUses }));
}


// Удалить способность
function deleteAbility(id) {
    if (!confirm(t('learned.delete.confirm'))) return;

    const abilitiesKey = `${activeCharacterId}-learned-abilities`;
    const abilities = JSON.parse(storage.getItem(abilitiesKey)) || [];

    const index = abilities.findIndex(a => a.id === id);
    if (index < 0) return;
    const [ability] = abilities.splice(index, 1);
    storage.setItem(abilitiesKey, JSON.stringify(abilities));

    renderLearnedAbilities();
    moveToTrash(activeCharacterId, 'ability', localizedText(character, ability.name), { index, ability });
}

registerRestore('ability', ({ index, ability }) => {
    const abilities = readAbilities();
    abilities.splice(index, 0, ability);
    storage.setItem(`${activeCharacterId}-learned-abilities`, JSON.stringify(abilities));
    renderLearnedAbilities();
});


// A ticked box is a use spent, as on spell slots. Feats draw the same boxes.
globalThis.document?.addEventListener('change', event => {
    const box = event.target.closest?.('input[data-feature], input[data-ability]');
    if (!box) return;
    const { feature, ability: id } = box.dataset;
    const spent = document.querySelectorAll(`input[${feature ? `data-feature="${feature}"` : `data-ability="${id}"`}]:checked`).length;
    updateCounter(box.closest('.feature-uses-row'));
    if (feature) {
        const uses = usesById(feature, featureContext());
        if (uses) setSpent(activeCharacterId, uses, spent);
        return;
    }
    const abilities = readAbilities();
    const ability = abilities.find(one => String(one.id) === id);
    if (!ability) return;
    ability.currentUses = Math.max(0, ability.maxUses - spent);
    storage.setItem(`${activeCharacterId}-learned-abilities`, JSON.stringify(abilities));
});


// === The player's own ability: added or edited by the pencil ===
const field = id => document.getElementById(id);
let editedAbility = null;

const readAbilities = () => JSON.parse(storage.getItem(`${activeCharacterId}-learned-abilities`)) || [];
const closeAbilityModal = () => field('ability-modal').classList.remove('active');

function openAbilityModal(id = null) {
    const ability = readAbilities().find(one => String(one.id) === String(id));
    editedAbility = ability ? ability.id : null;
    field('ability-name').value = ability ? localizedText(character, ability.name) : '';
    field('ability-text').value = ability ? localizedText(character, ability.description) : '';
    field('ability-uses').value = ability?.maxUses ?? 0;
    field('ability-recharge').value = ['short', 'long', 'dawn'].includes(ability?.recharge) ? ability.recharge : 'long';
    field('ability-modal').classList.add('active');
    field('ability-name').focus();
}

function saveOwnAbility() {
    const name = field('ability-name').value.trim();
    if (!name) { alert(t('learned.own.nameRequired')); return; }
    const abilities = readAbilities();
    const old = abilities.find(one => one.id === editedAbility);
    const maxUses = Math.max(0, parseInt(field('ability-uses').value, 10) || 0);
    const ability = {
        ...(old || { id: Date.now(), source: '' }),
        name,
        description: field('ability-text').value.trim(),
        maxUses,
        currentUses: old && old.maxUses === maxUses ? old.currentUses : maxUses,
        recharge: maxUses ? field('ability-recharge').value : 'passive'
    };
    if (old) abilities[abilities.indexOf(old)] = ability;
    else abilities.push(ability);
    storage.setItem(`${activeCharacterId}-learned-abilities`, JSON.stringify(abilities));
    closeAbilityModal();
    renderLearnedAbilities();
}

const onClick = (id, handler) => globalThis.document?.getElementById(id)?.addEventListener('click', handler);
onClick('ability-add', () => openAbilityModal());
onClick('ability-save', saveOwnAbility);
onClick('ability-cancel', closeAbilityModal);
onClick('ability-close', closeAbilityModal);
onClick('learned-abilities-container', event => {
    const button = event.target.closest('[data-edit-ability]');
    if (button) openAbilityModal(button.dataset.editAbility);
});


// Восстановить способности после отдыха
function restoreAbilities(restType) {
    const abilitiesKey = `${activeCharacterId}-learned-abilities`;
    const abilities = JSON.parse(storage.getItem(abilitiesKey)) || [];

    abilities.forEach(ability => {
        if (restType === 'short' && ability.recharge === 'short') {
            ability.currentUses = ability.maxUses;
        } else if (restType === 'long' && (ability.recharge === 'short' || ability.recharge === 'long' || ability.recharge === 'dawn')) {
            ability.currentUses = ability.maxUses;
        }
    });

    storage.setItem(abilitiesKey, JSON.stringify(abilities));
    restoreSpent(activeCharacterId, restType);
    renderLearnedAbilities();
    renderFeats();
}

onLocaleChange(renderLearnedAbilities);
onTextIndexReady(renderLearnedAbilities);
onLocaleChange(renderTraining);

export { closeConvertModal, closeTrainingModal, convertToAbility, deleteAbility, openTrainingModal, renderLearnedAbilities, renderTraining, renderTrainingModal, restoreAbilities, saveAbility, saveProgress, trainAll, trainItem, useAbility };
