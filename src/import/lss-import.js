// Import of a longstoryshort character (issue #55). Pure: takes the file text, the Locale's spell details and
// the ids of the classes the app knows, returns a Character in this app's shape plus its stored data.
// Only structure is read (their public JSON Schema: https://longstoryshort.app/schema/v1/character.json);
// it accepts the wrapper export ({ jsonType, version, edition, spells, data: "<json string>" }) and the bare
// character object that the schema describes.
import { SKILL_NAMES_RU } from '../rules-engine/engine.js';

const ABILITIES = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
const slugOf = text => String(text || '').toLowerCase().trim().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-+|-+$/g, '');
const num = (value, fallback = 0) => { const n = Number(value); return Number.isFinite(n) ? n : fallback; };
const valueOf = field => (field && typeof field === 'object' && 'value' in field ? field.value : field);

// A Tiptap document (their rich text) as plain text, one block per line.
function tiptapText(node) {
    if (!node || typeof node !== 'object') return '';
    if (typeof node.text === 'string') return node.text;
    const inner = (node.content || []).map(tiptapText);
    return ['paragraph', 'heading', 'listItem', 'bulletList', 'orderedList', 'doc'].includes(node.type) ? inner.join(node.type === 'doc' || /List$/.test(node.type) ? '\n' : '').trim() : inner.join('');
}

// Their formulas such as "10+[DEX]" evaluated from the ability scores; 10 when it cannot be read.
function evaluateFormula(formula, scores) {
    const text = String(formula ?? '').replace(/\[(STR|DEX|CON|INT|WIS|CHA)\]/gi, (_, key) => String(Math.floor((scores[key.toLowerCase()] - 10) / 2)));
    if (!/^[\d+\-\s]+$/.test(text)) return null;
    try { return text.replace(/\s+/g, '').match(/[+-]?\d+/g).reduce((sum, part) => sum + Number(part), 0); } catch (e) { return null; }
}

function unwrap(text) {
    let file;
    try { file = JSON.parse(text); } catch (e) { return { error: 'notJson' }; }
    if (!file || typeof file !== 'object' || file.jsonType !== 'character') return { error: 'notLss' };
    if (typeof file.data === 'string') {
        try { return { wrapper: file, sheet: JSON.parse(file.data) }; } catch (e) { return { error: 'notJson' }; }
    }
    if (file.data && typeof file.data === 'object') return { wrapper: file, sheet: file.data };
    return { wrapper: {}, sheet: file };
}

const isLss = text => { try { return JSON.parse(text)?.jsonType === 'character'; } catch (e) { return false; } };

