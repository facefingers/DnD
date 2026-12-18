// Design switcher: the Settings select writes localStorage "dnd-theme" and reloads, so each theme starts clean
// (the terminal theme must load its stylesheet before the sheet initialises).
const KEY = 'dnd-theme';
const KNOWN = ['dossier', 'swiss', 'terminal'];

function init() {
    const select = document.getElementById('setting-look');
    if (!select) return;
    let current = '';
    try { current = localStorage.getItem(KEY) || ''; } catch { /* storage blocked */ }
    select.value = KNOWN.includes(current) ? current : '';
    select.addEventListener('change', () => {
        try {
            if (select.value) localStorage.setItem(KEY, select.value);
            else localStorage.removeItem(KEY);
        } catch { /* storage blocked */ }
        location.reload();
    });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
