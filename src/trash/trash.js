// "Recently deleted": what the player removed from a sheet, to be given back. The last 20 per Character are kept
// under "<id>-trash". Each kind of thing registers how it is put back.
import { storage } from '../storage/storage.js';
import { onLocaleChange, t } from '../i18n/i18n.js';

const LIMIT = 20;
const TOAST_MS = 8000;
const restorers = {};
let shownFor = null;
let timer = null;

const key = characterId => `${characterId}-trash`;

function readTrash(characterId) {
    try {
        const list = JSON.parse(storage.getItem(key(characterId)));
        return Array.isArray(list) ? list : [];
    } catch (error) {
        return [];
    }
}

const writeTrash = (characterId, list) => storage.setItem(key(characterId), JSON.stringify(list));

const addEntry = (list, entry) => [entry, ...list].slice(0, LIMIT);

const registerRestore = (kind, restore) => { restorers[kind] = restore; };

function moveToTrash(characterId, kind, label, data) {
    const entry = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, kind, label, data };
    writeTrash(characterId, addEntry(readTrash(characterId), entry));
    showToast(characterId, entry);
}

function restore(characterId, entryId) {
    const list = readTrash(characterId);
    const entry = list.find(one => one.id === entryId);
    if (!entry || !restorers[entry.kind]) return;
    restorers[entry.kind](entry.data);
    writeTrash(characterId, list.filter(one => one.id !== entryId));
    hideToast();
    if (shownFor === characterId) renderTrash(characterId);
}

function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
}

function restoreButton(characterId, entry) {
    const button = element('button', 'trash-restore', t('settings.trash.restore'));
    button.type = 'button';
    button.addEventListener('click', () => restore(characterId, entry.id));
    return button;
}

function hideToast() {
    clearTimeout(timer);
    document.getElementById('trash-toast')?.remove();
}

function showToast(characterId, entry) {
    hideToast();
    const toast = element('div', 'trash-toast');
    toast.id = 'trash-toast';
    toast.setAttribute('role', 'status');
    toast.append(element('span', '', t(entry.kind === 'happened' ? 'settings.trash.archived' : 'settings.trash.deleted', { name: entry.label })), restoreButton(characterId, entry));
    document.body.append(toast);
    timer = setTimeout(hideToast, TOAST_MS);
}

// The list in the settings dialog.
function renderTrash(characterId) {
    const container = document.getElementById('trash-list');
    if (!container) return;
    shownFor = characterId;
    const list = readTrash(characterId);
    if (!list.length) {
        container.replaceChildren(element('p', 'settings-hint', t('settings.trash.empty')));
        return;
    }
    container.replaceChildren(...list.map(entry => {
        const row = element('div', 'trash-row');
        const name = element('span', 'trash-name', entry.label);
        name.append(element('small', '', t(`settings.trash.kind.${entry.kind}`)));
        row.append(name, restoreButton(characterId, entry));
        return row;
    }));
}

globalThis.document && onLocaleChange(() => shownFor && renderTrash(shownFor));

export { addEntry, moveToTrash, registerRestore, renderTrash, restore };
