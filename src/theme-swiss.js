// Theme "swiss": groups the header, main stats, secondary stats and rest bar into one rail element,
// so the CSS can make it a sticky left column. The wrapper is display: contents outside the desktop layout.
if (document.documentElement.dataset.theme === 'swiss') {
    const app = document.querySelector('.app');
    const header = app?.querySelector(':scope > .header');
    const last = app?.querySelector(':scope > .rest-bar');
    if (app && header && last && !app.querySelector(':scope > .sw-rail')) {
        const rail = document.createElement('div');
        rail.className = 'sw-rail';
        app.insertBefore(rail, header);
        for (const el of [header, ...app.querySelectorAll(':scope > .main-stats, :scope > .secondary-stats'), last]) rail.append(el);
    }
}
