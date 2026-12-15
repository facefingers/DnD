import { getDefaultInventory } from '../seed/seeds.js';
import { characters, saveCharacters } from './characters.js';

// Экспорт / импорт персонажа в JSON-файл.
// Работает поверх текущего хранилища: массив `characters` + ключи localStorage вида `${id}-...`.
const CHARACTER_EXPORT_FORMAT = 'dnd-character-sheet';
const CHARACTER_EXPORT_SCHEMA_VERSION = 1;

// Ключи localStorage, принадлежащие персонажу (без префикса `${id}-`).
// Если id одного персонажа — префикс id другого (rix / rix-tabaxi), чужие ключи исключаются.
function collectCharacterData(id, allIds, storage) {
    const prefix = `${id}-`;
    const longerPrefixes = allIds.filter(other => other !== id && other.startsWith(prefix)).map(other => `${other}-`);
    const data = {};
    for (let i = 0; i < storage.length; i++) {
        const key = storage.key(i);
        if (!key.startsWith(prefix)) continue;
        if (longerPrefixes.some(p => key.startsWith(p))) continue;
        data[key.slice(prefix.length)] = storage.getItem(key);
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

function buildCharacterExport(char, allCharacters, storage) {
    return {
        format: CHARACTER_EXPORT_FORMAT,
        schemaVersion: CHARACTER_EXPORT_SCHEMA_VERSION,
        exportedAt: new Date().toISOString(),
        character: char,
        data: withDefaults(collectCharacterData(char.id, allCharacters.map(c => c.id), storage), char)
    };
}

// Возвращает { ok: true, payload } или { ok: false, error } — без побочных эффектов.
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

// Применяет импорт: заменяет персонажа с тем же id целиком. Подтверждение — на стороне вызывающего.
function applyCharacterImport(payload, allCharacters, storage) {
    const id = payload.character.id;
    const allIds = allCharacters.map(c => c.id);
    const stale = collectCharacterData(id, allIds, storage);
    Object.keys(stale).forEach(suffix => storage.removeItem(`${id}-${suffix}`));
    Object.entries(payload.data).forEach(([suffix, value]) => storage.setItem(`${id}-${suffix}`, value));
    const index = allCharacters.findIndex(c => c.id === id);
    if (index >= 0) allCharacters[index] = payload.character;
    else allCharacters.push(payload.character);
}

function exportCharacter(charId) {
    const char = characters.find(c => c.id === charId);
    if (!char) return;
    const payload = buildCharacterExport(char, characters, localStorage);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${char.id}.dnd-character.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function triggerCharacterImport() {
    const input = document.getElementById('character-import-input');
    input.value = '';
    input.click();
}

function handleCharacterImportFile(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onerror = () => alert('Не удалось прочитать файл.');
    reader.onload = () => {
        const result = parseCharacterImport(String(reader.result));
        if (!result.ok) {
            alert(`Импорт отклонён: ${result.error}\nНичего не изменено.`);
            return;
        }
        const { payload } = result;
        const existing = characters.find(c => c.id === payload.character.id);
        if (existing && !confirm(`Персонаж «${existing.name}» с таким id уже есть. Заменить его данными из файла? Текущие данные будут потеряны.`)) {
            return;
        }
        applyCharacterImport(payload, characters, localStorage);
        saveCharacters();
        // Перезагрузка — самый надёжный способ перерисовать все данные персонажа.
        location.reload();
    };
    reader.readAsText(file);
}

export { exportCharacter, handleCharacterImportFile, triggerCharacterImport };
