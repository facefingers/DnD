import { describe, expect, it } from 'vitest';
import { applyMoney } from './wallet.js';

const wallet = { platinum: 0, gold: 2, silver: 0, copper: 5 };

describe('applyMoney', () => {
    it('adds and exchanges small coins for big ones', () => {
        expect(applyMoney(wallet, { gold: 8, copper: 7 }, 'add')).toEqual({ platinum: 1, gold: 0, silver: 1, copper: 2 });
    });

    it('spends by breaking a bigger coin', () => {
        expect(applyMoney(wallet, { silver: 3 }, 'subtract')).toEqual({ platinum: 0, gold: 1, silver: 7, copper: 5 });
    });

    it('refuses to spend more than there is', () => {
        expect(applyMoney(wallet, { gold: 3 }, 'subtract')).toBeNull();
    });

    it('sets the counts exactly as typed', () => {
        expect(applyMoney(wallet, { copper: 25 }, 'set')).toEqual({ platinum: 0, gold: 0, silver: 0, copper: 25 });
    });
});
