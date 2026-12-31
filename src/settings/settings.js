import { renderTrash } from '../trash/trash.js';
import { activeCharacterId } from '../characters/characters.js';
import { syncRollables } from '../sheet/sheet.js';
import { applyTabPreferences } from '../layout/layout.js';
import { storage } from '../storage/storage.js';
import { applyLocale, normalizeLocale, setLocale, t } from '../i18n/i18n.js';
import { reloadCatalogs } from '../data/catalog/active-catalogs.js';
import { applyTerminalColors, chooseTerminalBackground, chooseTerminalColor, resetTerminalColor } from '../theme/terminal-colors-ui.js';

// Настройки приложения
let appSettings = {
    onlineMode: false,
    // undefined until the player picks a mode; then the saved choice wins in both versions (they share storage).
    darkTheme: undefined,
    language: 'ru',
    tabReorderEnabled: false,
    hiddenTabs: [],
    // The playing tips on the cheat sheet tab; unticked, not even their heading is shown.
    playTips: true,
    // Terminal version only: the text colour per mode, a palette id or '#rrggbb'. Missing = the stylesheet's colours.
    terminalColors: {},
    terminalBackgrounds: {}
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
    const tips = appSettings.playTips !== false;
    document.querySelectorAll('.playtips-block').forEach(block => { block.hidden = !tips; });
    const tipsToggle = document.getElementById('setting-playtips');
    if (tipsToggle) tipsToggle.checked = tips;
    // Применяем онлайн режим
    if (appSettings.onlineMode) {
        document.body.classList.add('online-mode');
    } else {
        document.body.classList.remove('online-mode');
    }
    const onlineBtn = document.getElementById('online-btn');
    if (onlineBtn) {
        onlineBtn.classList.toggle('active', appSettings.onlineMode);
        const diceIcon = onlineBtn.querySelector('.ui-icon');
        if (diceIcon) {
            diceIcon.classList.toggle('ui-icon-dice-online', Boolean(appSettings.onlineMode));
            diceIcon.classList.toggle('ui-icon-dice-offline', !appSettings.onlineMode);
        }
    }

    syncRollables();

    // Применяем тему
    document.body.classList.toggle('dark-theme', isDark());
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        themeBtn.innerHTML = isDark()
            ? '<span class="ui-icon ui-icon-theme-light" aria-hidden="true"></span>'
            : '<span class="ui-icon ui-icon-theme-dark" aria-hidden="true"></span>';
        themeBtn.classList.toggle('active', isDark());
    }
    applyTerminalColors(appSettings, isDark());
    const tabReorderToggle = document.getElementById('setting-tab-reorder');
    const pick = (name, value) => document.querySelectorAll(`input[name="${name}"]`).forEach(radio => { radio.checked = radio.value === value; });
    pick('setting-theme', isDark() ? 'dark' : 'light');
    pick('setting-language', appSettings.language || 'ru');
    pick('setting-dice-mode', appSettings.onlineMode ? 'online' : 'offline');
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
    renderTrash(activeCharacterId);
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
    else if (setting === 'playTips') appSettings.playTips = Boolean(value);
    else if (setting === 'tabReorderEnabled') appSettings.tabReorderEnabled = Boolean(value);
    saveAppSettings();
    applyAppSettings();
    if (setting === 'language') reloadCatalogs(appSettings.language).catch(error => console.error('Не удалось загрузить каталоги правил', error));
}


// Picker in Settings (Terminal version): a palette id, 'custom' or a colour from the colour input.
function updateTerminalColor(value) {
    if (!chooseTerminalColor(appSettings, isDark(), value)) return;
    saveAppSettings();
    applyAppSettings();
}

function updateTerminalBackground(hex) {
    if (!chooseTerminalBackground(appSettings, isDark(), hex)) return;
    saveAppSettings();
    applyAppSettings();
}

function resetTerminalColors() {
    resetTerminalColor(appSettings, isDark());
    saveAppSettings();
    applyAppSettings();
}


function updateTabVisibility(tabId, isVisible) {
    const hiddenTabs = new Set(appSettings.hiddenTabs || []);
    if (isVisible) hiddenTabs.delete(tabId);
    else hiddenTabs.add(tabId);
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


export { appSettings, closeSettingsModal, deleteLegacyStorage, loadAppSettings, openSettingsModal, toggleOnlineMode, toggleTheme, updateAppSetting, updateTabVisibility, updateTerminalColor, updateTerminalBackground, resetTerminalColors };
