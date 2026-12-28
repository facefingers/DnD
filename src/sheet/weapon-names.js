// Which weapon an inventory item is. Items are stored in the language they were created in, so
// English names are turned into the Russian ones the weapon tables are keyed by.

const SIMPLE_WEAPONS = new Set(['дубинка', 'кинжал', 'дубина', 'палица', 'ручной топор', 'дротик', 'метательное копье', 'копье', 'легкий молот', 'булава', 'боевой посох', 'серп', 'короткий лук', 'праща', 'легкий арбалет', 'кошачьи когти']);

const MARTIAL_WEAPONS = new Set(['боевой топор', 'цеп', 'глефа', 'секира', 'двуручный меч', 'алебарда', 'длинное копье', 'длинный меч', 'кувалда', 'моргенштерн', 'пика', 'рапира', 'скимитар', 'короткий меч', 'трезубец', 'кирка', 'боевой молот', 'кнут', 'духовая трубка', 'ручной арбалет', 'тяжелый арбалет', 'длинный лук', 'сеть', 'копье всадника', 'молот', 'боевая кирка', 'мушкет', 'пистоль']);

const ENGLISH_NAMES = {
    'club': 'дубинка',
    'dagger': 'кинжал',
    'greatclub': 'палица',
    'handaxe': 'ручной топор',
    'dart': 'дротик',
    'javelin': 'метательное копье',
    'spear': 'копье',
    'light hammer': 'легкий молот',
    'mace': 'булава',
    'quarterstaff': 'боевой посох',
    'sickle': 'серп',
    'shortbow': 'короткий лук',
    'sling': 'праща',
    'light crossbow': 'легкий арбалет',
    'crossbow, light': 'легкий арбалет',
    'battleaxe': 'боевой топор',
    'flail': 'цеп',
    'glaive': 'глефа',
    'greataxe': 'секира',
    'greatsword': 'двуручный меч',
    'halberd': 'алебарда',
    'lance': 'копье всадника',
    'longsword': 'длинный меч',
    'maul': 'молот',
    'morningstar': 'моргенштерн',
    'pike': 'пика',
    'rapier': 'рапира',
    'scimitar': 'скимитар',
    'shortsword': 'короткий меч',
    'trident': 'трезубец',
    'war pick': 'боевая кирка',
    'warhammer': 'боевой молот',
    'whip': 'кнут',
    'blowgun': 'духовая трубка',
    'hand crossbow': 'ручной арбалет',
    'crossbow, hand': 'ручной арбалет',
    'heavy crossbow': 'тяжелый арбалет',
    'crossbow, heavy': 'тяжелый арбалет',
    'longbow': 'длинный лук',
    'net': 'сеть',
    'musket': 'мушкет',
    'pistol': 'пистоль'
};

const plain = name => String(name || '').toLocaleLowerCase('ru').replace(/ё/g, 'е').trim();

// The longest known name the item's name is, or starts with ("копье всадника" over "копье").
const longestMatch = (key, names) => names
    .filter(name => key === name || key.startsWith(`${name} `))
    .sort((a, b) => b.length - a.length)[0];

function weaponNameKey(name) {
    const key = plain(name);
    const english = longestMatch(key, Object.keys(ENGLISH_NAMES));
    return english ? ENGLISH_NAMES[english] + key.slice(english.length) : key;
}

// { name, group: 'simple' | 'martial' }, or null for anything that is not a known weapon.
function findWeapon(itemName) {
    const name = longestMatch(weaponNameKey(itemName), [...SIMPLE_WEAPONS, ...MARTIAL_WEAPONS]);
    return name ? { name, group: SIMPLE_WEAPONS.has(name) ? 'simple' : 'martial' } : null;
}

// How class rules word a proficiency with one kind of weapon.
const PROFICIENCY_PLURALS = {
    'дубинка': 'дубинки', 'кинжал': 'кинжалы', 'дротик': 'дротики', 'праща': 'пращи', 'боевой посох': 'боевые посохи',
    'легкий арбалет': 'легкие арбалеты', 'ручной арбалет': 'ручные арбалеты', 'длинный меч': 'длинные мечи',
    'короткий меч': 'короткие мечи', 'рапира': 'рапиры', 'булава': 'булавы', 'копье': 'копья', 'серп': 'серпы',
    'скимитар': 'скимитары'
};

// The kind of weapon a single proficiency entry names ("Рапиры", "Рапира"), or null for anything else.
function proficiencyWeapon(entry) {
    const key = plain(entry);
    const singular = Object.keys(PROFICIENCY_PLURALS).find(name => PROFICIENCY_PLURALS[name] === key);
    return singular || findWeapon(key)?.name || null;
}

// Whether class rules listing `proficiencies` cover the item: true, false, or null when the item
// is not a known weapon and nothing in the list names it.
function weaponProficiency(itemName, proficiencies = []) {
    if (plain(itemName).includes('кошачьи когти')) return true;
    const listed = proficiencies.map(plain);
    const found = findWeapon(itemName);
    if (found) {
        return listed.includes('воинское оружие')
            || (found.group === 'simple' && listed.includes('простое оружие'))
            || listed.some(entry => proficiencyWeapon(entry) === found.name);
    }
    const name = weaponNameKey(itemName);
    return listed.some(entry => entry.includes(name) || name.includes(entry)) ? true : null;
}

export { findWeapon, proficiencyWeapon, weaponNameKey, weaponProficiency };
