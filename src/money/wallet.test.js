import { describe, expect, it } from 'vitest';
import { applyMoney, isShown } from './wallet.js';

const wallet = { platinum: 0, gold: 2, silver: 0, copper: 5 };

describe('applyMoney', () => {
    it('adds and exchanges small coins for big ones', () => {
        expect(applyMoney(wallet, { gold: 98, copper: 107 }, 'add')).toEqual({ mithril: 0, platinum: 1, gold: 0, silver: 1, copper: 12 });
    });

    it('spends by breaking a bigger coin', () => {
        expect(applyMoney(wallet, { silver: 3 }, 'subtract')).toEqual({ mithril: 0, platinum: 0, gold: 1, silver: 97, copper: 5 });
    });

    it('refuses to spend more than there is', () => {
        expect(applyMoney(wallet, { gold: 3 }, 'subtract')).toBeNull();
    });
});

describe('dearer coins', () => {
    it('turns a hundred platinum into one mithril', () => {
        expect(applyMoney({ platinum: 99 }, { gold: 102 }, 'add')).toMatchObject({ mithril: 1, platinum: 0, gold: 2 });
    });

    it('shows platinum and mithril only when there are some', () => {
        expect(['mithril', 'platinum', 'gold', 'silver', 'copper'].filter(coin => isShown({ platinum: 1 }, coin))).toEqual(['platinum', 'gold', 'silver', 'copper']);
    });
});
