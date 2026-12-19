// "Look" links in Settings: open the same app in the other version (a sibling folder on the same site).
// Characters and settings are shared, because both versions are served from one origin.
const LOOK = import.meta.env.VITE_LOOK;

function init() {
    const box = document.getElementById('setting-look');
    if (!box) return;
    // The sibling folders exist only on the published site, not in the dev server.
    if (import.meta.env.DEV) { box.hidden = true; return; }
    box.querySelectorAll('a[data-look]').forEach(a => {
        if (a.dataset.look === LOOK) a.setAttribute('aria-current', 'true');
    });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
