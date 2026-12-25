// Free-form notes on the "Notes and traits" tab. Stored per Character under "<id>-notes" as
// [{ text, timestamp }]; the Character creator writes the starting ones.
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

function noteRow(note, index) {
    const row = document.createElement('div');
    row.className = 'note-row';

    const field = document.createElement('textarea');
    field.className = 'form-input note-text';
    field.value = note.text || '';
    field.rows = Math.min(8, Math.max(2, field.value.split('\n').length));
    field.placeholder = t('learned.freeNotes.placeholder');
    field.setAttribute('aria-label', t('learned.freeNotes.title'));
    field.addEventListener('input', () => {
        const notes = getNotes();
        if (!notes[index]) return;
        notes[index].text = field.value;
        saveNotes(notes);
    });

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'note-delete';
    remove.textContent = '×';
    remove.title = t('learned.freeNotes.delete');
    remove.setAttribute('aria-label', t('learned.freeNotes.delete'));
    remove.addEventListener('click', () => {
        if (field.value.trim() && !confirm(t('learned.freeNotes.confirmDelete'))) return;
        const notes = getNotes();
        notes.splice(index, 1);
        saveNotes(notes);
        renderNotes();
    });

    row.append(field, remove);
    return row;
}

function renderNotes() {
    const container = document.getElementById('free-notes-container');
    if (!container || !activeCharacterId) return;
    container.replaceChildren(...getNotes().map(noteRow));
}

function addNote() {
    saveNotes([...getNotes(), { text: '', timestamp: Date.now() }]);
    renderNotes();
    document.querySelector('#free-notes-container .note-row:last-child textarea')?.focus();
}

document.getElementById('add-note-button')?.addEventListener('click', addNote);
onLocaleChange(() => renderNotes());

export { renderNotes };
