import { characters } from './characters.js';
import { parseCharacterImport, storage } from '../storage/storage.js';
import { getLocale, t } from '../i18n/i18n.js';
import { classData } from '../data/catalog/active-catalogs.js';
import { loadSpellDetails } from '../data/catalog/reference.js';
import { importLssCharacter, isLss } from '../import/lss-import.js';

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
    reader.onerror = () => alert(t('characters.transfer.readFailed'));
    reader.onload = () => {
        const text = String(reader.result);
        if (isLss(text)) { importLongstoryshort(text); return; }
        const result = parseCharacterImport(text);
        if (!result.ok) {
            alert(t('characters.transfer.rejected', { error: result.error }));
            return;
        }
        const { payload } = result;
        const existing = characters.find(c => c.id === payload.character.id);
        if (existing && !confirm(t('characters.transfer.confirmReplace', { name: existing.name }))) {
            return;
        }
        storage.importCharacter(payload);
        // Перезагрузка — самый надёжный способ перерисовать все данные персонажа.
        location.reload();
    };
    reader.readAsText(file);
}

// A longstoryshort character becomes a new Character (never replaces one). Spells come from the SRD details of the
// imported edition; what the app cannot place is reported, not guessed.
async function importLongstoryshort(text) {
    let edition = '2014';
    try { edition = JSON.parse(text).edition === '2024' ? '2024' : '2014'; } catch (e) { /* the importer reports it */ }
    let spellDetails = null;
    try { spellDetails = (await loadSpellDetails(edition, getLocale())).data; } catch (e) { console.error(e); }
    const result = importLssCharacter(text, { classIds: new Set(Object.keys(classData)), spellDetails, newId: `char-${crypto.randomUUID()}` });
    if (!result.ok) {
        alert(t('characters.lss.rejected', { error: t(`characters.lss.error.${result.error}`) }));
        return;
    }
    const notes = result.warnings.map(warning => t(`characters.lss.warning.${warning.key}`, warning));
    if (!confirm([t('characters.lss.confirm', { name: result.character.name }), ...notes].join('\n'))) return;
    storage.importCharacter({ character: result.character, data: result.data });
    location.reload();
}

export { exportCharacter, handleCharacterImportFile, triggerCharacterImport };
