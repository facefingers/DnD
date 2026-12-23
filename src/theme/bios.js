// The BIOS dress of the terminal look: what a stylesheet alone cannot draw.
import '../styles/theme-bios.css';

const CELLS = 16;
const current = document.getElementById('hp-current-display');
const max = document.getElementById('hp-max-display');

if (current && max) {
    const gauge = document.createElement('div');
    gauge.className = 'bios-gauge';
    gauge.setAttribute('aria-hidden', 'true');
    current.closest('.main-stat').append(gauge);

    const draw = () => {
        const share = Math.max(0, Math.min(1, Number(current.textContent) / (Number(max.textContent) || 1)));
        const full = Math.ceil(share * CELLS);
        const empty = document.createElement('i');
        empty.textContent = '▯'.repeat(CELLS - full);
        gauge.replaceChildren('▮'.repeat(full), empty);
        gauge.classList.toggle('low', share <= .25);
    };
    const observer = new MutationObserver(draw);
    for (const node of [current, max]) observer.observe(node, { childList: true, characterData: true, subtree: true });
    draw();
}
