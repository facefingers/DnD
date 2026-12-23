import { activeCharacterId, character } from '../characters/characters.js';
import { storage } from '../storage/storage.js';
import { t } from '../i18n/i18n.js';
import { COINS, applyMoney } from './wallet.js';

// === ДЕНЬГИ ===
const moneyKey = () => `${activeCharacterId}-money`;
const readMoney = () => JSON.parse(storage.getItem(moneyKey())) || character.money || { platinum: 0, gold: 0, silver: 0, copper: 0 };
const input = coin => document.getElementById(`modal-${coin}-input`);

function renderMoney() {
    const money = readMoney();
    for (const coin of COINS) document.getElementById(`money-${coin}`).textContent = money[coin] || 0;
}


let moneyModalMode = 'add'; // 'add' | 'subtract' | 'set'


const typedAmounts = () => Object.fromEntries(COINS.map(coin => [coin, Math.max(0, parseInt(input(coin).value, 10) || 0)]));

// The line under the inputs: what the wallet becomes, or that there is not enough.
function updateMoneyPreview() {
    const money = readMoney();
    const next = applyMoney(money, typedAmounts(), moneyModalMode);
    const preview = document.getElementById('money-preview');
    preview.textContent = next
        ? t('money.preview', { list: COINS.map(coin => `${next[coin]} ${t(`money.label.${coin}`)}`).join(' · ') })
        : t('money.insufficient');
    preview.classList.toggle('is-short', !next);
    document.getElementById('money-save').disabled = !next;
}


function setMoneyMode(mode) {
    moneyModalMode = mode;
    const money = readMoney();
    for (const coin of COINS) {
        document.getElementById(`modal-${coin}-current`).textContent = money[coin] || 0;
        input(coin).value = mode === 'set' ? money[coin] || 0 : '';
    }
    document.getElementById('money-modal-title').textContent = t(`money.modal.${mode}`);
    document.getElementById('money-fix').checked = mode === 'set';
    document.getElementById('money-save').textContent = t(`money.modal.save.${mode}`);
    updateMoneyPreview();
}


let openedAs = 'add'; // the mode to go back to when "correct" is unticked


function toggleMoneyFix(on) {
    setMoneyMode(on ? 'set' : openedAs);
}


function openMoneyModal(mode = 'add') {
    openedAs = mode === 'set' ? 'add' : mode;
    setMoneyMode(mode);
    document.getElementById('money-modal').classList.add('active');
}


// A click on a coin in the wallet: correct the counts, starting with that coin.
function editMoney(coin) {
    openMoneyModal('set');
    input(coin).focus();
    input(coin).select();
}


function closeMoneyModal() {
    document.getElementById('money-modal').classList.remove('active');
}


function adjustMoneyModal(coin, delta) {
    input(coin).value = Math.max(0, (parseInt(input(coin).value, 10) || 0) + delta);
    updateMoneyPreview();
}


function saveMoneyModal() {
    const next = applyMoney(readMoney(), typedAmounts(), moneyModalMode);
    if (!next) return;
    storage.setItem(moneyKey(), JSON.stringify(next));
    renderMoney();
    closeMoneyModal();
}

export { adjustMoneyModal, closeMoneyModal, editMoney, openMoneyModal, renderMoney, saveMoneyModal, toggleMoneyFix, updateMoneyPreview };
