// Features that can be used a limited number of times between rests (Player's Handbook), found by their name in
// either locale. `classes`: class id → level; `modifiers`: ability modifiers; `proficiency`: the bonus.
import { storage } from '../storage/storage.js';
import { t } from '../i18n/i18n.js';

const byLevel = (level, steps) => steps.reduce((uses, [from, value]) => level >= from ? value : uses, 0);
const RAGE = [[1, 2], [3, 3], [6, 4], [12, 5], [17, 6], [20, 0]]; // 0: unlimited at 20

const LIMITED = [
    { id: 'rage', from: ['barbarian'], names: ['Ярость', 'Rage'], of: ({ classes, edition }) => edition === '2024'
        ? { max: byLevel(classes.barbarian || 0, [[1, 2], [3, 3], [6, 4], [12, 5], [17, 6]]), recharge: 'long', oneOnShort: true }
        : { max: byLevel(classes.barbarian || 0, RAGE), recharge: 'long' } },
    { id: 'second-wind', from: ['fighter'], names: ['Второе дыхание', 'Second Wind'], of: ({ classes, edition }) => edition === '2024'
        ? { max: byLevel(classes.fighter || 0, [[1, 2], [4, 3], [10, 4]]), recharge: 'long', oneOnShort: true }
        : { max: classes.fighter ? 1 : 0, recharge: 'short' } },
    { id: 'action-surge', from: ['fighter'], names: ['Всплеск действий', 'Action Surge'], of: ({ classes }) => ({ max: byLevel(classes.fighter || 0, [[2, 1], [17, 2]]), recharge: 'short' }) },
    { id: 'indomitable', from: ['fighter'], names: ['Непреклонность', 'Indomitable'], of: ({ classes }) => ({ max: byLevel(classes.fighter || 0, [[9, 1], [13, 2], [17, 3]]), recharge: 'long' }) },
    { id: 'channel-divinity', from: ['cleric', 'paladin'], names: ['Божественный канал', 'Channel Divinity'], of: ({ classes, edition }) => edition === '2024'
        ? { max: classes.cleric ? byLevel(classes.cleric, [[2, 2], [6, 3], [18, 4]]) : byLevel(classes.paladin || 0, [[3, 2], [11, 3]]), recharge: 'long', oneOnShort: true }
        : { max: classes.cleric ? byLevel(classes.cleric, [[2, 1], [6, 2], [18, 3]]) : byLevel(classes.paladin || 0, [[3, 1]]), recharge: 'short' } },
    { id: 'wild-shape', from: ['druid'], names: ['Дикий облик', 'Wild Shape'], of: ({ classes, edition }) => edition === '2024'
        ? { max: byLevel(classes.druid || 0, [[2, 2], [6, 3], [17, 4]]), recharge: 'long', oneOnShort: true }
        : { max: byLevel(classes.druid || 0, [[2, 2], [20, 0]]), recharge: 'short' } }, // 0: unlimited at 20
    { id: 'ki', from: ['monk'], names: ['Ки', 'Ki', 'Фокус монаха', "Monk's Focus"], of: ({ classes }) => ({ max: byLevel(classes.monk || 0, [[2, classes.monk]]), recharge: 'short' }) },
    { id: 'sorcery-points', from: ['sorcerer'], names: ['Источник магии', 'Font of Magic'], of: ({ classes }) => ({ max: byLevel(classes.sorcerer || 0, [[2, classes.sorcerer]]), recharge: 'long' }) },
    { id: 'bardic-inspiration', from: ['bard'], names: ['Бардовское вдохновение', 'Вдохновение барда', 'Bardic Inspiration'], of: ({ classes, modifiers }) => ({
        max: classes.bard ? Math.max(1, modifiers.cha) : 0, recharge: classes.bard >= 5 ? 'short' : 'long' }) },
    { id: 'divine-sense', from: ['paladin'], names: ['Божественное чутьё', 'Divine Sense'], of: ({ classes, modifiers }) => ({ max: classes.paladin ? Math.max(1, 1 + modifiers.cha) : 0, recharge: 'long' }) },
    { id: 'arcane-recovery', from: ['wizard'], names: ['Магическое восстановление', 'Arcane Recovery'], of: ({ classes }) => ({ max: classes.wizard ? 1 : 0, recharge: 'long' }) },
    { id: 'relentless-endurance', names: ['Непоколебимая стойкость', 'Relentless Endurance'], of: () => ({ max: 1, recharge: 'long' }) },
    { id: 'breath-weapon', names: ['Оружие дыхания', 'Breath Weapon'], of: ({ edition, proficiency }) => edition === '2024'
        ? { max: proficiency, recharge: 'long' } : { max: 1, recharge: 'short' } },
    { id: 'lucky', names: ['Везунчик', 'Lucky'], of: ({ edition, proficiency }) => ({ max: edition === '2024' ? proficiency : 3, recharge: 'long' }) }
];

// "Бардовское вдохновение (d6)" and "Channel Divinity (1/rest)" are the plain feature.
const plain = name => String(name || '').replace(/\s*\([^)]*\)\s*$/, '').trim().toLowerCase().replace(/ё/g, 'е');

