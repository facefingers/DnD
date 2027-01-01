// A figure's name is written out in full while it fits its cell, and shortened when it does not.

const fit = label => {
    const cell = label.parentElement;
    if (!cell.clientWidth) return;
    label.classList.remove('name-tight');
    const style = getComputedStyle(cell);
    // A card of the phone is narrow and wide in its padding: a long word may use most of it.
    const room = cell.classList.contains('mobile-card')
        ? cell.clientWidth - 12
        : cell.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const overflows = label.scrollWidth > room + 0.5
        || label.getBoundingClientRect().right > document.documentElement.clientWidth + 0.5;
    label.classList.toggle('name-tight', overflows);
};

export function setupStatNames() {
    if (typeof ResizeObserver === 'undefined') return;
    const labels = [...document.querySelectorAll('.main-stat-label.stat-name, .mobile-label.stat-name-init')];
    if (!labels.length || document.body.dataset.statNamesReady) return;
    document.body.dataset.statNamesReady = 'true';
    const fitAll = () => labels.forEach(fit);
    const observer = new ResizeObserver(fitAll);
    observer.observe(document.documentElement);
    labels.forEach(label => observer.observe(label.parentElement));
    // Another language writes other names into the same cells.
    const texts = new MutationObserver(fitAll);
    labels.forEach(label => texts.observe(label, { childList: true, characterData: true, subtree: true }));
    document.fonts?.ready.then(fitAll);
}
