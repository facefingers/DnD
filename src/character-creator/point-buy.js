// The Point Buy rules: 27 points, scores from 8 to 15.
const COSTS = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
const BUDGET = 27;
const MIN = 8;
const MAX = 15;

const clamp = score => Math.min(MAX, Math.max(MIN, Number.parseInt(score, 10) || MIN));
const remainingPoints = scores => scores.reduce((left, score) => left - COSTS[clamp(score)], BUDGET);

// The score at `index` as near to `wanted` as the range and the points left for it allow.
function affordableScore(scores, index, wanted) {
    const others = scores.filter((_, i) => i !== index);
    let score = clamp(wanted);
    while (score > MIN && remainingPoints([...others, score]) < 0) score--;
    return score;
}

export { BUDGET, MAX, MIN, affordableScore, remainingPoints };
