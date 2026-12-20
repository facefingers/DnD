// The level-up dialog: the player picks the average or a rolled hit die, sees how the hit points add up
// (die, Constitution modifier, Tough) and confirms. The rules are in hp.js; the sheet passes in what it
// knows and applies the result (`onApply`), so this file needs nothing from the sheet.
import { MAX_LEVEL, extraHpPerLevel, hasTough, levelUpHp, parseHitDie, rollHitDie } from './hp.js';
import { t } from '../i18n/i18n.js';

let state = null; // { die, con, tough, level, hpMax, onApply, method, roll, classId, onSelectClass }

const el = id => document.getElementById(id);

function current() {
    const { die, method, roll, con, tough, character, classId } = state;
    if (method === 'rolled' && !(Number.isInteger(roll) && roll >= 1 && roll <= die)) return null;
    return levelUpHp({ die, method, roll, con, tough, extra: extraHpPerLevel(character, classId || character.class) });
}

function render() {
    const { die, level, hpMax, con, tough, method } = state;
    el('level-up-title').textContent = t('levelUp.title', { level: level + 1 });
    el('level-up-die').textContent = t('levelUp.hitDie', { die });
    el('level-up-average-label').textContent = t('levelUp.average', { value: die / 2 + 1 });
    el('level-up-rolled-row').hidden = method !== 'rolled';
    el('level-up-roll-input').max = String(die);
    const result = current();
    const confirm = el('level-up-confirm');
    confirm.disabled = !result;
    el('level-up-sum').textContent = result
        ? [
            t('levelUp.sum.base', { value: result.breakdown.base }),
            t('levelUp.sum.con', { value: result.breakdown.conMod >= 0 ? `+${result.breakdown.conMod}` : result.breakdown.conMod }),
            tough ? t('levelUp.sum.tough') : '',
            result.breakdown.extra ? t('levelUp.sum.extra', { value: result.breakdown.extra }) : '',
            result.breakdown.raised ? t('levelUp.sum.minimum') : ''
        ].filter(Boolean).join(' · ')
        : t('levelUp.needRoll', { die });
    el('level-up-total').textContent = result ? t('levelUp.total', { gain: result.gain, from: hpMax, to: hpMax + result.gain }) : '';
}

// Opens the dialog. `ctx` = { character, die (number or "d8"), newHtml (the "new at this level" part), onApply({ gain, level, classId }),
// classes [{ id, name, isNew }] and classId (the class to advance; with several to choose from a selector shows),
// onSelectClass(id) -> { die, newHtml, warning } (called when the player picks another class) }.
function openLevelUpDialog({ character, die, newHtml = '', onApply, classes = [], classId = null, onSelectClass = null }) {
    const sides = parseHitDie(die) || 8;
    if (character.level >= MAX_LEVEL) { alert(t('levelUp.maxLevel')); return; }
    state = { character, die: sides, con: character.con, tough: hasTough(character), level: character.level, hpMax: character.hpMax, onApply, method: 'average', roll: null, classId, onSelectClass };
    renderClassSelector(classes, classId);
    el('level-up-class-warning').textContent = '';
    el('level-up-method-average').checked = true;
    el('level-up-roll-input').value = '';
    el('level-up-new').innerHTML = newHtml;
    el('level-up-modal').querySelector('.modal-body').scrollTop = 0;
    render();
    el('level-up-modal').classList.add('active');
}

function renderClassSelector(classes, classId) {
    const row = el('level-up-class-row');
    row.hidden = classes.length < 2;
    el('level-up-class').innerHTML = classes.map(c => `<option value="${c.id}"${c.id === classId ? ' selected' : ''}>${c.name}${c.isNew ? ' ' + t('levelUp.class.new') : ''}</option>`).join('');
}

// The player advances another class: its hit die, new features and a prerequisite warning replace the old ones.
async function setLevelUpClass(classId) {
    if (!state?.onSelectClass) return;
    const result = await state.onSelectClass(classId);
    if (!state) return;
    state.classId = classId;
    state.die = parseHitDie(result.die) || state.die;
    state.roll = null;
    el('level-up-roll-input').value = '';
    el('level-up-new').innerHTML = result.newHtml || '';
    el('level-up-class-warning').textContent = result.warning || '';
    render();
}

function closeLevelUpDialog() {
    el('level-up-modal')?.classList.remove('active');
    state = null;
}

function setLevelUpMethod(method) {
    if (!state) return;
    state.method = method;
    render();
}

// The player types the roll they made at the table.
function setLevelUpRoll(value) {
    if (!state) return;
    const roll = parseInt(value, 10);
    state.roll = Number.isNaN(roll) ? null : roll;
    render();
}

// Or the app rolls it.
function rollLevelUpDie() {
    if (!state) return;
    state.roll = rollHitDie(state.die);
    el('level-up-roll-input').value = String(state.roll);
    render();
}

function confirmLevelUp() {
    if (!state) return;
    const result = current();
    if (!result) return;
    const { onApply, level, classId } = state;
    closeLevelUpDialog();
    onApply({ gain: result.gain, level: level + 1, classId });
}

export { closeLevelUpDialog, confirmLevelUp, openLevelUpDialog, rollLevelUpDie, setLevelUpClass, setLevelUpMethod, setLevelUpRoll };
