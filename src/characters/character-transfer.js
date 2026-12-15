import { characters } from './characters.js';
import { parseCharacterImport, storage } from '../storage/storage.js';

// Экспорт / импорт персонажа в JSON-файл. Чтение и запись данных — в модуле хранилища.

function exportCharacter(charId) {
    const payload = storage.exportCharacter(charId);
    if (!payload) return;
    const char = payload.character;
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
        storage.importCharacter(payload);
        // Перезагрузка — самый надёжный способ перерисовать все данные персонажа.
        location.reload();
    };
    reader.readAsText(file);
}

export { exportCharacter, handleCharacterImportFile, triggerCharacterImport };
