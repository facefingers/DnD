import { getDefaultInventory } from '../seed/seeds.js';
import { t } from '../i18n/i18n.js';
import { migrateExport } from './export-migrations.js';

// Единственное место, которое обращается к браузерному хранилищу (localStorage). См. ADR-0001.
//
// Формат: по одному версионному JSON-документу на персонажа (`dnd:character:<id>`) и один документ
// приложения (`dnd:app`). Старые ключи (`characters`, `${id}-hp`, ...) приложение больше не читает;
// удалить их можно только явно: findLegacyKeys / deleteLegacyKeys. Хранилище подставляется снаружи
// (в тестах — подделка).

const APP_DOC_KEY = 'dnd:app';
const CHARACTER_DOC_PREFIX = 'dnd:character:';
const DOC_SCHEMA_VERSION = 1;

// Старые ключи верхнего уровня (их больше никто не читает; нужны только для явной очистки)
const LEGACY_TOP_LEVEL_KEYS = ['characters', 'activeCharacterId', 'appSettings', 'activeTab', 'skillsOnlyProficient'];

// Глобальные строковые значения, которые живут в документе приложения.
const APP_GLOBAL_KEYS = ['activeTab', 'skillsOnlyProficient', 'skillsGrouped', 'offeredSeeds', 'customRules'];

const CHARACTER_EXPORT_FORMAT = 'dnd-character-sheet';
const CHARACTER_EXPORT_SCHEMA_VERSION = 2;

// Какие данные персонажа мы знаем и как проверяем значение, которое мастер персонажа положил в
// временные ключи нового персонажа. Неизвестные и повреждённые значения пропускаются.
const isJson = v => { try { JSON.parse(v); return true; } catch (e) { return false; } };
const isInt = v => /^-?\d+$/.test(String(v).trim());
const KNOWN_CHARACTER_DATA = [
    [/^(?:spells|notes|money|inventory|inventory-category-order|inventory-category-columns|feature-uses|trash|learned-abilities|conditions|tab-order|notes-module-order|card-order-.+|events|custom-slots|journal|folded|layout|stats-order)$/, isJson],
    [/^(?:hp|temp-hp|exhaustion|hit-dice)$/, isInt],
    [/^inspiration-(?:player|dm)$/, v => v === 'true' || v === 'false'],
    [/^spell-slot-\d+$/, v => v === 'checked' || v === 'unchecked']
];
const isValidCharacterValue = (suffix, value) =>
    typeof value === 'string' && KNOWN_CHARACTER_DATA.some(([pattern, valid]) => pattern.test(suffix) && valid(value));

