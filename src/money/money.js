import { activeCharacterId, character } from '../characters/characters.js';
import { storage } from '../storage/storage.js';
import { t } from '../i18n/i18n.js';
import { COINS, applyMoney, isShown } from './wallet.js';
import { renderWeight } from '../inventory/inventory.js';

// === ДЕНЬГИ ===
const moneyKey = () => `${activeCharacterId}-money`;
const readMoney = () => JSON.parse(storage.getItem(moneyKey())) || character.money || { platinum: 0, gold: 0, silver: 0, copper: 0 };
const input = coin => document.getElementById(`modal-${coin}-input`);

function renderMoney() {
    const money = readMoney();
    for (const coin of COINS) {
        const value = document.getElementById(`money-${coin}`);
        value.textContent = money[coin] || 0;
        value.closest('.money-card').hidden = !isShown(money, coin);
    }
    renderWeight();
}


let moneyModalMode = 'add'; // 'add' | 'subtract'


const typedAmounts = () => Object.fromEntries(COINS.map(coin => [coin, Math.max(0, parseInt(input(coin).value, 10) || 0)]));

// The line under the inputs: what the wallet becomes, or that there is not enough.
function updateMoneyPreview() {
    const money = readMoney();
    const next = applyMoney(money, typedAmounts(), moneyModalMode);
    const preview = document.getElementById('money-preview');
    preview.textContent = next
        ? t('money.preview', { list: COINS.filter(coin => isShown(next, coin)).map(coin => `${next[coin]} ${t(`money.label.${coin}`)}`).join(' · ') })
        : t('money.insufficient');
    preview.classList.toggle('is-short', !next);
    document.getElementById('money-save').disabled = !next;
}


function setMoneyMode(mode) {
    moneyModalMode = mode;
    const money = readMoney();
    for (const coin of COINS) {
        document.getElementById(`modal-${coin}-current`).textContent = money[coin] || 0;
        input(coin).value = '';
        // Platinum can always be received; mithril only turns up by exchange until there is some.
        if (coin === 'mithril') input(coin).closest('.money-modal-row').hidden = !isShown(money, coin);
    }
    document.getElementById('money-modal-title').textContent = t(`money.modal.${mode}`);
    document.getElementById('money-save').textContent = t(`money.modal.save.${mode}`);
    for (const button of document.querySelectorAll('[data-money-mode]')) button.setAttribute('aria-pressed', String(button.dataset.moneyMode === mode));
    updateMoneyPreview();
}


// The switch inside the window: the amounts already typed stay.
function switchMoneyMode(mode) {
    const typed = COINS.map(coin => input(coin).value);
    setMoneyMode(mode);
    COINS.forEach((coin, index) => { input(coin).value = typed[index]; });
    updateMoneyPreview();
}


function openMoneyModal(mode = 'add') {
    setMoneyMode(mode);
    document.getElementById('money-modal').classList.add('active');
}


// A tap on a coin in the wallet opens the same window, at that coin's field.
function editMoney(coin) {
    openMoneyModal('add');
    input(coin).focus();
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

export { adjustMoneyModal, closeMoneyModal, editMoney, openMoneyModal, renderMoney, saveMoneyModal, switchMoneyMode, updateMoneyPreview };
