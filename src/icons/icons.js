// Picks an icon from src/assets/icons for stored game data (damage wording, inventory categories).
// The matching is on the stored Russian or English wording; nothing here is shown as text.
// Every icon id must have a .ui-icon-<id> line in src/styles/style-redesign.css.

const normalize = value => String(value || '').toLowerCase().replace(/ё/g, 'е');

// First match wins.
const DAMAGE_TYPES = [
    ['acid', /кисл|acid/], ['bludgeoning', /дробящ|bludgeon/], ['cold', /холод|cold/], ['fire', /огн|fire/],
    ['force', /силов|force/], ['lightning', /молни|lightning/], ['necrotic', /некрот|necrotic/],
    ['piercing', /колющ|pierc/], ['poison', /яд|poison/], ['psychic', /психич|psychic/],
    ['radiant', /излуч|radiant/], ['slashing', /рубящ|slash/], ['thunder', /звук|гром|thunder/]
];

const CATEGORY_ICONS = { weapon: 'weapon-martial', armor: 'shield', tool: 'cat-tool', misc: 'cat-gear' };

function firstMatch(table, text) {
    const value = normalize(text);
    const found = table.find(([, pattern]) => pattern.test(value));
    return found ? found[0] : null;
}

const damageType = text => {
    const kind = firstMatch(DAMAGE_TYPES, text);
    return kind ? `damage-${kind}` : null;
};
// Spell text names many things ("a fire you light"), so only the words right around "damage" count.
const spellDamageType = text => {
    const near = normalize(text).match(/[^.;]{0,30}(damage|урон)[^.;]{0,30}/g);
    return near ? damageType(near.join(' | ')) : null;
};
const categoryIcon = type => CATEGORY_ICONS[type] || null;

// The mask-only icon that sits in a line of text. Returns '' for an unknown icon, so callers can inline it.
function iconHtml(id) {
    return id ? `<span class="ui-glyph ui-inline ui-icon-${id}" aria-hidden="true"></span>` : '';
}

export { categoryIcon, damageType, iconHtml, spellDamageType };
