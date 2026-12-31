// The optional playing tips at the top of the cheat sheet tab. Hidden until asked for, per Character
// under "<id>-playtips".
import { activeCharacterId, character } from '../characters/characters.js';
import { storage } from '../storage/storage.js';
import { onLocaleChange, t } from '../i18n/i18n.js';
import { tipsFor } from './tips.js';

const storageKey = () => `${activeCharacterId}-playtips`;

function tipRow(id) {
    const row = document.createElement('div');
    row.className = 'playtip';
    const title = document.createElement('h4');
    title.textContent = t(`playtips.${id}.title`);
    const text = document.createElement('p');
    text.textContent = t(`playtips.${id}.text`);
    row.append(title, text);
    return row;
}

function tipGroups() {
    const tips = tipsFor(character);
    const groups = ['combo', 'if'].filter(kind => tips[kind].length).flatMap(kind => {
        const heading = document.createElement('h3');
        heading.textContent = t(`playtips.${kind}`);
        return [heading, ...tips[kind].map(tipRow)];
    });
    if (groups.length) return groups;
    const none = document.createElement('p');
    none.textContent = t('playtips.none');
    return [none];
}

function renderPlayTips() {
    const container = document.getElementById('playtips-container');
    const toggle = document.getElementById('playtips-toggle');
    if (!container || !toggle || !activeCharacterId) return;
    const shown = storage.getItem(storageKey()) === 'true';
    toggle.textContent = t(shown ? 'playtips.hide' : 'playtips.show');
    toggle.setAttribute('aria-expanded', String(shown));
    document.querySelector('.playtips-block .section-title')?.classList.toggle('is-folded', !shown);
    container.replaceChildren(...(shown ? tipGroups() : []));
}

document.getElementById('playtips-toggle')?.addEventListener('click', () => {
    storage.setItem(storageKey(), String(storage.getItem(storageKey()) !== 'true'));
    renderPlayTips();
});
// The heading opens and closes the block as its button does.
document.querySelector('.playtips-block .section-title')?.addEventListener('click', () => document.getElementById('playtips-toggle')?.click());
onLocaleChange(() => renderPlayTips());

export { renderPlayTips };
