import { activeCharacterId, character } from '../characters/characters.js';
import { storage } from '../storage/storage.js';

// === ДЕНЬГИ ===
function renderMoney() {
    const moneyKey = `${activeCharacterId}-money`;
    const money = JSON.parse(storage.getItem(moneyKey)) || character.money || { platinum: 0, gold: 0, silver: 0, copper: 0 };

    document.getElementById('money-platinum').textContent = money.platinum || 0;
    document.getElementById('money-gold').textContent = money.gold || 0;
    document.getElementById('money-silver').textContent = money.silver || 0;
    document.getElementById('money-copper').textContent = money.copper || 0;
}


function editMoney(type) {
    const moneyKey = `${activeCharacterId}-money`;
    const money = JSON.parse(storage.getItem(moneyKey)) || character.money || { platinum: 0, gold: 0, silver: 0, copper: 0 };

    const labels = {
        platinum: 'платины (пм)',
        gold: 'золота (зм)',
        silver: 'серебра (см)',
        copper: 'меди (мм)'
    };

    const currentValue = money[type] || 0;
    const newValue = prompt(`Введите количество ${labels[type]}:`, currentValue);

    if (newValue === null) return; // Отмена

    const parsedValue = parseInt(newValue);
    if (isNaN(parsedValue) || parsedValue < 0) {
        alert('Введите корректное число (0 или больше)');
        return;
    }

    money[type] = parsedValue;
    storage.setItem(moneyKey, JSON.stringify(money));
    renderMoney();
}


let moneyModalMode = 'add'; // 'add' или 'subtract'


function openMoneyModal(mode = 'add') {
    moneyModalMode = mode;

    const moneyKey = `${activeCharacterId}-money`;
    const money = JSON.parse(storage.getItem(moneyKey)) || character.money || { platinum: 0, gold: 0, silver: 0, copper: 0 };

    // Меняем заголовок в зависимости от режима
    document.getElementById('money-modal-title').textContent = mode === 'add' ? 'Добавить' : 'Потратить';

    // Меняем текст кнопок в зависимости от режима
    const buttonText = mode === 'add' ? '+' : '−';
    document.getElementById('btn-platinum').textContent = buttonText;
    document.getElementById('btn-gold').textContent = buttonText;
    document.getElementById('btn-silver').textContent = buttonText;
    document.getElementById('btn-copper').textContent = buttonText;

    // Отображаем текущие значения
    document.getElementById('modal-platinum-current').textContent = money.platinum || 0;
    document.getElementById('modal-gold-current').textContent = money.gold || 0;
    document.getElementById('modal-silver-current').textContent = money.silver || 0;
    document.getElementById('modal-copper-current').textContent = money.copper || 0;

    // Очищаем поля ввода
    document.getElementById('modal-platinum-input').value = '';
    document.getElementById('modal-gold-input').value = '';
    document.getElementById('modal-silver-input').value = '';
    document.getElementById('modal-copper-input').value = '';

    document.getElementById('money-modal').classList.add('active');
}


function closeMoneyModal() {
    document.getElementById('money-modal').classList.remove('active');
}


function adjustMoneyModal(type, delta) {
    const input = document.getElementById(`modal-${type}-input`);
    const currentValue = parseInt(input.value) || 0;
    input.value = Math.max(0, currentValue + delta);
}


function saveMoneyModal() {
    const moneyKey = `${activeCharacterId}-money`;
    const money = JSON.parse(storage.getItem(moneyKey)) || character.money || { platinum: 0, gold: 0, silver: 0, copper: 0 };

    // Получаем значения из полей ввода
    const platinumChange = parseInt(document.getElementById('modal-platinum-input').value) || 0;
    const goldChange = parseInt(document.getElementById('modal-gold-input').value) || 0;
    const silverChange = parseInt(document.getElementById('modal-silver-input').value) || 0;
    const copperChange = parseInt(document.getElementById('modal-copper-input').value) || 0;

    if (moneyModalMode === 'add') {
        // Режим добавления
        let copper = Math.max(0, (money.copper || 0) + copperChange);
        let silver = Math.max(0, (money.silver || 0) + silverChange);
        let gold = Math.max(0, (money.gold || 0) + goldChange);
        let platinum = Math.max(0, (money.platinum || 0) + platinumChange);

        // Конвертация: 10 медных = 1 серебро
        if (copper >= 10) {
            const copperToSilver = Math.floor(copper / 10);
            silver += copperToSilver;
            copper = copper % 10;
        }

        // Конвертация: 10 серебра = 1 золото
        if (silver >= 10) {
            const silverToGold = Math.floor(silver / 10);
            gold += silverToGold;
            silver = silver % 10;
        }

        // Конвертация: 10 золота = 1 платина
        if (gold >= 10) {
            const goldToPlatinum = Math.floor(gold / 10);
            platinum += goldToPlatinum;
            gold = gold % 10;
        }

        money.platinum = platinum;
        money.gold = gold;
        money.silver = silver;
        money.copper = copper;
    } else {
        // Режим вычитания с автоматической конвертацией
        // Переводим всё в медь (1 платина = 1000 медных, 1 золото = 100 медных, 1 серебро = 10 медных)
        let totalCopper = (money.platinum || 0) * 1000 + (money.gold || 0) * 100 + (money.silver || 0) * 10 + (money.copper || 0);
        const spendCopper = platinumChange * 1000 + goldChange * 100 + silverChange * 10 + copperChange;

        // Проверяем, достаточно ли денег
        if (totalCopper < spendCopper) {
            alert('Недостаточно денег!');
            return;
        }

        // Вычитаем
        totalCopper -= spendCopper;

        // Конвертируем обратно
        money.platinum = Math.floor(totalCopper / 1000);
        totalCopper = totalCopper % 1000;
        money.gold = Math.floor(totalCopper / 100);
        totalCopper = totalCopper % 100;
        money.silver = Math.floor(totalCopper / 10);
        money.copper = totalCopper % 10;
    }

    storage.setItem(moneyKey, JSON.stringify(money));
    renderMoney();
    closeMoneyModal();
}

export { adjustMoneyModal, closeMoneyModal, editMoney, openMoneyModal, renderMoney, saveMoneyModal };
