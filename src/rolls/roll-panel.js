// The dice panel of the header. On a wide screen the roll controls (d20, advantage, disadvantage, inspiration) sit in the
// header; on a phone they hide behind one dice button that opens this panel. The panel closes on an outside click, on
// Escape and after a roll.

const box = () => document.getElementById('header-roll');

function setRollPanel(open) {
    const element = box();
    if (!element) return;
    element.classList.toggle('open', open);
    document.getElementById('roll-panel-btn')?.setAttribute('aria-expanded', String(open));
}

function toggleRollPanel(event) {
    event?.stopPropagation();
    setRollPanel(!box()?.classList.contains('open'));
}

document.addEventListener('click', event => {
    const element = box();
    if (!element?.classList.contains('open')) return;
    if (!element.contains(event.target) || event.target.closest('.d20-roll')) setRollPanel(false);
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setRollPanel(false);
});

export { setRollPanel, toggleRollPanel };
