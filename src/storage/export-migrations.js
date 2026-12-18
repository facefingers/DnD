// Миграции файла экспорта персонажа. Каждая переводит документ с версии N на N+1 и ничего не теряет.
// Чтобы поменять формат: увеличьте CHARACTER_EXPORT_SCHEMA_VERSION в storage.js и добавьте шаг с ключом старой версии.
const MIGRATIONS = {
    // v1 -> v2: персонаж получает поля, которые появились при повышении уровня и выборе правил.
    1: payload => ({
        ...payload,
        schemaVersion: 2,
        character: {
            ...payload.character,
            edition: payload.character.edition || '2014',
            feats: Array.isArray(payload.character.feats) ? payload.character.feats : [],
            pendingChoices: Array.isArray(payload.character.pendingChoices) ? payload.character.pendingChoices : []
        }
    })
};

// Приводит payload к версии `target`. Возвращает { ok: true, payload } или { ok: false, reason: 'unsupported' }.
function migrateExport(payload, target) {
    let version = payload.schemaVersion;
    if (!Number.isInteger(version) || version < 1 || version > target) return { ok: false, reason: 'unsupported' };
    let current = payload;
    while (version < target) {
        const step = MIGRATIONS[version];
        if (!step || !current.character || typeof current.character !== 'object') return { ok: false, reason: 'unsupported' };
        current = step(current);
        version = current.schemaVersion;
    }
    return { ok: true, payload: current };
}

export { migrateExport };
