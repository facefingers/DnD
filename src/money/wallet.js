// Coin arithmetic for the wallet: 10 copper = 1 silver, 10 silver = 1 gold, 10 gold = 1 platinum,
// 10 platinum = 1 mithril (a house rule: the books stop at platinum).
const COINS = ['mithril', 'platinum', 'gold', 'silver', 'copper'];
const WORTH = { mithril: 10000, platinum: 1000, gold: 100, silver: 10, copper: 1 };

const inCopper = money => COINS.reduce((sum, coin) => sum + (money[coin] || 0) * WORTH[coin], 0);

function fromCopper(total) {
    const out = {};
    for (const coin of COINS) {
        out[coin] = Math.floor(total / WORTH[coin]);
        total %= WORTH[coin];
    }
    return out;
}

// mode 'add' | 'subtract' changes the wallet by `amounts` and exchanges small coins for big ones.
// Returns null when there is not enough to spend.
function applyMoney(money, amounts, mode) {
    const total = inCopper(money) + (mode === 'add' ? 1 : -1) * inCopper(amounts);
    return total < 0 ? null : fromCopper(total);
}

// Gold, silver and copper are always in the wallet; a dearer coin appears once there is one.
const isShown = (money, coin) => !['mithril', 'platinum'].includes(coin) || money[coin] > 0;

export { COINS, applyMoney, isShown };