function createStorage(backend) {
    // --- Документы ---
    const cache = new Map();
    const characterIds = new Set(); // все id, у которых есть документ (в том числе удалённые из списка)
    let booted = false;

    function readDoc(key) {
        if (cache.has(key)) return cache.get(key);
        const raw = backend.getItem(key);
        let doc = null;
        if (raw) {
            try { doc = JSON.parse(raw); } catch (e) { doc = null; }
            if (!doc || typeof doc !== 'object') doc = null;
        }
        cache.set(key, doc);
        return doc;
    }

    function writeDoc(key, doc) {
        backend.setItem(key, JSON.stringify(doc));
        cache.set(key, doc);
    }

    const readApp = () => readDoc(APP_DOC_KEY);
    const writeApp = doc => writeDoc(APP_DOC_KEY, doc);
    const readCharacter = id => readDoc(CHARACTER_DOC_PREFIX + id);
    const writeCharacter = doc => {
        writeDoc(CHARACTER_DOC_PREFIX + doc.id, doc);
        characterIds.add(doc.id);
    };

    // Временные ключи `${id}-...` нового персонажа, пока для него нет документа. Если id одного персонажа — префикс
    // id другого (rix / rix-tabaxi), чужие ключи исключаются.
    function stagedKeysOf(id, allIds) {
        const prefix = `${id}-`;
        const longer = allIds.filter(other => other !== id && other.startsWith(prefix)).map(other => `${other}-`);
        const result = {};
        for (let i = 0; i < backend.length; i++) {
            const key = backend.key(i);
            if (!key.startsWith(prefix)) continue;
            if (longer.some(p => key.startsWith(p))) continue;
            result[key.slice(prefix.length)] = backend.getItem(key);
        }
        return result;
    }

    // Копирует известные, не повреждённые временные значения персонажа в его документ.
    function buildCharacterDoc(character, allIds) {
        const data = {};
        Object.entries(stagedKeysOf(character.id, allIds)).forEach(([suffix, value]) => {
            if (isValidCharacterValue(suffix, value)) data[suffix] = value;
        });
        return { schemaVersion: DOC_SCHEMA_VERSION, id: character.id, character, data };
    }

    function boot() {
        if (booted) return;
        booted = true;
        for (let i = 0; i < backend.length; i++) {
            const key = backend.key(i);
            if (key.startsWith(CHARACTER_DOC_PREFIX)) characterIds.add(key.slice(CHARACTER_DOC_PREFIX.length));
        }
    }

    // Приложение с повреждённым документом приложения остаётся рабочим: берём пустой.
    function app() {
        boot();
        let doc = readApp();
        if (!doc) {
            doc = { schemaVersion: DOC_SCHEMA_VERSION, characterIds: [], activeCharacterId: null, appSettings: null, globals: {} };
            writeApp(doc);
        }
        doc.characterIds = Array.isArray(doc.characterIds) ? doc.characterIds : [];
        doc.globals = doc.globals && typeof doc.globals === 'object' ? doc.globals : {};
        return doc;
    }

    // --- Доступ по ключам, как в localStorage (строки) ---

    // `${id}-suffix` → документ персонажа с самым длинным подходящим id.
    function resolveCharacterKey(key) {
        let best = null;
        characterIds.forEach(id => {
            if (key.startsWith(`${id}-`) && (!best || id.length > best.length)) best = id;
        });
        return best ? { id: best, suffix: key.slice(best.length + 1) } : null;
    }

    function getItem(key) {
        const doc = app();
        if (APP_GLOBAL_KEYS.includes(key)) return key in doc.globals ? doc.globals[key] : null;
        const target = resolveCharacterKey(key);
        if (target) {
            const charDoc = readCharacter(target.id);
            return charDoc && charDoc.data && target.suffix in charDoc.data ? charDoc.data[target.suffix] : null;
        }
        return backend.getItem(key);
    }

    function setItem(key, value) {
        const doc = app();
        const text = String(value);
        if (APP_GLOBAL_KEYS.includes(key)) {
            doc.globals[key] = text;
            writeApp(doc);
            return;
        }
        const target = resolveCharacterKey(key);
        if (target) {
            const charDoc = readCharacter(target.id);
            if (charDoc) {
                charDoc.data = charDoc.data || {};
                charDoc.data[target.suffix] = text;
                writeCharacter(charDoc);
                return;
            }
        }
        // Персонаж ещё не в списке (его создают): значения лежат во временных ключах и подхватятся в saveCharacters.
        backend.setItem(key, text);
    }

    function removeItem(key) {
        const doc = app();
        if (APP_GLOBAL_KEYS.includes(key)) {
            delete doc.globals[key];
            writeApp(doc);
            return;
        }
        const target = resolveCharacterKey(key);
        const charDoc = target && readCharacter(target.id);
        if (charDoc && charDoc.data) {
            delete charDoc.data[target.suffix];
            writeCharacter(charDoc);
            return;
        }
        backend.removeItem(key);
    }

    // --- Персонажи ---

    // Список сохранённых персонажей или null, если ничего не сохранено (первый запуск).
    function loadCharacters() {
        const list = listCharacters();
        return list.length ? list : null;
    }

    function listCharacters() {
        return app().characterIds.map(id => readCharacter(id)).filter(doc => doc && doc.character).map(doc => doc.character);
    }

    function loadActiveCharacterId() {
        return app().activeCharacterId;
    }

    // Записывает список персонажей (и активного, если передан). Новым персонажам заводится документ,
    // в который копируются их значения из временных ключей (так их создаёт мастер персонажа).
    function saveCharacters(characters, activeCharacterId) {
        const doc = app();
        const allIds = characters.map(c => c.id);
        characters.forEach(character => {
            const charDoc = readCharacter(character.id);
            if (charDoc) {
                charDoc.character = character;
                writeCharacter(charDoc);
            } else {
                writeCharacter(buildCharacterDoc(character, allIds));
            }
        });
        doc.characterIds = allIds;
        if (activeCharacterId !== undefined) doc.activeCharacterId = activeCharacterId;
        writeApp(doc);
    }

    // Убирает персонажа из списка. Его документ остаётся.
    function deleteCharacter(id) {
        const doc = app();
        doc.characterIds = doc.characterIds.filter(existing => existing !== id);
        writeApp(doc);
        return listCharacters();
    }

    // --- Явная очистка старых ключей ---

    // Старые ключи в хранилище: верхнего уровня и `${id}-...` известных персонажей. Только читает.
    function findLegacyKeys() {
        boot();
        const keys = [];
        for (let i = 0; i < backend.length; i++) {
            const key = backend.key(i);
            if (key.startsWith('dnd:')) continue;
            if (LEGACY_TOP_LEVEL_KEYS.includes(key) || resolveCharacterKey(key)) keys.push(key);
        }
        return keys;
    }

    // Удаляет старые ключи. Вызывать только по явному действию владельца. Возвращает число удалённых.
    function deleteLegacyKeys() {
        const keys = findLegacyKeys();
        keys.forEach(key => backend.removeItem(key));
        return keys.length;
    }

    // --- Настройки приложения ---

    // Возвращает сохранённые настройки или null.
    function loadSettings() {
        const settings = app().appSettings;
        return settings && typeof settings === 'object' ? settings : null;
    }

    function saveSettings(settings) {
        const doc = app();
        doc.appSettings = settings;
        writeApp(doc);
    }

    // --- Экспорт / импорт персонажа ---

    // Значения, которые приложение показывает, пока ничего не сохранено, — в файл они тоже должны попасть.
    function withDefaults(data, char) {
        const full = { ...data };
        if (!('inventory' in full)) full.inventory = JSON.stringify(getDefaultInventory(char.id));
        if (!('hp' in full)) full.hp = String(char.hpMax);
        if (!('hit-dice' in full)) full['hit-dice'] = String(char.level);
        return full;
    }

    // Собирает документ экспорта для персонажа из списка или null, если такого нет.
    // Формат файла прежний, поэтому файлы, выгруженные до перехода на документы, по-прежнему импортируются.
    function exportCharacter(id) {
        const char = listCharacters().find(c => c.id === id);
        if (!char) return null;
        const charDoc = readCharacter(id);
        return {
            format: CHARACTER_EXPORT_FORMAT,
            schemaVersion: CHARACTER_EXPORT_SCHEMA_VERSION,
            exportedAt: new Date().toISOString(),
            character: char,
            data: withDefaults(charDoc.data || {}, char)
        };
    }

    // Применяет проверенный документ: заменяет персонажа с тем же id целиком.
    function importCharacter(payload) {
        const doc = app();
        const id = payload.character.id;
        writeCharacter({ schemaVersion: DOC_SCHEMA_VERSION, id, character: payload.character, data: { ...payload.data } });
        if (!doc.characterIds.includes(id)) doc.characterIds.push(id);
        writeApp(doc);
        return listCharacters();
    }

    return {
        getItem, setItem, removeItem,
        loadCharacters, listCharacters, loadActiveCharacterId, saveCharacters, deleteCharacter,
        loadSettings, saveSettings,
        exportCharacter, importCharacter,
        findLegacyKeys, deleteLegacyKeys
    };
}