// { id, max, recharge } for a limited feature the Character can use, otherwise null.
function limitedUses(name, context) {
    const key = plain(name);
    return usesOf(LIMITED.find(one => one.names.some(candidate => plain(candidate) === key)), context);
}

const usesById = (id, context) => usesOf(LIMITED.find(one => one.id === id), context);

function usesOf(feature, context) {
    if (!feature) return null;
    const uses = feature.of(context);
    // The class level the limit comes from, for features that grow with it.
    const level = feature.from?.map(id => context.classes[id]).find(Boolean);
    return uses.max > 0 ? { id: feature.id, ...uses, ...(level && { level }) } : null;
}

// What has been spent, per Character: { featureId: { spent, recharge, oneOnShort } }.
const usesKey = characterId => `${characterId}-feature-uses`;
const readSpent = characterId => JSON.parse(storage.getItem(usesKey(characterId))) || {};

function setSpent(characterId, uses, spent) {
    const all = readSpent(characterId);
    all[uses.id] = { spent, recharge: uses.recharge, oneOnShort: uses.oneOnShort };
    storage.setItem(usesKey(characterId), JSON.stringify(all));
}

function restSpent(all, restType) {
    if (restType === 'long') return {};
    return Object.fromEntries(Object.entries(all).map(([id, one]) => [id,
        { ...one, spent: one.recharge === 'short' ? 0 : Math.max(0, one.spent - (one.oneOnShort ? 1 : 0)) }]));
}

function restoreSpent(characterId, restType) {
    storage.setItem(usesKey(characterId), JSON.stringify(restSpent(readSpent(characterId), restType)));
}

const usesLeft = (max, spent) => Math.max(0, max - spent);
// The figure turns red when a third or less is left.
const isLow = (left, max) => left * 3 <= max;

const restsNote = recharge => t('learned.own.restores', { recharge: t(`learned.card.recharge.${recharge}`).toLocaleLowerCase() });

// The counter every limited thing shares: how many are left in big figures, a title with what gives them back,
// and the boxes (a ticked one is spent).
function counterHtml({ max, spent, title, note, boxes }) {
    const left = usesLeft(max, spent);
    return `<div class="feature-uses-row${isLow(left, max) ? ' low' : ''}">
        <div class="feature-uses-count" aria-live="polite"><span class="feature-uses-left">${left}</span><span class="feature-uses-max"> / ${max}</span></div>
        <div class="feature-uses-text"><span>${title}</span><small>${note}</small></div>
        <div class="custom-slot-boxes feature-uses">${boxes}</div>
    </div>`;
}

// Spell slots stand one level to a line, and what gives them back is said once above them.
function slotRowsHtml(rows, note) {
    if (!rows.length) return '';
    return `<p class="slot-note">${note}</p>` + rows.map(({ max, spent, title, boxes }) => {
        const left = usesLeft(max, spent);
        return `<div class="feature-uses-row slot-row${isLow(left, max) ? ' low' : ''}">
            <span class="slot-row-level">${title}</span>
            <div class="feature-uses-count" aria-live="polite"><span class="feature-uses-left">${left}</span><span class="feature-uses-max"> / ${max}</span></div>
            <div class="custom-slot-boxes feature-uses">${boxes}</div>
        </div>`;
    }).join('');
}

// Recounts a counter after its boxes were ticked or cleared.
function updateCounter(row) {
    const inputs = [...row.querySelectorAll('input')];
    const left = usesLeft(inputs.length, inputs.filter(input => input.checked).length);
    row.querySelector('.feature-uses-left').textContent = left;
    row.classList.toggle('low', isLow(left, inputs.length));
}

// Boxes fill from the left: ticking the third spends three, clearing a ticked one clears it and all after it.
const spentAfterClick = (index, checked) => checked ? index + 1 : index;

// In the capture phase, so the boxes are all set before whoever saves them reads them.
globalThis.document?.addEventListener('change', event => {
    const row = event.target.closest?.('.feature-uses-row');
    if (!row) return;
    const inputs = [...row.querySelectorAll('input')];
    const spent = spentAfterClick(inputs.indexOf(event.target), event.target.checked);
    inputs.forEach((input, i) => { input.checked = i < spent; });
}, true);

function usesRow(attribute, key, { max, spent, level, recharge }) {
    const boxes = Array.from({ length: max }, (_, i) =>
        `<label class="slot" title="${t('learned.uses.hint')}"><input type="checkbox" class="custom-slot-check" aria-label="${t('learned.uses.hint')}" ${attribute}="${key}" ${i < spent ? 'checked' : ''}></label>`).join('');
    const note = level ? `${t('learned.uses.atLevel', { level })} · ${restsNote(recharge)}` : restsNote(recharge);
    return counterHtml({ max, spent, title: t('learned.uses.title'), note, boxes });
}

export { limitedUses, usesById, readSpent, restSpent, restoreSpent, setSpent, isLow, restsNote, counterHtml, slotRowsHtml, updateCounter, spentAfterClick, usesRow };