// options: { classIds: Set<string>, spellDetails: { [slug]: stored-spell-shape } | null, newId: string, now: number }
function importLssCharacter(text, { classIds = new Set(), spellDetails = null, newId, now = Date.now() } = {}) {
    const { wrapper, sheet, error } = unwrap(text);
    if (error) return { ok: false, error };
    if (!sheet.info || !sheet.stats || typeof sheet.name !== 'object') return { ok: false, error: 'incomplete' };
    const warnings = [];

    const scores = Object.fromEntries(ABILITIES.map(key => [key, num(sheet.stats[key]?.score, 10)]));
    const info = sheet.info;
    const classId = info.charClass?.id && classIds.has(info.charClass.id) ? info.charClass.id : (classIds.has(slugOf(info.charClass?.value)) ? slugOf(info.charClass.value) : null);
    if (!classId) warnings.push({ key: 'unknownClass', name: info.charClass?.value || '' });
    const level = Math.max(1, Math.min(20, num(valueOf(info.level), 1)));
    const vitality = sheet.vitality || {};
    const hpMax = Math.max(1, num(valueOf(vitality['hp-max']), 1) + num(valueOf(vitality['hp-max-bonus']), 0));

    // Skills: `isProf` true or 1 proficient, 2 expertise.
    const skillIds = Object.keys(SKILL_NAMES_RU);
    // Their keys have spaces ("sleight of hand"), ours hyphens.
    const theirs = id => sheet.skills?.[id.replaceAll('-', ' ')] ?? sheet.skills?.[id];
    const profLevel = skill => { const v = skill?.isProf; return v === true ? 1 : num(v, 0); };
    const skillProficiencies = skillIds.filter(id => profLevel(theirs(id)) >= 1).map(id => SKILL_NAMES_RU[id]);
    const expertiseSkills = skillIds.filter(id => profLevel(theirs(id)) >= 2).map(id => SKILL_NAMES_RU[id]);

    const acFormula = evaluateFormula(valueOf(vitality.ac), scores);
    if (acFormula === null) warnings.push({ key: 'acFormula', value: String(valueOf(vitality.ac) ?? '') });
    const shield = vitality.shield?.value ? num(vitality.shield.mod, 2) : 0;
    const coins = sheet.coins || {};

    const character = {
        id: newId,
        edition: wrapper.edition === '2024' ? '2024' : '2014',
        name: String(valueOf(sheet.name) || 'Imported'),
        race: slugOf(info.race?.id || info.race?.value) || 'human',
        ...(info.subrace?.id ? { subrace: info.subrace.id } : {}),
        background: slugOf(info.background?.id || info.background?.value),
        class: classId || slugOf(info.charClass?.value) || 'fighter',
        ...(info.charSubclass?.value ? { subclass: { id: info.charSubclass.id || null, name: String(info.charSubclass.value) } } : {}),
        level,
        ...scores,
        hpMax,
        ac: (acFormula ?? 10) + shield,
        skillProficiencies,
        expertiseSkills,
        feats: [],
        pendingChoices: [],
        // A platinum coin of the books is 10 gp; the sheet's is 100 gp.
        money: { platinum: Math.floor(num(valueOf(coins.pp)) / 10), gold: num(valueOf(coins.gp)) + (num(valueOf(coins.pp)) % 10) * 10 + Math.floor(num(valueOf(coins.ep)) / 2), silver: num(valueOf(coins.sp)) + (num(valueOf(coins.ep)) % 2) * 50, copper: num(valueOf(coins.cp)) }
    };
    const spellAbility = sheet.spellsInfo?.base?.code;
    if (ABILITIES.includes(spellAbility)) character.spellcastingAbility = spellAbility;

    const data = {
        hp: String(Math.min(num(valueOf(vitality['hp-current']), hpMax), hpMax + 0)),
        'hit-dice': String(Math.max(0, num(valueOf(vitality['hp-dice-current']), level)))
    };
    if (num(valueOf(vitality['hp-temp'])) > 0) data['temp-hp'] = String(num(valueOf(vitality['hp-temp'])));
    if (num(sheet.exhaustion) > 0) data.exhaustion = String(Math.min(6, num(sheet.exhaustion)));
    data['inspiration-player'] = sheet.inspiration ? 'true' : 'false';
    data.money = JSON.stringify(character.money);

    // Spell slots: "slots-N" { value: total, filled: used }.
    const slots = {};
    for (let n = 1; n <= 9; n++) {
        const total = num(sheet.spells?.[`slots-${n}`]?.value);
        if (total > 0) slots[n] = { total, used: Math.min(num(sheet.spells[`slots-${n}`].filled), total) };
    }
    if (Object.keys(slots).length) data['custom-slots'] = JSON.stringify(slots);

    // SRD spells by slug (book, prepared, granted); slugs the app does not know are reported, not guessed.
    const known = []; const unknownSpells = [];
    const wanted = [...new Set([...(wrapper.spells?.book || []), ...(wrapper.spells?.prepared || []), ...(wrapper.spells?.granted || []).map(g => g.id)])];
    wanted.forEach((slug, i) => {
        const detail = spellDetails?.[slug];
        if (!detail) { unknownSpells.push(slug); return; }
        known.push({ id: now + i, name: detail.name, level: detail.level, time: detail.castingTime || '', range: detail.range || '', duration: detail.duration || '', components: detail.components || [], material: detail.material || '', roll: '', description: [...(detail.description || []), ...(detail.higherLevel || [])].join('\n') });
    });
    if (known.length) data.spells = JSON.stringify(known);
    if (unknownSpells.length) warnings.push({ key: 'unknownSpells', count: unknownSpells.length });

    // Weapons as inventory records; coins already in money.
    const weapons = (Array.isArray(sheet.weaponsList) ? sheet.weaponsList : []).map(weapon => {
        const damage = [valueOf(weapon.dmg), valueOf(weapon.dmgType)].filter(Boolean).join(' ');
        return { name: String(valueOf(weapon.name) || '?'), detail: damage, description: damage, count: 1, equipped: true };
    });
    if (weapons.length) data.inventory = JSON.stringify({ weapon: weapons, armor: [], tool: [], consumable: [], ingredient: [], misc: [] });

    // Resources become learned abilities with uses; rich-text blocks become notes (plain text).
    const resources = Object.values(sheet.resources || {}).filter(resource => resource && resource.name).map((resource, i) => ({
        id: now + 1000 + i, name: String(resource.name), description: String(resource.notes || ''), source: 'longstoryshort',
        maxUses: num(resource.max), currentUses: num(resource.current), recharge: resource.isLongRest ? 'long' : resource.isShortRest ? 'short' : 'passive'
    }));
    if (resources.length) data['learned-abilities'] = JSON.stringify(resources);
    const notes = Object.entries(sheet.text || {}).map(([key, block]) => ({ key, body: tiptapText(block?.value?.data) })).filter(note => note.body)
        .map((note, i) => ({ text: `${note.key}: ${note.body}`, timestamp: now + i }));
    if (notes.length) data.notes = JSON.stringify(notes);

    return { ok: true, character, data, warnings };
}

export { evaluateFormula, importLssCharacter, isLss, tiptapText };
