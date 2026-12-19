import { applyTabPreferences } from '../layout/layout.js';
import { storage } from '../storage/storage.js';
import { applyLocale, normalizeLocale, setLocale, t } from '../i18n/i18n.js';
import { reloadCatalogs } from '../data/catalog/active-catalogs.js';

// Настройки приложения
let appSettings = {
    onlineMode: false,
    // undefined until the player picks a mode; then the saved choice wins in both versions (they share storage).
    darkTheme: undefined,
    language: 'ru',
    tabReorderEnabled: false,
    hiddenTabs: []
};



// First-visit default: light for Dossier, dark for Terminal. Same rule as the inline script in index.html.
const isDark = () => appSettings.darkTheme ?? import.meta.env.VITE_LOOK === 'terminal';

// Управление настройками приложения
function loadAppSettings() {
    const saved = storage.loadSettings();
    if (saved) appSettings = { ...appSettings, ...saved };
    applyAppSettings();
}


function saveAppSettings() {
    storage.saveSettings(appSettings);
}


function applyAppSettings() {
    setLocale(appSettings.language);
    applyLocale();
    applyTabPreferences();
    // Применяем онлайн режим
    if (appSettings.onlineMode) {
        document.body.classList.add('online-mode');
    } else {
        document.body.classList.remove('online-mode');
    }
    const onlineBtn = document.getElementById('online-btn');
    if (onlineBtn) {
        onlineBtn.classList.toggle('active', appSettings.onlineMode);
    }

    // Применяем тему
    document.body.classList.toggle('dark-theme', isDark());
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        themeBtn.innerHTML = isDark()
            ? '<svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
            : '<svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/></svg>';
        themeBtn.classList.toggle('active', isDark());
    }
    const themeSelect = document.getElementById('setting-theme');
    const languageSelect = document.getElementById('setting-language');
    const diceModeSelect = document.getElementById('setting-dice-mode');
    const tabReorderToggle = document.getElementById('setting-tab-reorder');
    if (themeSelect) themeSelect.value = isDark() ? 'dark' : 'light';
    if (languageSelect) languageSelect.value = appSettings.language || 'ru';
    if (diceModeSelect) diceModeSelect.value = appSettings.onlineMode ? 'online' : 'offline';
    if (tabReorderToggle) tabReorderToggle.checked = Boolean(appSettings.tabReorderEnabled);
    document.querySelectorAll('[data-setting-tab]').forEach(toggle => {
        toggle.checked = !appSettings.hiddenTabs.includes(toggle.dataset.settingTab);
    });
}


function toggleOnlineMode() {
    appSettings.onlineMode = !appSettings.onlineMode;
    saveAppSettings();
    applyAppSettings();
}


function toggleTheme() {
    appSettings.darkTheme = !isDark();
    saveAppSettings();
    applyAppSettings();
}


function openSettingsModal() {
    applyAppSettings();
    document.getElementById('settings-modal')?.classList.add('active');
}


function closeSettingsModal() {
    document.getElementById('settings-modal')?.classList.remove('active');
}


function updateAppSetting(setting, value) {
    if (setting === 'theme') appSettings.darkTheme = value === 'dark';
    else if (setting === 'language') appSettings.language = normalizeLocale(value);
    else if (setting === 'diceMode') appSettings.onlineMode = value === 'online';
    else if (setting === 'tabReorderEnabled') appSettings.tabReorderEnabled = Boolean(value);
    const settingElement = document.getElementById({
        theme: 'setting-theme', language: 'setting-language', diceMode: 'setting-dice-mode', tabReorderEnabled: 'setting-tab-reorder'
    }[setting]);
    settingElement?.closest('.settings-field, .settings-option')?.classList.add('is-changed');
    saveAppSettings();
    applyAppSettings();
    if (setting === 'language') reloadCatalogs(appSettings.language).catch(error => console.error('Не удалось загрузить каталоги правил', error));
}


function updateTabVisibility(tabId, isVisible) {
    const hiddenTabs = new Set(appSettings.hiddenTabs || []);
    if (isVisible) hiddenTabs.delete(tabId);
    else hiddenTabs.add(tabId);
    document.querySelector(`[data-setting-tab="${tabId}"]`)?.closest('.settings-option')?.classList.add('is-changed');
    appSettings.hiddenTabs = [...hiddenTabs];
    saveAppSettings();
    applyAppSettings();
}

// One-time, explicit removal of the keys the app wrote before the versioned documents (ADR-0001).
function deleteLegacyStorage() {
    const count = storage.findLegacyKeys().length;
    if (!count) {
        alert(t('settings.legacy.none'));
        return;
    }
    if (!confirm(t('settings.legacy.confirm', { count }))) return;
    alert(t('settings.legacy.done', { count: storage.deleteLegacyKeys() }));
}


export { appSettings, closeSettingsModal, deleteLegacyStorage, loadAppSettings, openSettingsModal, toggleOnlineMode, toggleTheme, updateAppSetting, updateTabVisibility };
