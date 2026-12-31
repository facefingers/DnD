// On a wide sheet a divider of the status row that nearly continues a column line under it must meet it
// exactly: a pixel aside, the crossing reads as three lines.
const NEAR = 4;

function alignStatusDividers() {
    const cells = [...document.querySelectorAll('.main-stat')];
    cells.forEach(cell => { cell.style.position = cell.style.left = ''; });
    const columns = ['#stats .section-header', '#stats', '#inventory']
        .map(selector => document.querySelector(selector)?.getBoundingClientRect())
        .filter(box => box?.width)
        .map(box => box.right);
    cells.forEach(cell => {
        if (!cell.offsetWidth) return;
        const edge = cell.getBoundingClientRect().right;
        const line = columns.find(right => Math.abs(right - edge) < NEAR);
        if (line === undefined || Math.abs(line - edge) < 0.1) return;
        cell.style.position = 'relative';
        cell.style.left = `${line - edge}px`;
    });
}


const stats = globalThis.document?.getElementById('stats');
if (stats && typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => requestAnimationFrame(alignStatusDividers)).observe(stats);
}

export { alignStatusDividers };
