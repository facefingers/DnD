// The weapons and tools a player can tick, named in both locales. Russian names are what gets matched.
const KITS = ['disguise-kit', 'forgery-kit', 'herbalism-kit', 'poisoners-kit'];
const isWeapon = entry => entry.category === 'weapon' || (entry.categories || []).includes('weapon');
const isTool = entry => KITS.includes(entry.index) || entry.category === 'tool' || (entry.categories || []).includes('tools');

async function loadChoices() {
    const [ru, en] = await Promise.all([import('../data/catalog/2014/ru/equipment.js'), import('../data/catalog/2014/en/equipment.js')]);
    const english = new Map(en.EQUIPMENT.map(entry => [entry.index, entry.name]));
    const pick = test => ru.EQUIPMENT.filter(test)
        .map(entry => ({ ru: entry.name, en: english.get(entry.index) || entry.name }))
        .sort((a, b) => a.ru.localeCompare(b.ru, 'ru'));
    return { weapons: pick(isWeapon), tools: pick(isTool) };
}

export { loadChoices };
