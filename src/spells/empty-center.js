// The "no spells" notice stands in the middle of its whole free space: on a wide sheet the Magic cell starts
// below the taller Stats column, leaving a hole under Attacks, so the cell is pulled up over that hole.
function centerEmptySpells() {
    const spells = document.getElementById('spells');
    const combat = document.getElementById('combat');
    const empty = document.getElementById('spells-empty');
    if (!spells || !combat || !empty) return;
    spells.style.marginTop = spells.style.minHeight = '';
    const isEmpty = empty.style.display !== 'none' && !spells.hidden;
    spells.classList.toggle('spells-none', isEmpty);
    if (!isEmpty || !spells.offsetHeight || !combat.offsetHeight) return;
    const own = spells.getBoundingClientRect();
    const above = combat.getBoundingClientRect();
    const gap = own.top - above.bottom;
    if (gap <= 1 || Math.abs(own.left - above.left) > 2) return; // not stacked in one column
    // Only a right-hand column has such a hole; in one column the pull would cover what stands between.
    const stats = document.getElementById('stats')?.getBoundingClientRect();
    if (stats?.width && own.left < stats.right - 2) return;
    spells.style.marginTop = `${-gap}px`;
    // It ends where the taller Stats column does, so both lines under them are one line.
    spells.style.minHeight = `${gap}px`;
}

function watchEmptySpells() {
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => requestAnimationFrame(centerEmptySpells));
    ['stats', 'combat', 'inventory'].forEach(id => {
        const element = document.getElementById(id);
        if (element) observer.observe(element);
    });
}

export { centerEmptySpells, watchEmptySpells };
