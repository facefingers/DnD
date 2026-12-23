// Narrows the stat picker's list. Pure. Every typed word must appear somewhere in an entry's `search` text,
// which holds the Russian and English names; "ё" and "е" count as the same letter.
const normalize = value => String(value || '').toLowerCase().replace(/ё/g, 'е');

function filterStats(entries, query) {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    return entries.filter(entry => {
        const text = normalize(entry.search);
        return words.every(word => text.includes(word));
    });
}

export { filterStats };
