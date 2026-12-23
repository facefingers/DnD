// The Terminal look's keyboard stat picker: type to filter, arrows to move, Enter to roll, Escape to close.
// A native modal dialog, so focus stays inside and the other shortcuts are off while it is open.
import { rollStat, rollableStats } from '../sheet/sheet.js';
import { t } from '../i18n/i18n.js';
import { filterStats } from './stat-search.js';

let dialog = null;
let returnFocus = null;
let entries = [];
let shown = [];
let selected = 0;

// Closes and removes the picker at once: the dialog's own `close` event can arrive late.
function close() {
    if (!dialog) return;
    const closing = dialog;
    dialog = null;
    closing.close();
    closing.remove();
    returnFocus?.focus?.();
}

function choose(entry) {
    if (!entry) return;
    close();
    rollStat(entry.kind, entry.key);
}

function render() {
    const list = dialog.querySelector('.stat-picker-list');
    const input = dialog.querySelector('input');
    shown = filterStats(entries, input.value);
    selected = Math.min(selected, Math.max(0, shown.length - 1));
    list.replaceChildren(...shown.map((entry, index) => {
        const option = document.createElement('li');
        option.id = `stat-option-${index}`;
        option.setAttribute('role', 'option');
        option.setAttribute('aria-selected', String(index === selected));
        const label = document.createElement('span');
        label.textContent = entry.label;
        const bonus = document.createElement('span');
        bonus.textContent = `${entry.bonus >= 0 ? '+' : ''}${entry.bonus}`;
        option.append(label, bonus);
        option.addEventListener('click', () => choose(entry));
        return option;
    }));
    if (!shown.length) {
        const none = document.createElement('li');
        none.className = 'stat-picker-none';
        none.textContent = t('terminal.picker.none');
        list.append(none);
    }
    input.setAttribute('aria-activedescendant', shown.length ? `stat-option-${selected}` : '');
    list.children[selected]?.scrollIntoView({ block: 'nearest' });
}

function onKey(event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (!shown.length) return;
        selected = (selected + (event.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length;
        render();
    } else if (event.key === 'Enter') {
        event.preventDefault();
        choose(shown[selected]);
    }
}

function openStatPicker() {
    close();
    entries = rollableStats();
    if (!entries.length) return;
    returnFocus = document.activeElement;
    dialog = document.createElement('dialog');
    dialog.className = 'stat-picker';
    dialog.setAttribute('aria-label', t('terminal.picker.title'));
    const input = document.createElement('input');
    input.type = 'text';
    input.autocomplete = 'off';
    input.placeholder = t('terminal.picker.title');
    input.setAttribute('aria-controls', 'stat-picker-list');
    const list = document.createElement('ul');
    list.id = 'stat-picker-list';
    list.className = 'stat-picker-list';
    list.setAttribute('role', 'listbox');
    dialog.append(input, list);
    input.addEventListener('input', () => { selected = 0; render(); });
    input.addEventListener('keydown', onKey);
    // Escape cancels a modal dialog; close it our way so it is removed and focus returns.
    dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
    document.body.append(dialog);
    selected = 0;
    render();
    dialog.showModal();
    input.focus();
}

export { openStatPicker };
