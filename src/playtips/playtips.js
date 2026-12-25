// The optional "how to play" block on the Notes tab. Hidden until asked for, per Character
// under "<id>-playtips".
import { activeCharacterId, character } from '../characters/characters.js';
import { storage } from '../storage/storage.js';
import { onLocaleChange, t } from '../i18n/i18n.js';
import { tipsFor } from './tips.js';

const storageKey = () => `${activeCharacterId}-playtips`;

function tipRow(id) {
    const row = document.createElement('div');
    row.className = 'playtip';
    const title = document.createElement('h3');
    title.textContent = t(`playtips.${id}.title`);
    const text = document.createElement('p');
    text.textContent = t(`playtips.${id}.text`);
    row.append(title, text);
    return row;
}

function renderPlayTips() {
    const container = document.getElementById('playtips-container');
    const toggle = document.getElementById('playtips-toggle');
    if (!container || !toggle || !activeCharacterId) return;
    const shown = storage.getItem(storageKey()) === 'true';
    toggle.textContent = t(shown ? 'playtips.hide' : 'playtips.show');
    toggle.setAttribute('aria-expanded', String(shown));
    container.replaceChildren(...(shown ? tipsFor(character).map(tipRow) : []));
}

document.getElementById('playtips-toggle')?.addEventListener('click', () => {
    storage.setItem(storageKey(), String(storage.getItem(storageKey()) !== 'true'));
    renderPlayTips();
});
onLocaleChange(() => renderPlayTips());

export { renderPlayTips };
