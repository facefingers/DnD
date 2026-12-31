// Ready layouts on a wide screen: sections stand in columns and are dragged between them by their headings.
// Sections stay where they are in the page; the grid of one-pixel rows places them, so no column leaves holes.
// Without a saved layout nothing is touched and the sheet keeps its usual rows.
import { activeCharacterId } from '../characters/characters.js';
import { storage } from '../storage/storage.js';
import { columnShares, freshLayout, moveSection, readLayout, resizeColumns } from './zones-state.js';

const HANDLE = '.content > .tab-content .fold-main, .content > #stats > .section-header';
const PLACED = ['grid-column', 'grid-row', 'align-self'];

const layoutKey = () => `${activeCharacterId}-layout`;
const content = () => document.querySelector('.content');
const available = () => document.documentElement.dataset.theme === 'dossier' && window.matchMedia('(min-width: 1100px)').matches;
const saved = () => readLayout(storage.getItem(layoutKey()));

let frame = 0;
let observer = null;

const later = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(applyLayout);
};

const set = (element, property, value) => element.style.setProperty(property, value, 'important');


function clear(element) {
    PLACED.forEach(property => element.style.removeProperty(property));
    delete element.dataset.zone;
}


function markChoice(preset) {
    document.querySelectorAll('[data-layout]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.layout === preset)));
}


function applyLayout() {
    const root = content();
    if (!root) return;
    const layout = saved();
    markChoice(layout?.preset || 'rows');
    if (!layout || !available()) {
        root.classList.remove('zoned');
        root.style.removeProperty('grid-template-columns');
        root.querySelectorAll(':scope > .tab-content').forEach(clear);
        root.querySelectorAll(':scope > .zone-divider').forEach(line => line.remove());
        return;
    }
    root.classList.add('zoned');
    const tracks = columnShares(layout);
    set(root, 'grid-template-columns', tracks.map(share => `minmax(0, ${share}fr)`).join(' '));
    const total = tracks.reduce((sum, share) => sum + share, 0);
    const width = root.clientWidth;
    const columns = layout.columns.map((ids, index) => ids.map(id => {
        const element = document.getElementById(id);
        if (!element) return null;
        clear(element);
        if (element.hidden) return null;
        const own = width * tracks[index] / total;
        element.dataset.zone = own < 620 ? 'narrow' : own < 900 ? 'mid' : 'wide';
        set(element, 'grid-column', String(index + 1));
        set(element, 'align-self', 'start');
        return element;
    }).filter(element => element && getComputedStyle(element).display !== 'none'));
    const heights = columns.map(elements => elements.map(element => Math.ceil(element.getBoundingClientRect().height)));
    const bottom = Math.max(...heights.map(list => list.reduce((sum, height) => sum + height, 0)));
    columns.forEach((elements, index) => {
        let start = 1;
        elements.forEach((element, position) => {
            // The last section of a column reaches the bottom of the sheet, so its lines do too.
            const span = position === elements.length - 1 ? bottom - start + 1 : heights[index][position];
            set(element, 'grid-row', `${start} / span ${Math.max(1, span)}`);
            // Filling its rows whole keeps the line between columns unbroken.
            set(element, 'align-self', 'stretch');
            start += span;
        });
    });
    placeDividers(root, tracks);
}


// One unbroken line between two columns; it is also what the columns are stretched by.
function placeDividers(root, shares) {
    const lines = [...root.querySelectorAll(':scope > .zone-divider')];
    while (lines.length > shares.length - 1) lines.pop().remove();
    while (lines.length < shares.length - 1) {
        const line = document.createElement('div');
        line.className = 'zone-divider';
        line.addEventListener('pointerdown', startResize);
        root.append(line);
        lines.push(line);
    }
    const total = shares.reduce((sum, share) => sum + share, 0);
    let passed = 0;
    lines.forEach((line, index) => {
        passed += shares[index];
        line.dataset.index = String(index);
        line.style.left = `${root.clientWidth * passed / total}px`;
    });
}


let pressed = 0;

function startResize(event) {
    if (event.button !== 0) return;
    event.preventDefault();
    // Two presses in a row are a double click; the event itself does not arrive once the press is prevented.
    const twice = event.timeStamp - pressed < 400;
    pressed = event.timeStamp;
    if (twice) return resetWidths();
    const layout = saved();
    if (!layout) return;
    const index = Number(event.currentTarget.dataset.index);
    const shares = columnShares(layout);
    const perPixel = shares.reduce((sum, share) => sum + share, 0) / content().clientWidth;
    const origin = event.clientX;
    document.body.classList.add('zone-resizing');

    const move = moved => {
        const next = resizeColumns(layout, index, (moved.clientX - origin) * perPixel, 310 * perPixel);
        storage.setItem(layoutKey(), JSON.stringify(next));
        later();
    };
    const end = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        document.body.classList.remove('zone-resizing');
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
}


// A double click on the line gives the columns their usual widths back.
function resetWidths() {
    const layout = saved();
    if (!layout) return;
    delete layout.shares;
    storage.setItem(layoutKey(), JSON.stringify(layout));
    applyLayout();
}


function chooseLayout(preset) {
    storage.setItem(layoutKey(), JSON.stringify(freshLayout(preset)));
    applyLayout();
}


// Where a section's own content ends: the last one of a column is stretched far below it.
function contentBottom(element) {
    const bottoms = [...element.children].filter(child => child.offsetHeight).map(child => child.getBoundingClientRect().bottom);
    return bottoms.length ? Math.max(...bottoms) : element.getBoundingClientRect().bottom;
}


// Where the dragged section would land: the column under the pointer and the section it goes above.
function dropPlace(layout, dragged, x, y) {
    const root = content().getBoundingClientRect();
    const tracks = columnShares(layout);
    const total = tracks.reduce((sum, share) => sum + share, 0);
    let left = root.left;
    let column = 0;
    let width = root.width;
    for (let index = 0; index < tracks.length; index += 1) {
        width = root.width * tracks[index] / total;
        column = index;
        if (x < left + width || index === tracks.length - 1) break;
        left += width;
    }
    const others = layout.columns[column]
        .filter(id => id !== dragged)
        .map(id => document.getElementById(id))
        .filter(element => element && element.offsetHeight);
    const before = others.find(element => {
        const box = element.getBoundingClientRect();
        return y < (box.top + contentBottom(element)) / 2;
    });
    const end = others.length ? contentBottom(others.at(-1)) : root.top;
    return { column, before: before?.id || null, left, width, top: before ? before.getBoundingClientRect().top : end };
}


function startDrag(event) {
    if (event.button !== 0 || !available()) return;
    const handle = event.target.closest(HANDLE);
    if (!handle || event.target.closest('button, input, select, a, .stats-drag-handle')) return;
    // Otherwise the pointer starts selecting text, and dragging a selection takes the drag away.
    event.preventDefault();
    window.getSelection()?.removeAllRanges();
    const section = handle.closest('.tab-content');
    const layout = saved() || freshLayout('rows');
    const origin = { x: event.clientX, y: event.clientY };
    let marker = null;
    let place = null;

    const move = moved => {
        if (!marker && Math.hypot(moved.clientX - origin.x, moved.clientY - origin.y) < 8) return;
        moved.preventDefault();
        if (!marker) {
            marker = document.createElement('div');
            marker.className = 'zone-marker';
            document.body.append(marker);
            section.classList.add('zone-dragged');
            document.body.classList.add('zone-dragging');
        }
        // Near the edge of the window the sheet scrolls under the pointer.
        if (moved.clientY < 60) window.scrollBy(0, -24);
        else if (moved.clientY > window.innerHeight - 60) window.scrollBy(0, 24);
        place = dropPlace(layout, section.id, moved.clientX, moved.clientY);
        Object.assign(marker.style, { left: `${place.left}px`, top: `${place.top - 3}px`, width: `${place.width}px` });
    };

    const end = finished => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        if (!marker) return;
        marker.remove();
        section.classList.remove('zone-dragged');
        document.body.classList.remove('zone-dragging');
        // The click that ends a drag must not fold the section.
        const swallow = click => { click.stopPropagation(); click.preventDefault(); };
        window.addEventListener('click', swallow, { capture: true, once: true });
        setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 0);
        if (finished.type !== 'pointerup' || !place) return;
        storage.setItem(layoutKey(), JSON.stringify(moveSection(layout, section.id, place.column, place.before)));
        applyLayout();
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
}


// Call after a Character is drawn.
function setupLayouts() {
    const root = content();
    if (!root) return;
    if (!observer && typeof ResizeObserver !== 'undefined') {
        observer = new ResizeObserver(later);
        new MutationObserver(later).observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] });
        window.addEventListener('resize', later);
        root.addEventListener('pointerdown', startDrag);
        document.addEventListener('click', event => {
            const button = event.target.closest('[data-layout]');
            if (button) chooseLayout(button.dataset.layout);
        });
    }
    root.querySelectorAll(':scope > .tab-content, :scope > .tab-content > *').forEach(element => observer?.observe(element));
    later();
}

export { setupLayouts };
