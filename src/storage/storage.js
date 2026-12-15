import { getDefaultInventory } from '../seed/seeds.js';

// Единственное место, которое обращается к браузерному хранилищу (localStorage).
// Формат на диске не менялся: список персонажей под ключом `characters`, активный id под
// `activeCharacterId`, данные персонажа под ключами `${id}-...`, настройки под `appSettings`.
// Хранилище подставляется снаружи (в тестах — in-memory подделка).

const CHARACTERS_KEY = 'characters';
const ACTIVE_CHARACTER_KEY = 'activeCharacterId';
const SETTINGS_KEY = 'appSettings';

const CHARACTER_EXPORT_FORMAT = 'dnd-character-sheet';
const CHARACTER_EXPORT_SCHEMA_VERSION = 1;

function createStorage(backend) {
    // --- Низкоуровневый доступ: строки по ключам, как в localStorage ---
    const getItem = key => backend.getItem(key);
    const setItem = (key, value) => backend.setItem(key, value);
    const removeItem = key => backend.removeItem(key);

    // --- Персонажи ---

    // Список сохранённых персонажей или null, если ничего не сохранено (первый запуск).
    function loadCharacters() {
        const saved = getItem(CHARACTERS_KEY);
        return saved ? JSON.parse(saved) : null;
    }

    function listCharacters() {
        return loadCharacters() || [];
    }

    function loadActiveCharacterId() {
        return getItem(ACTIVE_CHARACTER_KEY);
    }

    function saveCharacters(characters, activeCharacterId) {
        setItem(CHARACTERS_KEY, JSON.stringify(characters));
        if (activeCharacterId !== undefined) setItem(ACTIVE_CHARACTER_KEY, activeCharacterId);
    }

    // Убирает персонажа из списка. Его ключи `${id}-...` остаются, как и раньше
    // (generateCharacterId по ним не выдаёт повторно тот же id).
    function deleteCharacter(id) {
        const remaining = listCharacters().filter(c => c.id !== id);
        setItem(CHARACTERS_KEY, JSON.stringify(remaining));
        return remaining;
    }

    // --- Настройки приложения ---

    // Возвращает сохранённые настройки или null. Повреждённое значение удаляется.
    function loadSettings() {
        const saved = getItem(SETTINGS_KEY);
        if (!saved) return null;
        try {
            return JSON.parse(saved);
        } catch (error) {
            removeItem(SETTINGS_KEY);
            return null;
        }
    }

    function saveSettings(settings) {
        setItem(SETTINGS_KEY, JSON.stringify(settings));
    }

    // --- Экспорт / импорт персонажа ---

    // Ключи персонажа (без префикса `${id}-`). Если id одного персонажа — префикс id другого
    // (rix / rix-tabaxi), чужие ключи исключаются.
    function collectCharacterData(id, allIds) {
        const prefix = `${id}-`;
        const longerPrefixes = allIds.filter(other => other !== id && other.startsWith(prefix)).map(other => `${other}-`);
        const data = {};
        for (let i = 0; i < backend.length; i++) {
            const key = backend.key(i);
            if (!key.startsWith(prefix)) continue;
            if (longerPrefixes.some(p => key.startsWith(p))) continue;
            data[key.slice(prefix.length)] = backend.getItem(key);
        }
        return data;
    }

    // Значения, которые приложение показывает, пока ничего не сохранено, — в файл они тоже должны попасть.
    function withDefaults(data, char) {
        const full = { ...data };
        if (!('inventory' in full)) full.inventory = JSON.stringify(getDefaultInventory(char.id));
        if (!('hp' in full)) full.hp = String(char.hpMax);
        if (!('hit-dice' in full)) full['hit-dice'] = String(char.level);
        return full;
    }

    // Собирает документ экспорта для персонажа из списка или null, если такого нет.
    function exportCharacter(id) {
        const characters = listCharacters();
        const char = characters.find(c => c.id === id);
        if (!char) return null;
        return {
            format: CHARACTER_EXPORT_FORMAT,
            schemaVersion: CHARACTER_EXPORT_SCHEMA_VERSION,
            exportedAt: new Date().toISOString(),
            character: char,
            data: withDefaults(collectCharacterData(char.id, characters.map(c => c.id)), char)
        };
    }

    // Применяет проверенный документ: заменяет персонажа с тем же id целиком и сохраняет список.
    function importCharacter(payload) {
        const id = payload.character.id;
        const characters = listCharacters();
        const stale = collectCharacterData(id, characters.map(c => c.id));
        Object.keys(stale).forEach(suffix => removeItem(`${id}-${suffix}`));
        Object.entries(payload.data).forEach(([suffix, value]) => setItem(`${id}-${suffix}`, value));
        const index = characters.findIndex(c => c.id === id);
        if (index >= 0) characters[index] = payload.character;
        else characters.push(payload.character);
        setItem(CHARACTERS_KEY, JSON.stringify(characters));
        return characters;
    }

    return {
        getItem, setItem, removeItem,
        loadCharacters, listCharacters, loadActiveCharacterId, saveCharacters, deleteCharacter,
        loadSettings, saveSettings,
        exportCharacter, importCharacter
    };
}

// Проверка файла импорта без побочных эффектов: { ok: true, payload } или { ok: false, error }.
function parseCharacterImport(text) {
    let payload;
    try {
        payload = JSON.parse(text);
    } catch (e) {
        return { ok: false, error: 'Файл не является корректным JSON.' };
    }
    if (!payload || typeof payload !== 'object' || payload.format !== CHARACTER_EXPORT_FORMAT) {
        return { ok: false, error: 'Это не файл персонажа этого приложения.' };
    }
    if (payload.schemaVersion !== CHARACTER_EXPORT_SCHEMA_VERSION) {
        return { ok: false, error: `Неподдерживаемая версия файла (${payload.schemaVersion}). Поддерживается версия ${CHARACTER_EXPORT_SCHEMA_VERSION}.` };
    }
    const c = payload.character;
    if (!c || typeof c !== 'object' || typeof c.id !== 'string' || !c.id || typeof c.name !== 'string') {
        return { ok: false, error: 'В файле нет данных персонажа (id и имя).' };
    }
    const d = payload.data;
    if (!d || typeof d !== 'object' || Array.isArray(d) || Object.values(d).some(v => typeof v !== 'string')) {
        return { ok: false, error: 'Сохранённые данные персонажа в файле повреждены.' };
    }
    return { ok: true, payload };
}

// Хранилище приложения. Браузерный localStorage берётся при обращении, а не при импорте модуля.
const browserBackend = {
    getItem: key => globalThis.localStorage.getItem(key),
    setItem: (key, value) => globalThis.localStorage.setItem(key, value),
    removeItem: key => globalThis.localStorage.removeItem(key),
    get length() { return globalThis.localStorage.length; },
    key: index => globalThis.localStorage.key(index)
};

const storage = createStorage(browserBackend);

export { createStorage, parseCharacterImport, storage };
