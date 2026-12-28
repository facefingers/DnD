// Which of the two inventory columns each category stands in. Until the player moves one, the categories
// are split by height: a header counts two rows, an item one.
function inventoryColumns(order, counts, saved) {
    const height = type => 2 + (counts[type] || 0);
    const half = order.reduce((sum, type) => sum + height(type), 0) / 2;
    let filled = 0;
    return Object.fromEntries(order.map(type => {
        const column = saved?.[type] ?? (filled < half ? 0 : 1);
        filled += height(type);
        return [type, column];
    }));
}

export { inventoryColumns };
