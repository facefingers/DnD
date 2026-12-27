import { activeCharacterId } from '../characters/characters.js';
import { appSettings } from '../settings/settings.js';
import { storage } from '../storage/storage.js';
import { onLocaleChange, t } from '../i18n/i18n.js';

const DEFAULT_TAB_ORDER = ['stats', 'combat', 'guide', 'spells', 'inventory', 'notes', 'journal'];

const DEFAULT_NOTES_MODULE_ORDER = ['notes', 'proficiencies', 'tips', 'feats', 'racial', 'class', 'source-race', 'source-class', 'source-background', 'learned', 'personality', 'info'];

const TAB_DRAG_TYPE = 'application/x-dnd-sheet-tab';

const NOTES_MODULE_DRAG_TYPE = 'application/x-dnd-notes-module';

const SORTABLE_CARD_DRAG_TYPE = 'application/x-dnd-sortable-card';


function readCharacterLayoutOrder(key, defaults) {
    try {
        const saved = JSON.parse(storage.getItem(`${activeCharacterId}-${key}`) || 'null');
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
    storage.setItem(`${activeCharacterId}-tab-order`, JSON.stringify(order));
}


function setActiveTab(targetTab) {
    const tab = document.querySelector(`.tabs .tab[data-tab="${targetTab}"]`);
    if (!tab || tab.hidden) return;
    document.body.dataset.activeTab = targetTab;
    document.querySelectorAll('.tabs .tab').forEach(item => item.classList.toggle('active', item === tab));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.toggle('active', content.id === targetTab));
    storage.setItem('activeTab', targetTab);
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
        tab.title = appSettings.tabReorderEnabled ? t('sheet.layout.tabDrag') : '';
        tab.querySelector('.tab-drag-handle')?.remove();
        const visibilityToggle = document.querySelector(`[data-setting-tab="${tab.dataset.tab}"]`);
        if (visibilityToggle) visibilityToggle.checked = !hidden;
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.hidden = appSettings.hiddenTabs.includes(content.id);
    });

    const reorderToggle = document.getElementById('setting-tab-reorder');
    if (reorderToggle) reorderToggle.checked = Boolean(appSettings.tabReorderEnabled);
    const activeTab = document.body.dataset.activeTab || storage.getItem('activeTab');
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
    storage.setItem(`${activeCharacterId}-notes-module-order`, JSON.stringify(order));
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
            handle.title = t('sheet.layout.cardDrag');
            handle.setAttribute('aria-hidden', 'true');
            title.prepend(handle);
        }
    });

    const byId = new Map(items.map(item => [item.dataset.sortableId, item]));
    try {
        const saved = JSON.parse(storage.getItem(`${activeCharacterId}-card-order-${scope}`) || '[]');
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
        storage.setItem(`${activeCharacterId}-card-order-${payload.scope}`, JSON.stringify(order));
    });
    container.addEventListener('dragend', () => clearLayoutDropIndicators(container));
}


function setupContentCardDragAndDrop() {
    document.querySelectorAll('#combat [data-sortable-group], #guide [data-sortable-group]').forEach(group => {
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

export { applyNotesModuleOrder, applyTabOrder, applyTabPreferences, setActiveTab, setupContentCardDragAndDrop, setupLayoutDragAndDrop };


// Tab and card-handle tooltips are set from JS, so refresh them when the Locale changes.
onLocaleChange(() => {
    document.querySelectorAll('.tabs .tab').forEach(tab => {
        tab.title = appSettings.tabReorderEnabled ? t('sheet.layout.tabDrag') : '';
    });
    document.querySelectorAll('.sortable-card-handle').forEach(handle => {
        handle.title = t('sheet.layout.cardDrag');
    });
});
