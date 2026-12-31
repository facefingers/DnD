// Abilities and skills swap places when one is dragged by its handle onto the other. Kept per Character.
import { activeCharacterId } from '../characters/characters.js';
import { storage } from '../storage/storage.js';

// The wide sheet and the phone each have their own elements for the same two blocks.
const VIEWS = [
    {
        abilities: '#stats > .abilities-head, #stats > .abilities-table, #stats > .table-legend',
        skills: '#stats > .skills-toolbar, #stats > .skill-bonus-guide, #stats > .skills-section'
    },
    {
        abilities: '.mobile-stats-head, .mobile-abilities, .mobile-save-legend',
        skills: '.mobile-skills-section'
    }
];

const orderKey = () => `${activeCharacterId}-stats-order`;
const skillsFirst = () => storage.getItem(orderKey()) === '"skills"';
const elements = selector => [...document.querySelectorAll(selector)];


// Moves the elements themselves, so every stacked layout follows without rules of its own.
function applyStatsOrder() {
    const swapped = skillsFirst();
    VIEWS.forEach(view => {
        const first = elements(swapped ? view.skills : view.abilities);
        const second = elements(swapped ? view.abilities : view.skills);
        if (!first.length || !second.length) return;
        const before = first[0].compareDocumentPosition(second[0]) & Node.DOCUMENT_POSITION_PRECEDING;
        if (before) first.forEach(element => second[0].before(element));
    });
    // Where the two stand side by side, the columns are named in the stylesheet.
    document.getElementById('stats')?.classList.toggle('stats-swapped', swapped);
}


function startDrag(event) {
    const handle = event.target.closest('.stats-drag-handle');
    if (!handle || event.button !== 0) return;
    event.preventDefault();
    const view = VIEWS.find(item => handle.closest(`${item.abilities}, ${item.skills}`));
    if (!view) return;
    const dragged = handle.closest(view.abilities) ? 'abilities' : 'skills';
    const other = elements(dragged === 'abilities' ? view.skills : view.abilities);
    const over = moved => other.some(element => element.contains(document.elementFromPoint(moved.clientX, moved.clientY)));
    const mark = on => other.forEach(element => element.classList.toggle('stats-drop', on));
    document.body.classList.add('zone-dragging');

    const move = moved => {
        // Near the edge of the window the sheet scrolls under the pointer.
        if (moved.clientY < 60) window.scrollBy(0, -24);
        else if (moved.clientY > window.innerHeight - 60) window.scrollBy(0, 24);
        mark(over(moved));
    };
    const end = finished => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        document.body.classList.remove('zone-dragging');
        mark(false);
        if (finished.type !== 'pointerup' || !over(finished)) return;
        storage.setItem(orderKey(), JSON.stringify(skillsFirst() ? 'abilities' : 'skills'));
        applyStatsOrder();
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
}


// Call after a Character is drawn.
function setupStatsOrder() {
    // The phone's blocks stand outside the content column: the press is heard on the whole page.
    const page = document.body;
    applyStatsOrder();
    if (page.dataset.statsOrderReady) return;
    page.dataset.statsOrderReady = 'true';
    page.addEventListener('pointerdown', startDrag);
}

export { setupStatsOrder };
