// Folding under headings. The big sections of a wide screen have a button and take a tap on the heading;
// the small blocks inside them take the tap only. Everything is open until folded, kept per Character.
import { activeCharacterId } from '../characters/characters.js';
import { storage } from '../storage/storage.js';
import { onLocaleChange, t } from '../i18n/i18n.js';

// `block` is what folds around its heading; `hide` is what folds when it stands beside the heading.
const SECTIONS = [
    { id: 'stats', heading: '#stats > .overview-head > .section-title', block: '#stats' },
    { id: 'combat', heading: '#combat .combat-weapons > .section-title', block: '#combat' },
    { id: 'guide', heading: '#guide .guide-fold-all', hide: '#guide .combat-guide' },
    { id: 'spells', heading: '#spell-stats-title', block: '#spells' },
    { id: 'inventory', heading: '#inventory > .section-header > .section-title', block: '#inventory' },
    { id: 'notes', heading: '#notes > .notes-title', block: '#notes' },
    { id: 'journal', heading: '#journal > .section-header > .section-title', block: '#journal' },
    { id: 'events', heading: '#events > .section-header > .section-title', block: '#events' }
];

// Abilities and skills share their section with each other, so each heading names what stands under it.
// The phone has headings of its own for the same two.
const STATS_PARTS = [
    { id: 'stats:abilities', heading: '#stats > .abilities-head > .section-title', parts: '#stats > .abilities-table, #stats > .table-legend' },
    { id: 'stats:abilities', heading: '.mobile-stats-head > .section-title', parts: '.mobile-abilities, .mobile-save-legend' },
    { id: 'stats:skills', heading: '#stats .skills-title-row > .subsection-title', parts: '#stats .skills-toolbar-actions, #stats > .skill-bonus-guide, #stats > .skills-section' },
    { id: 'stats:skills', heading: '.mobile-skills-heading > h2', parts: '#mobile-skills, .mobile-skill-guide' }
];

const wide = () => !window.matchMedia('(max-width: 680px)').matches;

const foldedKey = () => `${activeCharacterId}-folded`;
// On a phone the blocks of the combat reference start folded, so what is kept there is what was opened.
const openedKey = () => `${activeCharacterId}-opened`;
const startsFolded = id => !wide() && id.startsWith('guide:');

function readFolded(key = foldedKey()) {
    try {
        const saved = JSON.parse(storage.getItem(key) || '[]');
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}


// Every heading on the sheet that folds something, with what it folds.
function foldables() {
    const big = SECTIONS.map(section => ({
        ...section,
        big: true,
        heading: document.querySelector(section.heading),
        block: section.block && document.querySelector(section.block),
        hide: section.hide && document.querySelector(section.hide)
    }));
    const phases = [...document.querySelectorAll('#guide .combat-phase-title')].map(heading => ({
        id: `guide:${(heading.querySelector('[data-i18n]') || heading).dataset.i18n}`,
        heading,
        block: heading.closest('.combat-phase')
    }));
    const modules = [...document.querySelectorAll('#notes .notes-module')].map(block => ({
        id: `notes:${block.dataset.notesModule}`,
        heading: block.querySelector(':scope > .section-title, :scope > .section-header > .section-title'),
        block
    }));
    const stats = STATS_PARTS.map(part => ({
        id: part.id,
        heading: document.querySelector(part.heading),
        parts: [...document.querySelectorAll(part.parts)]
    }));
    return [...big, ...phases, ...modules, ...stats].filter(item => item.heading && (item.block || item.hide || item.parts?.length));
}


// Keeps the heading's own row and hides everything else around it, up to the block.
function markKept(block, heading) {
    const row = heading.closest('.section-header') || heading;
    row.classList.add('fold-row');
    for (let element = row; element && element !== block; element = element.parentElement) element.classList.add('fold-keep');
}


// Where the button lives: inside a bare heading, or with the row's other buttons at its right end.
function buttonHome(heading) {
    const row = heading.closest('.section-header');
    if (!row) return heading;
    let actions = row.querySelector(':scope > .head-actions');
    if (!actions) {
        actions = document.createElement('div');
        actions.className = 'head-actions';
        actions.append(...row.querySelectorAll(':scope > button'));
        row.append(actions);
    }
    return actions;
}


function foldButton(item, closed) {
    const home = buttonHome(item.heading);
    let button = home.querySelector(':scope > .fold-btn');
    if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'add-btn fold-btn';
        home.append(button);
    }
    button.dataset.foldId = item.id;
    button.textContent = t(closed ? 'playtips.show' : 'playtips.hide');
    button.setAttribute('aria-expanded', String(!closed));
}


function applyFolding() {
    const folded = new Set(readFolded());
    const opened = new Set(readFolded(openedKey()));
    foldables().forEach(item => {
        const closed = startsFolded(item.id) ? !opened.has(item.id) : folded.has(item.id);
        const className = item.big ? 'folded-wide' : 'folded';
        if (item.block) {
            markKept(item.block, item.heading);
            item.block.classList.toggle(className, closed);
        } else if (item.parts) {
            item.parts.forEach(part => part.classList.toggle('fold-hidden', closed));
        } else {
            item.hide.classList.toggle(item.big ? 'fold-hidden-wide' : 'fold-hidden', closed);
        }
        item.heading.classList.add('fold-heading', item.big ? 'fold-big' : 'fold-small');
        item.heading.classList.toggle('is-folded', closed);
        item.heading.dataset.foldId = item.id;
        if (item.big) {
            // The row of a section's own title: it is set apart from the rows of the blocks inside.
            (item.heading.closest('.section-header') || item.heading).classList.add('fold-main');
            foldButton(item, closed);
        } else {
            item.heading.setAttribute('role', 'button');
            item.heading.setAttribute('aria-expanded', String(!closed));
            item.heading.tabIndex = 0;
        }
    });
}


function toggle(event) {
    const button = event.target.closest('.fold-btn');
    const heading = button || event.target.closest('.fold-heading');
    if (!heading) return;
    // Drag handles and the other buttons of a heading keep their own job.
    if (event.target.closest('.sortable-card-handle, .notes-module-drag-handle')) return;
    if (event.target.closest('button') && !button) return;
    if ((button || heading.classList.contains('fold-big')) && !wide()) return;
    // A key on the button already arrives as its click.
    if (event.type === 'keydown' && button) return;
    event.preventDefault();
    const id = heading.dataset.foldId;
    const key = startsFolded(id) ? openedKey() : foldedKey();
    const kept = new Set(readFolded(key));
    if (!kept.delete(id)) kept.add(id);
    storage.setItem(key, JSON.stringify([...kept]));
    applyFolding();
}


// Call after a Character is drawn: its blocks may be new.
function setupFolding() {
    const content = document.querySelector('.content') || document.body;
    applyFolding();
    if (content.dataset.foldReady) return;
    content.dataset.foldReady = 'true';
    content.addEventListener('click', toggle);
    content.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') toggle(event); });
}


// A new Locale rewrites the headings, buttons included.
onLocaleChange(() => queueMicrotask(applyFolding));

export { setupFolding };
