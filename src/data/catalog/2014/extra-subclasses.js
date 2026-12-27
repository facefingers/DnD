// Subclasses beyond the SRD one of each class: names and one-line summaries written for this app.
// `book`: phb (always offered), xge (Xanathar) and tce (Tasha) only when the Character allows them.
const EXTRA_SUBCLASSES = {
    barbarian: [
        ['totem-warrior', 'phb', ['Путь тотемного воина', 'Дух зверя даёт в ярости стойкость, скорость или помощь союзникам.'], ['Totem Warrior', 'An animal spirit grants toughness, speed or help for allies while raging.']],
        ['ancestral-guardian', 'xge', ['Путь предка-хранителя', 'Духи предков прикрывают союзников от вашей цели.'], ['Ancestral Guardian', 'Ancestral spirits shield allies from your target.']],
        ['storm-herald', 'xge', ['Путь буревестника', 'Аура пустыни, моря или тундры в ярости.'], ['Storm Herald', 'A desert, sea or tundra aura while raging.']],
        ['zealot', 'xge', ['Путь фанатика', 'Божественный урон в ярости и лёгкое воскрешение.'], ['Zealot', 'Divine damage while raging and easy resurrection.']],
        ['beast', 'tce', ['Путь зверя', 'Когти, хвост или клыки в ярости.'], ['Path of the Beast', 'Claws, tail or bite while raging.']],
        ['wild-magic-barbarian', 'tce', ['Путь дикой магии', 'Случайные эффекты в ярости.'], ['Path of Wild Magic', 'Random effects while raging.']],
    ],
    bard: [
        ['valor', 'phb', ['Коллегия доблести', 'Боевой бард: доспехи, щит и вдохновение, усиливающее удар или защиту.'], ['College of Valor', 'A battle bard: armour, shield and inspiration that boosts a blow or a defence.']],
        ['glamour', 'xge', ['Коллегия очарования', 'Магия фей: временные хиты и приказы.'], ['College of Glamour', 'Fey magic: temporary hit points and commands.']],
        ['swords', 'xge', ['Коллегия мечей', 'Трюки с клинком за вдохновение.'], ['College of Swords', 'Blade flourishes fuelled by inspiration.']],
        ['whispers', 'xge', ['Коллегия шёпотов', 'Яд в словах: тайны, страх и чужие личины.'], ['College of Whispers', 'Poisoned words: secrets, fear and stolen faces.']],
        ['creation', 'tce', ['Коллегия созидания', 'Создание предметов песней.'], ['College of Creation', 'Creating objects with song.']],
        ['eloquence', 'tce', ['Коллегия красноречия', 'Надёжные убеждение и обман.'], ['College of Eloquence', 'Dependable persuasion and deception.']],
    ],
    cleric: [
        ['knowledge', 'phb', ['Домен Знания', 'Учёный жрец: языки, навыки знаний и чтение мыслей.'], ['Knowledge Domain', 'A scholar priest: languages, lore skills and reading thoughts.']],
        ['light', 'phb', ['Домен Света', 'Огонь и сияние: сильный урон и помеха атакующим.'], ['Light Domain', 'Fire and radiance: strong damage and hindering attackers.']],
        ['nature', 'phb', ['Домен Природы', 'Жрец леса: друидский заговор, тяжёлые доспехи и власть над зверями и растениями.'], ['Nature Domain', 'A priest of the wild: a druid cantrip, heavy armour and sway over beasts and plants.']],
        ['tempest', 'phb', ['Домен Бури', 'Гром и молния, ответный удар по обидчику.'], ['Tempest Domain', 'Thunder and lightning, and a strike back at attackers.']],
        ['trickery', 'phb', ['Домен Обмана', 'Скрытность для отряда и иллюзорный двойник.'], ['Trickery Domain', 'Stealth for the party and an illusory double.']],
        ['war', 'phb', ['Домен Войны', 'Жрец на передовой: лишняя атака и точные удары.'], ['War Domain', 'A front-line priest: an extra attack and surer strikes.']],
        ['forge', 'xge', ['Домен Кузни', 'Благословение доспехов и оружия.'], ['Forge Domain', 'Blessing armour and weapons.']],
        ['grave', 'xge', ['Домен Упокоения', 'Страж границы жизни и смерти.'], ['Grave Domain', 'A guard of the line between life and death.']],
        ['order', 'tce', ['Домен Порядка', 'Приказы и атаки союзников по вашему слову.'], ['Order Domain', 'Commands, and allies striking at your word.']],
        ['peace', 'tce', ['Домен Мира', 'Узы, усиливающие отряд.'], ['Peace Domain', 'Bonds that strengthen the party.']],
        ['twilight', 'tce', ['Домен Сумерек', 'Защита в ночи и аура временных хитов.'], ['Twilight Domain', 'Protection in the dark and an aura of temporary hit points.']],
    ],
    druid: [
        ['moon', 'phb', ['Круг Луны', 'Боевой дикий облик: более сильные звери и превращение бонусным действием.'], ['Circle of the Moon', 'A combat Wild Shape: stronger beasts and shifting as a bonus action.']],
        ['dreams', 'xge', ['Круг снов', 'Лечение и безопасный отдых от фей.'], ['Circle of Dreams', 'Fey healing and safe rest.']],
        ['shepherd', 'xge', ['Круг пастыря', 'Тотемные духи и усиление призванных зверей.'], ['Circle of the Shepherd', 'Spirit totems and stronger summoned beasts.']],
        ['spores', 'tce', ['Круг спор', 'Споры, гниение и грибная нежить.'], ['Circle of Spores', 'Spores, decay and fungal undead.']],
        ['stars', 'tce', ['Круг звёзд', 'Звёздные обличья для атаки или лечения.'], ['Circle of Stars', 'Starry forms for attack or healing.']],
        ['wildfire', 'tce', ['Круг дикого огня', 'Дух огня, урон и лечение.'], ['Circle of Wildfire', 'A fire spirit, damage and healing.']],
    ],
    fighter: [
        ['battle-master', 'phb', ['Мастер боевых искусств', 'Манёвры за кости превосходства: сбить с ног, обезоружить, командовать.'], ['Battle Master', 'Manoeuvres fuelled by superiority dice: trip, disarm, direct allies.']],
        ['eldritch-knight', 'phb', ['Мистический рыцарь', 'Воин с заклинаниями волшебника, в основном защиты и разрушения.'], ['Eldritch Knight', 'A fighter with wizard spells, mostly warding and evocation.']],
        ['arcane-archer', 'xge', ['Мистический лучник', 'Магические выстрелы из лука.'], ['Arcane Archer', 'Magic shots from a bow.']],
        ['cavalier', 'xge', ['Кавалерист', 'Наездник и защитник, удерживающий врагов.'], ['Cavalier', 'A rider and protector who pins foes.']],
        ['samurai', 'xge', ['Самурай', 'Преимущество силой духа и стойкость.'], ['Samurai', 'Advantage through resolve, and endurance.']],
        ['psi-warrior', 'tce', ['Пси-воин', 'Псионическая сила в защите и ударе.'], ['Psi Warrior', 'Psionic power in defence and attack.']],
        ['rune-knight', 'tce', ['Рыцарь рун', 'Руны великанов и увеличение в размерах.'], ['Rune Knight', 'Giant runes and growing in size.']],
    ],
    monk: [
        ['shadow', 'phb', ['Путь тени', 'Ниндзя: тьма, тишина и прыжки между тенями.'], ['Way of Shadow', 'A ninja: darkness, silence and stepping between shadows.']],
        ['four-elements', 'phb', ['Путь четырёх стихий', 'Приёмы стихий за очки ци.'], ['Way of the Four Elements', 'Elemental disciplines paid for with ki.']],
        ['drunken-master', 'xge', ['Путь пьяного мастера', 'Вертлявый бой: удар и отход.'], ['Drunken Master', 'Swaying combat: strike and slip away.']],
        ['kensei', 'xge', ['Путь кэнсэя', 'Монах с избранным оружием.'], ['Kensei', 'A monk devoted to chosen weapons.']],
        ['sun-soul', 'xge', ['Путь солнечной души', 'Дальние атаки светом.'], ['Sun Soul', 'Ranged attacks of light.']],
        ['mercy', 'tce', ['Путь милосердия', 'Лечение и боль касанием.'], ['Way of Mercy', 'Healing and harm by touch.']],
        ['astral-self', 'tce', ['Путь астрального тела', 'Призрачные руки из ци.'], ['Way of the Astral Self', 'Spectral arms made of ki.']],
    ],
    paladin: [
        ['ancients', 'phb', ['Клятва древних', 'Защитник света и жизни: стойкость против магии.'], ['Oath of the Ancients', 'A keeper of light and life: resilience against magic.']],
        ['vengeance', 'phb', ['Клятва мести', 'Преследователь одного врага с преимуществом по нему.'], ['Oath of Vengeance', 'A hunter of one foe with advantage against them.']],
        ['conquest', 'xge', ['Клятва покорения', 'Страх, сковывающий врагов.'], ['Oath of Conquest', 'Fear that locks foes down.']],
        ['redemption', 'xge', ['Клятва искупления', 'Мир прежде меча, защита других.'], ['Oath of Redemption', 'Peace before the sword, shielding others.']],
        ['glory', 'tce', ['Клятва славы', 'Подвиги и рывок для отряда.'], ['Oath of Glory', 'Heroics and a burst of speed for the party.']],
        ['watchers', 'tce', ['Клятва смотрителей', 'Стража против иномирных существ.'], ['Oath of the Watchers', 'A guard against beings from other planes.']],
    ],
    ranger: [
        ['beast-master', 'phb', ['Повелитель зверей', 'Звериный спутник, который сражается по вашим командам.'], ['Beast Master', 'An animal companion that fights on your command.']],
        ['gloom-stalker', 'xge', ['Сумрачный охотник', 'Засада во тьме и быстрый первый ход.'], ['Gloom Stalker', 'Ambush in darkness and a fast first turn.']],
        ['horizon-walker', 'xge', ['Странник горизонта', 'Урон силовым полем и шаг сквозь пространство.'], ['Horizon Walker', 'Force damage and stepping through space.']],
        ['monster-slayer', 'xge', ['Убийца чудовищ', 'Выбранная добыча и защита от её силы.'], ['Monster Slayer', 'A marked quarry and defence against its power.']],
        ['fey-wanderer', 'tce', ['Странник фей', 'Обаяние и психический урон.'], ['Fey Wanderer', 'Charm and psychic damage.']],
        ['swarmkeeper', 'tce', ['Хранитель роя', 'Рой духов, помогающий в бою.'], ['Swarmkeeper', 'A swarm of spirits that helps in combat.']],
    ],
    rogue: [
        ['assassin', 'phb', ['Убийца', 'Смертельный первый удар по тем, кто не успел действовать, и чужие личины.'], ['Assassin', 'A deadly first strike on those who have not acted, and false identities.']],
        ['arcane-trickster', 'phb', ['Мистический ловкач', 'Плут с заклинаниями очарования и иллюзии и невидимой рукой.'], ['Arcane Trickster', 'A rogue with enchantment and illusion spells and an invisible mage hand.']],
        ['inquisitive', 'xge', ['Сыщик', 'Читает людей и находит слабое место.'], ['Inquisitive', 'Reads people and finds the weak point.']],
        ['mastermind', 'xge', ['Комбинатор', 'Помощь на расстоянии и интриги.'], ['Mastermind', 'Help from afar and intrigue.']],
        ['scout', 'xge', ['Скаут', 'Мобильный разведчик.'], ['Scout', 'A mobile scout.']],
        ['swashbuckler', 'xge', ['Дуэлянт', 'Скрытая атака в поединке и лёгкий уход.'], ['Swashbuckler', 'Sneak Attack in a duel and an easy exit.']],
        ['phantom', 'tce', ['Фантом', 'Связь с мёртвыми и урон второй цели.'], ['Phantom', 'A tie to the dead and damage to a second target.']],
        ['soulknife', 'tce', ['Клинок души', 'Клинки из мысли и телепатия.'], ['Soulknife', 'Blades of thought and telepathy.']],
    ],
    sorcerer: [
        ['wild-magic', 'phb', ['Дикая магия', 'Непредсказуемые всплески магии и игра с удачей.'], ['Wild Magic', 'Unpredictable surges of magic and tugging at luck.']],
        ['divine-soul', 'xge', ['Божественная душа', 'Доступ к заклинаниям жреца.'], ['Divine Soul', 'Access to cleric spells.']],
        ['shadow-magic', 'xge', ['Теневая магия', 'Тьма, гончая тени и цепкость к жизни.'], ['Shadow Magic', 'Darkness, a shadow hound and a grip on life.']],
        ['storm', 'xge', ['Штормовое колдовство', 'Ветер и молния, короткий полёт.'], ['Storm Sorcery', 'Wind and lightning, short flight.']],
        ['aberrant-mind', 'tce', ['Аберрантный разум', 'Телепатия и чуждые заклинания.'], ['Aberrant Mind', 'Telepathy and alien spells.']],
        ['clockwork', 'tce', ['Заводная душа', 'Порядок, гасящий преимущество и помеху.'], ['Clockwork Soul', 'Order that cancels advantage and disadvantage.']],
    ],
    warlock: [
        ['archfey', 'phb', ['Архифея', 'Покровитель из Страны фей: очарование, страх и исчезновение.'], ['The Archfey', 'A fey patron: charm, fear and vanishing.']],
        ['great-old-one', 'phb', ['Великий Древний', 'Чуждый разум: телепатия и вторжение в мысли.'], ['The Great Old One', 'An alien mind: telepathy and intruding on thoughts.']],
        ['celestial', 'xge', ['Небожитель', 'Покровитель света: лечение и огонь.'], ['The Celestial', 'A patron of light: healing and fire.']],
        ['hexblade', 'xge', ['Ведьмовской клинок', 'Боевой колдун с проклятым оружием.'], ['The Hexblade', 'A martial warlock with a cursed weapon.']],
        ['fathomless', 'tce', ['Бездонный', 'Покровитель глубин: щупальце и вода.'], ['The Fathomless', 'A patron of the deep: a tentacle and water.']],
        ['genie', 'tce', ['Джинн', 'Сосуд-убежище и сила стихии.'], ['The Genie', 'A vessel to shelter in and elemental power.']],
    ],
    wizard: [
        ['abjuration', 'phb', ['Школа Ограждения', 'Магический щит, принимающий урон.'], ['School of Abjuration', 'A magical ward that soaks damage.']],
        ['conjuration', 'phb', ['Школа Вызова', 'Создание предметов и короткий телепорт.'], ['School of Conjuration', 'Making objects and short teleports.']],
        ['divination', 'phb', ['Школа Прорицания', 'Заранее брошенные кости, которыми заменяют чужие броски.'], ['School of Divination', 'Pre-rolled dice that replace other rolls.']],
        ['enchantment', 'phb', ['Школа Очарования', 'Гипноз и перенаправление атак.'], ['School of Enchantment', 'Hypnosis and turning attacks aside.']],
        ['illusion', 'phb', ['Школа Иллюзии', 'Более гибкие и убедительные иллюзии.'], ['School of Illusion', 'More flexible and convincing illusions.']],
        ['necromancy', 'phb', ['Школа Некромантии', 'Сильная нежить и лечение от убийства заклинанием.'], ['School of Necromancy', 'Stronger undead and healing from spell kills.']],
        ['transmutation', 'phb', ['Школа Преобразования', 'Изменение веществ и камень с полезным свойством.'], ['School of Transmutation', 'Changing matter and a stone with a useful property.']],
        ['war-magic', 'xge', ['Военная магия', 'Защита и быстрота в бою.'], ['War Magic', 'Defence and speed in combat.']],
        ['bladesinging', 'tce', ['Песнь клинка', 'Волшебник-фехтовальщик.'], ['Bladesinging', 'A sword-fighting wizard.']],
        ['scribes', 'tce', ['Орден писцов', 'Живая книга заклинаний.'], ['Order of Scribes', 'A living spellbook.']],
    ],
};

// The class features of a catalog with the extra subclasses of the allowed books added (the catalog is left as it is).
function withExtraSubclasses(data, locale, books = []) {
    const allowed = new Set(['phb', ...books]);
    return Object.fromEntries(Object.entries(data).map(([classId, info]) => {
        const added = (EXTRA_SUBCLASSES[classId] || [])
            .filter(([index, book]) => allowed.has(book) && !info.subclasses.some(sub => sub.index === index))
            .map(([index, , ru, en]) => {
                const [name, description] = locale === 'ru' ? ru : en;
                return { index, name, summary: null, description: [description] };
            });
        return [classId, { ...info, subclasses: [...info.subclasses, ...added] }];
    }));
}

export { EXTRA_SUBCLASSES, withExtraSubclasses };
