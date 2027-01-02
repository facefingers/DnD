import { headingName } from './i18n/i18n.js';
import { injectPinnedContent } from './characters/pinned-content.js';
import { fitMobileCharacterName, updateAllCalculations } from './sheet/sheet.js';
import { loadAppSettings } from './settings/settings.js';
import { activeCharacterId, character, loadCharacters } from './characters/characters.js';
import { renderInventory } from './inventory/inventory.js';
import { renderMoney } from './money/money.js';
import { renderLearnedAbilities, renderTraining } from './learned-abilities/learned-abilities.js';
import { renderWeaponAttacks } from './spells/custom-content.js';
import { loadConditions, loadInspiration, updateExhaustionDisplay } from './status/status.js';
import { renderEvents } from './journal/events.js';
import { renderNotes } from './notes/notes.js';
import { renderPlayTips } from './playtips/playtips.js';
import { renderProficiencies } from './proficiencies/proficiencies.js';
import { renderFeats } from './feats/sheet-feats.js';
import { applyNotesModuleOrder, applyTabOrder, revealActiveTab, setActiveTab, setupLayoutDragAndDrop } from './layout/layout.js';
import { storage } from './storage/storage.js';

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
        // The name is measured as drawn, so again once its typeface has arrived.
        document.fonts?.addEventListener('loadingdone', fitMobileCharacterName);
        syncMobileHeaderHeight();
    }

    // The thin bar with hit points and AC shows only while the header itself is out of sight.
    if (mobileHeader && typeof IntersectionObserver !== 'undefined') {
        new IntersectionObserver(([entry]) => {
            document.body.classList.toggle('header-scrolled-away', !entry.isIntersecting);
        }).observe(mobileHeader);
    }
    // Tab widths change once the typeface arrives.
    document.fonts?.addEventListener('loadingdone', revealActiveTab);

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
    injectPinnedContent();

    // Устанавливаем имя персонажа
    const nameDisplay = document.getElementById('character-name-display');
    if (nameDisplay) {
        nameDisplay.textContent = headingName(character.name);
    }
    const editionTag = document.getElementById('character-edition-display');
    if (editionTag) editionTag.textContent = `5e · ${character.edition || '2014'}`;

    // Загружаем хиты текущего персонажа
    const savedHP = storage.getItem(`${activeCharacterId}-hp`);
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
    renderNotes();
    renderPlayTips();
    renderProficiencies();
    renderFeats();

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
    const savedTab = storage.getItem('activeTab');
    const firstVisibleTab = [...tabs].find(tab => !tab.hidden);
    const savedTabButton = savedTab ? document.querySelector(`.tabs .tab[data-tab="${savedTab}"]`) : null;
    setActiveTab(savedTabButton && !savedTabButton.hidden ? savedTab : firstVisibleTab?.dataset.tab);

    // Слоты заклинаний
    document.querySelectorAll('.spell-slot-check').forEach((slot, index) => {
        const savedState = storage.getItem(`spell-slot-${index}`);
        if (savedState === 'checked') slot.checked = true;

        slot.addEventListener('change', () => {
            storage.setItem(`spell-slot-${index}`, slot.checked ? 'checked' : 'unchecked');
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