// Проверка файла импорта без побочных эффектов: { ok: true, payload } или { ok: false, error }.
function parseCharacterImport(text) {
    let payload;
    try {
        payload = JSON.parse(text);
    } catch (e) {
        return { ok: false, error: t('characters.import.notJson') };
    }
    if (!payload || typeof payload !== 'object' || payload.format !== CHARACTER_EXPORT_FORMAT) {
        return { ok: false, error: t('characters.import.notCharacter') };
    }
    const c = payload.character;
    if (!c || typeof c !== 'object' || typeof c.id !== 'string' || !c.id || typeof c.name !== 'string') {
        return { ok: false, error: t('characters.import.noCharacter') };
    }
    // Файлы старых версий переводятся на текущую; новее текущей — отказ.
    const migrated = migrateExport(payload, CHARACTER_EXPORT_SCHEMA_VERSION);
    if (!migrated.ok) {
        return { ok: false, error: t('characters.import.unsupportedVersion', { version: payload.schemaVersion, supported: CHARACTER_EXPORT_SCHEMA_VERSION }) };
    }
    payload = migrated.payload;
    const d = payload.data;
    if (!d || typeof d !== 'object' || Array.isArray(d) || Object.values(d).some(v => typeof v !== 'string')) {
        return { ok: false, error: t('characters.import.corruptData') };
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
