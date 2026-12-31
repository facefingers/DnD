// Marks the Magic section of a character with no spells, so the sheet can lay the notice out.
function markEmptySpells() {
    const spells = document.getElementById('spells');
    const empty = document.getElementById('spells-empty');
    if (!spells || !empty) return;
    spells.classList.toggle('spells-none', empty.style.display !== 'none' && !spells.hidden);
}

export { markEmptySpells };
