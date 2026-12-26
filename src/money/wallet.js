// Coin arithmetic for the wallet: 100 copper = 1 silver, 100 silver = 1 gold,
// 100 gold = 1 platinum, 100 platinum = 1 mithril (a house rule: the books use 10 and stop at platinum).
const COINS = ['mithril', 'platinum', 'gold', 'silver', 'copper'];
const WORTH = { mithril: 100_000_000, platinum: 1_000_000, gold: 10_000, silver: 100, copper: 1 };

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
