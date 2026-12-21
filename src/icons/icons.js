// Picks an icon from src/assets/icons for stored game data (weapon and armor names, damage wording).
// The matching is on the stored Russian or English wording; nothing here is shown as text.
// Every icon id must have a .ui-icon-<id> line in src/styles/style-redesign.css.

const normalize = value => String(value || '').toLowerCase().replace(/ё/g, 'е');

// First match wins, so the specific names come before the general ones.
const WEAPON_KINDS = [
    ['crossbow', /арбалет|crossbow/],
    ['blowgun', /духовая|blowgun/],
    ['sling', /праща|sling/],
    ['bow', /лук|bow/],
    ['dart', /дротик|dart/],
    ['greatsword', /двуручный меч|greatsword/],
    ['rapier', /рапир|rapier/],
    ['scimitar', /скимитар|scimitar/],
    ['dagger', /кинжал|dagger/],
    ['sword', /меч|sword/],
    ['greataxe', /секира|greataxe/],
    ['axe', /топор|axe/],
    ['flail', /цеп|flail/],
    ['mace', /булава|моргенштерн|mace|morningstar/],
    ['hammer', /молот|кувалда|hammer|maul/],
    ['club', /дубинка|дубина|club/],
    ['pick', /кирка|war pick/],
    ['polearm', /глефа|алебарда|пика|glaive|halberd|pike/],
    ['trident', /трезубец|trident/],
    ['spear', /копье|javelin|spear|lance/],
    ['staff', /посох|quarterstaff|staff/],
    ['sickle', /серп|sickle/],
    ['whip', /кнут|whip/],
    ['unarmed', /кошачьи когти|безоруж|unarmed|claw/]
];

const ARMOR_KINDS = [
    ['shield', /щит|shield/],
    ['armor-heavy', /колечн|кольчуга|пластинч|латы|ring mail|chain mail|splint|plate/],
    ['armor-medium', /шкурн|кольчужная рубаха|чешуйч|кираса|полулаты|hide|chain shirt|scale|breastplate|half plate/],
    ['armor-light', /стеган|кожан|проклепан|padded|leather|studded/]
];

const DAMAGE_TYPES = [
    ['acid', /кисл|acid/], ['bludgeoning', /дробящ|bludgeon/], ['cold', /холод|cold/], ['fire', /огн|fire/],
    ['force', /силов|force/], ['lightning', /молни|lightning/], ['necrotic', /некрот|necrotic/],
    ['piercing', /колющ|pierc/], ['poison', /яд|poison/], ['psychic', /психич|psychic/],
    ['radiant', /излуч|radiant/], ['slashing', /рубящ|slash/], ['thunder', /звук|гром|thunder/]
];

const SCHOOLS = ['abjuration', 'conjuration', 'divination', 'enchantment', 'evocation', 'illusion', 'necromancy', 'transmutation'];
const CLASSES = ['barbarian', 'bard', 'cleric', 'druid', 'fighter', 'monk', 'paladin', 'ranger', 'rogue', 'sorcerer', 'warlock', 'wizard'];

const CATEGORY_ICONS = { weapon: 'weapon-martial', armor: 'shield', tool: 'cat-tool', misc: 'cat-gear' };

function firstMatch(table, text) {
    const value = normalize(text);
    const found = table.find(([, pattern]) => pattern.test(value));
    return found ? found[0] : null;
}

const weaponKind = name => {
    const kind = firstMatch(WEAPON_KINDS, name);
    return kind ? `weapon-${kind}` : null;
};
const armorKind = name => firstMatch(ARMOR_KINDS, name);
const damageType = text => {
    const kind = firstMatch(DAMAGE_TYPES, text);
    return kind ? `damage-${kind}` : null;
};
const schoolIcon = school => (SCHOOLS.includes(school) ? `school-${school}` : null);
const classIcon = cls => (CLASSES.includes(cls) ? `class-${cls}` : null);
const categoryIcon = type => CATEGORY_ICONS[type] || null;

// The mask-only icon that sits in a line of text. Returns '' for an unknown icon, so callers can inline it.
function iconHtml(id) {
    return id ? `<span class="ui-glyph ui-inline ui-icon-${id}" aria-hidden="true"></span>` : '';
}

export { armorKind, categoryIcon, classIcon, damageType, iconHtml, schoolIcon, weaponKind };
