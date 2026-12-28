// Free-form notes on the "Notes and traits" tab. Stored per Character under "<id>-notes" as
// [{ text, timestamp }]; the Character creator writes the starting ones.
import { moveToTrash, registerRestore } from '../trash/trash.js';
import { activeCharacterId } from '../characters/characters.js';
import { storage } from '../storage/storage.js';
import { onLocaleChange, t } from '../i18n/i18n.js';

const storageKey = () => `${activeCharacterId}-notes`;

function getNotes() {
    try {
        const notes = JSON.parse(storage.getItem(storageKey()));
        return Array.isArray(notes) ? notes : [];
    } catch (error) {
        return [];
    }
}

const saveNotes = notes => storage.setItem(storageKey(), JSON.stringify(notes));

// A note reads like an inventory item: its first line is the name, the rest is the detail under it.
// Writing and changing happen in the dialog.
let editingIndex = null;

const byId = id => document.getElementById(id);

function button(className, symbol, label, onClick) {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = className;
    element.textContent = symbol;
    element.title = label;
    element.setAttribute('aria-label', label);
    element.addEventListener('click', onClick);
    return element;
}

function line(className, text) {
    const element = document.createElement('span');
    element.className = className;
    element.textContent = text;
    return element;
}

function noteRow(note, index) {
    let [first, ...rest] = String(note.text || '').trim().split('\n');
    // A one-line "Label: text" note, as the Character creator writes them, reads as a name with its detail.
    const labelled = !rest.length && first.match(/^([^:]{1,40}):\s+(.+)$/);
    if (labelled) [first, rest] = [labelled[1], [labelled[2]]];
    const row = document.createElement('div');
    row.className = 'note-item';

    const body = document.createElement('div');
    body.className = 'note-body';
    body.append(line('item-name', first || t('learned.freeNotes.placeholder')));
    const detail = rest.join('\n').trim();
    if (detail) body.append(line('item-detail', detail));

    const actions = document.createElement('div');
    actions.className = 'item-actions';
    actions.append(
        button('item-edit', '✎', t('learned.freeNotes.edit'), () => openNote(index)),
        button('item-delete desktop-only', '×', t('learned.freeNotes.delete'), () => removeNote(index)),
    );

    row.append(body, actions);
    return row;
}

function renderNotes() {
    const container = byId('free-notes-container');
    if (!container || !activeCharacterId) return;
    container.replaceChildren(...getNotes().map(noteRow));
}

function openNote(index = null) {
    editingIndex = index;
    byId('note-text-input').value = index === null ? '' : getNotes()[index]?.text || '';
    byId('note-remove').hidden = index === null;
    byId('note-modal').classList.add('active');
    byId('note-text-input').focus();
}

function closeNote() {
    editingIndex = null;
    byId('note-modal').classList.remove('active');
}

function saveNote() {
    const text = byId('note-text-input').value.trim();
    if (!text) return byId('note-text-input').focus();
    const notes = getNotes();
    if (editingIndex === null) notes.push({ text, timestamp: Date.now() });
    else if (notes[editingIndex]) notes[editingIndex].text = text;
    saveNotes(notes);
    closeNote();
    renderNotes();
}

function removeNote(index) {
    if (!confirm(t('learned.freeNotes.confirmDelete'))) return;
    const notes = getNotes();
    const [note] = notes.splice(index, 1);
    saveNotes(notes);
    closeNote();
    renderNotes();
    if (note) moveToTrash(activeCharacterId, 'note', String(note.text).trim().split('\n')[0].slice(0, 60), { index, note });
}

registerRestore('note', ({ index, note }) => {
    const notes = getNotes();
    notes.splice(index, 0, note);
    saveNotes(notes);
    renderNotes();
});

const on = (id, handler) => globalThis.document?.getElementById(id)?.addEventListener('click', handler);
on('add-note-button', () => openNote());
on('note-save', saveNote);
on('note-cancel', closeNote);
on('note-close', closeNote);
on('note-remove', () => removeNote(editingIndex));
onLocaleChange(() => renderNotes());

export { renderNotes };
