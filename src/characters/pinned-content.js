import { character } from './characters.js';
import { getAllSeeds, getSeed } from '../seed/seeds.js';

// Pinned content is hand-written HTML that belongs to one specific Character (a seed).
// index.html marks where it goes with <!--pinned:slot--> comments. The engine knows nothing
// about which Character owns it: it injects every seed's content once, tags it with the owner's id,
// and shows only the part that belongs to the active Character.

function findSlotComments() {
    const slots = new Map();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_COMMENT);
    while (walker.nextNode()) {
        const match = /^pinned:(.+)$/.exec(walker.currentNode.nodeValue.trim());
        if (match) slots.set(match[1], walker.currentNode);
    }
    return slots;
}

// Pinned text is written straight into the HTML, so the terminal's square brackets, and the "//" of
// the combat guide, are applied to it here.
function dressText(root, slot) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const node = walker.currentNode;
        node.nodeValue = node.nodeValue.replace(/\(/g, '[').replace(/\)/g, ']');
        if (slot === 'combat-bonus-actions') node.nodeValue = node.nodeValue.replace(/ \u2014 /g, ' // ');
    }
}

export function injectPinnedContent() {
    if (document.querySelector('[data-pinned-for]')) return;
    const slots = findSlotComments();
    getAllSeeds().forEach(seed => {
        Object.entries(seed.pinned?.slots || {}).forEach(([slot, html]) => {
            const marker = slots.get(slot);
            if (!marker) return;
            const template = document.createElement('template');
            template.innerHTML = html;
            if (import.meta.env?.VITE_LOOK === 'terminal') dressText(template.content, slot);
            [...template.content.children].forEach(element => {
                element.classList.add('pinned-content');
                element.dataset.pinnedFor = seed.character.id;
                marker.parentNode.insertBefore(element, marker);
            });
        });
    });
}

export function getPinned() {
    const seed = character ? getSeed(character.id) : null;
    return seed?.pinned || null;
}

export function hasPinnedContent() {
    return !!getPinned();
}

export function applyPinnedVisibility() {
    document.body.classList.toggle('no-pinned', !hasPinnedContent());
    document.querySelectorAll('[data-pinned-for]').forEach(element => {
        element.classList.toggle('pinned-inactive', !character || element.dataset.pinnedFor !== character.id);
    });
}
