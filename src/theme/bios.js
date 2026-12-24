// The BIOS dress of the terminal look: what a stylesheet alone cannot draw.
import '../styles/theme-bios.css';

// One cell is one hit point; a bigger maximum makes each cell worth more, so the row never outgrows the panel.
const MAX_CELLS = 18;
const STEPS = [1, 2, 5, 10, 20, 50];
const current = document.getElementById('hp-current-display');
const max = document.getElementById('hp-max-display');

if (current && max) {
    const gauge = document.createElement('div');
    gauge.className = 'bios-gauge';
    gauge.setAttribute('aria-hidden', 'true');
    current.closest('.main-stat').append(gauge);

    const draw = () => {
        const total = Math.max(1, Number(max.textContent) || 1);
        const hp = Math.max(0, Math.min(total, Number(current.textContent) || 0));
        const step = STEPS.find(size => Math.ceil(total / size) <= MAX_CELLS) ?? Math.ceil(total / MAX_CELLS);
        const full = Math.ceil(hp / step);
        const empty = document.createElement('i');
        empty.textContent = '▯'.repeat(Math.ceil(total / step) - full);
        gauge.replaceChildren('▮'.repeat(full), empty);
        if (step > 1) {
            const scale = document.createElement('small');
            scale.textContent = `▮ = ${step}`;
            gauge.append(scale);
        }
        gauge.classList.toggle('low', hp / total <= .25);
    };
    const observer = new MutationObserver(draw);
    for (const node of [current, max]) observer.observe(node, { childList: true, characterData: true, subtree: true });
    draw();
}
