// Hit point arithmetic for the HP dialog.

// A stored counter, or `fallback` when nothing is stored: a stored 0 stays 0.
function storedNumber(value, fallback) {
    const number = parseInt(value, 10);
    return Number.isNaN(number) ? fallback : number;
}

// Damage (delta < 0) eats temporary hit points first; healing (delta > 0) stops at the maximum.
function applyHpChange({ hp, temp, max }, delta) {
    if (delta >= 0) return { hp: Math.min(max, hp + delta), temp };
    const absorbed = Math.min(temp, -delta);
    return { hp: Math.max(0, hp + delta + absorbed), temp: temp - absorbed };
}

export { applyHpChange, storedNumber };
