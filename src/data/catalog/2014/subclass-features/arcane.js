// Subclass features by level, in short summaries written for this app (not the books' text).
// An entry: [class level, Russian name, Russian summary, English name, English summary].
export const ARCANE = {
    'lore': [
        [3, 'Бонусные владения', 'Три навыка.', 'Bonus Proficiencies', 'Three skills.'],
        [3, 'Острое словцо', 'Реакцией вычитаете кость вдохновения из броска врага.', 'Cutting Words', 'As a reaction, subtract an inspiration die from a foe’s roll.'],
        [6, 'Дополнительные тайны магии', 'Два заклинания любых классов.', 'Additional Magical Secrets', 'Two spells from any class.'],
        [14, 'Непревзойдённый навык', 'Добавляете кость вдохновения к своей проверке.', 'Peerless Skill', 'Add an inspiration die to your own check.']
    ],
    'valor': [
        [3, 'Бонусные владения', 'Средние доспехи, щиты, воинское оружие.', 'Bonus Proficiencies', 'Medium armour, shields, martial weapons.'],
        [3, 'Боевое вдохновение', 'Кость вдохновения можно добавить к урону или КБ.', 'Combat Inspiration', 'Allies may add the die to damage or AC.'],
        [6, 'Дополнительная атака', 'Две атаки действием Атака.', 'Extra Attack', 'Attack twice with the Attack action.'],
        [14, 'Боевая магия', 'После заклинания барда бонусным действием атакуете оружием.', 'Battle Magic', 'After a bard spell, make a weapon attack as a bonus action.']
    ],
    'glamour': [
        [3, 'Мантия вдохновения', 'За вдохновение союзники получают временные хиты и перемещаются без атак по возможности.', 'Mantle of Inspiration', 'Spend inspiration: allies gain temporary hit points and move safely.'],
        [3, 'Чарующее выступление', 'После минуты выступления очаровываете слушателей.', 'Enthralling Performance', 'Charm listeners after a minute of performing.'],
        [6, 'Мантия величия', '«Приказ» бонусным действием на минуту.', 'Mantle of Majesty', 'Cast Command as a bonus action for a minute.'],
        [14, 'Несокрушимое величие', 'Атакующему вас нужен спасбросок ХР.', 'Unbreakable Majesty', 'Attackers must pass a Charisma save.']
    ],
    'swords': [
        [3, 'Бонусные владения', 'Средние доспехи и скимитар.', 'Bonus Proficiencies', 'Medium armour and the scimitar.'],
        [3, 'Боевой стиль', 'Дуэлянт или Сражение двумя оружиями.', 'Fighting Style', 'Dueling or Two-Weapon Fighting.'],
        [3, 'Трюки с клинком', 'Вдохновение даёт урон и эффект при атаке, +10 фт скорости.', 'Blade Flourish', 'Spend inspiration for damage and an effect; +10 ft speed.'],
        [6, 'Дополнительная атака', 'Две атаки действием Атака.', 'Extra Attack', 'Attack twice with the Attack action.'],
        [14, 'Мастерский трюк', 'Можно использовать к6 вместо траты вдохновения.', 'Master’s Flourish', 'Use a d6 instead of spending inspiration.']
    ],
    'whispers': [
        [3, 'Психические клинки', 'За вдохновение дополнительный психический урон.', 'Psychic Blades', 'Spend inspiration for extra psychic damage.'],
        [3, 'Слова ужаса', 'После минуты разговора пугаете собеседника.', 'Words of Terror', 'Frighten someone after a minute of talk.'],
        [6, 'Мантия шёпотов', 'Забираете тень умершего и принимаете его облик.', 'Mantle of Whispers', 'Take a dead creature’s shadow and wear its likeness.'],
        [14, 'Тайные знания', 'Выведываете тайну и подчиняете ею.', 'Shadow Lore', 'Learn a secret and hold it over a creature.']
    ],
    'creation': [
        [3, 'Частица возможности', 'Кость вдохновения получает дополнительный эффект.', 'Mote of Potential', 'Your inspiration die gains an extra effect.'],
        [3, 'Песнь созидания', 'Действием создаёте немагический предмет.', 'Performance of Creation', 'Create a nonmagical item as an action.'],
        [6, 'Оживляющее выступление', 'Оживляете большой предмет, он сражается за вас.', 'Animating Performance', 'Animate a large object to fight for you.'],
        [14, 'Крещендо созидания', 'Создаёте несколько предметов сразу и крупнее.', 'Creative Crescendo', 'Create several and larger items at once.']
    ],
    'eloquence': [
        [3, 'Серебряный язык', 'Убеждение и Обман: кость не ниже 10.', 'Silver Tongue', 'Persuasion and Deception rolls count as at least 10.'],
        [3, 'Тревожащие слова', 'Вычитаете кость вдохновения из следующего спасброска врага.', 'Unsettling Words', 'Subtract an inspiration die from a foe’s next save.'],
        [6, 'Неизменное вдохновение', 'Кость не тратится при неудаче.', 'Unfailing Inspiration', 'A failed roll doesn’t consume the die.'],
        [6, 'Вселенская речь', 'Вас понимают существа любого языка.', 'Universal Speech', 'Creatures of any language understand you.'],
        [14, 'Заразительное вдохновение', 'Успех позволяет передать новое вдохновение другому.', 'Infectious Inspiration', 'A success lets you pass inspiration to another.']
    ],
    'draconic': [
        [1, 'Предок-дракон', 'Выбираете тип дракона; драконий язык, удвоенное мастерство в общении с драконами.', 'Dragon Ancestor', 'Choose a dragon type; Draconic, doubled proficiency with dragons.'],
        [1, 'Драконья устойчивость', '+1 хит за уровень; без доспеха КБ 13 + мод. ЛВ.', 'Draconic Resilience', '+1 hit point per level; unarmoured AC 13 + DEX.'],
        [6, 'Родство стихий', 'Харизма к урону своей стихии; за очко чародейства сопротивление.', 'Elemental Affinity', 'Add Charisma to your element’s damage; 1 sorcery point for resistance.'],
        [14, 'Драконьи крылья', 'Бонусным действием крылья и полёт.', 'Dragon Wings', 'Sprout wings and fly as a bonus action.'],
        [18, 'Драконье присутствие', 'За 5 очков аура благоговения или страха.', 'Draconic Presence', 'For 5 points, an aura of awe or fear.']
    ],
    'wild-magic': [
        [1, 'Всплеск дикой магии', 'После заклинания 1+ уровня мастер может попросить к20; на 1 — всплеск.', 'Wild Magic Surge', 'After a levelled spell the GM may call a d20; a 1 causes a surge.'],
        [1, 'Приливы хаоса', 'Преимущество на один бросок.', 'Tides of Chaos', 'Advantage on one roll.'],
        [6, 'Гибкая удача', 'За 2 очка +/− 1к4 к чужому броску.', 'Bend Luck', 'Spend 2 points to add or subtract 1d4 from a roll.'],
        [14, 'Управляемый хаос', 'Два броска по таблице всплесков на выбор.', 'Controlled Chaos', 'Roll twice on the surge table and choose.'],
        [18, 'Бомбардировка заклинанием', 'Максимум на кости урона даёт ещё одну.', 'Spell Bombardment', 'A maximum damage die grants one more.']
    ],
    'divine-soul': [
        [1, 'Божественная магия', 'Доступны заклинания жреца и одно бонусное по мировоззрению.', 'Divine Magic', 'Cleric spells are open to you, plus one by affinity.'],
        [1, 'Благоволение богов', '+2к4 к проваленному спасброску или атаке; 1 раз за отдых.', 'Favored by the Gods', '+2d4 to a failed save or attack, once per rest.'],
        [6, 'Усиленное исцеление', 'За очко перебрасываете кости лечения.', 'Empowered Healing', 'Spend a point to reroll healing dice.'],
        [14, 'Крылья иного мира', 'Крылья и полёт.', 'Otherworldly Wings', 'Wings and flight.'],
        [18, 'Неземное восстановление', 'Бонусным действием восстанавливаете половину хитов.', 'Unearthly Recovery', 'Regain half your hit points as a bonus action.']
    ],
    'shadow-magic': [
        [1, 'Глаза тьмы', 'Тёмное зрение 120 фт; с 3 уровня «Тьма» за очки.', 'Eyes of the Dark', 'Darkvision 120 ft; from level 3 Darkness for points.'],
        [1, 'Сила могилы', 'Спасбросок ХР, чтобы остаться с 1 хитом.', 'Strength of the Grave', 'A Charisma save to stay at 1 hit point.'],
        [6, 'Гончая дурного предзнаменования', 'За 3 очка гончая преследует цель.', 'Hound of Ill Omen', 'For 3 points, a hound hunts a target.'],
        [14, 'Шаг тени', 'Телепорт на 120 фт между тенями.', 'Shadow Walk', 'Teleport 120 ft between shadows.'],
        [18, 'Теневая форма', 'За 6 очков сопротивление урону и проход сквозь преграды.', 'Umbral Form', 'For 6 points, resist damage and pass through objects.']
    ],
    'storm': [
        [1, 'Говорящий с ветром', 'Первичный язык.', 'Wind Speaker', 'The Primordial language.'],
        [1, 'Бурная магия', 'До или после заклинания летите 10 фт.', 'Tempestuous Magic', 'Fly 10 ft before or after a spell.'],
        [6, 'Сердце бури', 'Сопротивление молнии и грому; урон вокруг при таком заклинании.', 'Heart of the Storm', 'Resist lightning and thunder; your such spells shock those nearby.'],
        [6, 'Проводник бурь', 'Управляете дождём и ветром вокруг себя.', 'Storm Guide', 'Control rain and wind around you.'],
        [14, 'Ярость бури', 'Реакцией урон молнией и отталкивание.', 'Storm’s Fury', 'React with lightning and a push.'],
        [18, 'Душа ветров', 'Иммунитет к молнии и грому, полёт.', 'Wind Soul', 'Immunity to lightning and thunder, and flight.']
    ],
    'aberrant-mind': [
        [1, 'Псионические заклинания', 'Дополнительные заклинания разума по уровням.', 'Psionic Spells', 'Extra mind spells as you level.'],
        [1, 'Телепатическая речь', 'Говорите мысленно с выбранным существом.', 'Telepathic Speech', 'Speak mind to mind with a chosen creature.'],
        [6, 'Псионическое чародейство', 'Псионические заклинания за очки без компонентов.', 'Psionic Sorcery', 'Cast psionic spells with points and no components.'],
        [6, 'Психическая защита', 'Сопротивление психическому урону, преимущество против очарования и страха.', 'Psychic Defenses', 'Psychic resistance; advantage against charm and fear.'],
        [14, 'Откровение во плоти', 'За очки полёт, плавание, зрение невидимого или гибкое тело.', 'Revelation in Flesh', 'Spend points to fly, swim, see the invisible or squeeze.'],
        [18, 'Искажающий взрыв', 'Телепорт и силовой урон по тем, кто был рядом.', 'Warping Implosion', 'Teleport and crush those you left behind.']
    ],
    'clockwork': [
        [1, 'Заклинания механизма', 'Дополнительные заклинания порядка по уровням.', 'Clockwork Magic', 'Extra spells of order as you level.'],
        [1, 'Восстановить равновесие', 'Реакцией отменяете преимущество или помеху.', 'Restore Balance', 'As a reaction, cancel advantage or disadvantage.'],
        [6, 'Бастион закона', 'За очки даёте щит из костей к8.', 'Bastion of Law', 'Spend points for a ward of d8s.'],
        [14, 'Транс порядка', 'Минуту кость не ниже 10.', 'Trance of Order', 'For a minute, your low rolls count as 10.'],
        [18, 'Заводная кавалькада', 'Призыв духов: лечение, починка, снятие заклинаний.', 'Clockwork Cavalcade', 'Spirits heal, mend and end spells.']
    ],
    'fiend': [
        [1, 'Благословение Тёмного', 'Повергнув врага, получаете временные хиты.', 'Dark One’s Blessing', 'Gain temporary hit points when you drop a foe.'],
        [6, 'Удача Тёмного', '+1к10 к проверке или спасброску; 1 раз за отдых.', 'Dark One’s Own Luck', '+1d10 to a check or save, once per rest.'],
        [10, 'Стойкость исчадия', 'Выбираете сопротивление типу урона после отдыха.', 'Fiendish Resilience', 'Pick a damage resistance after a rest.'],
        [14, 'Бросок сквозь ад', 'Попаданием отправляете цель в кошмар: 10к10 психического урона.', 'Hurl Through Hell', 'A hit sends the target through nightmare: 10d10 psychic damage.']
    ],
    'archfey': [
        [1, 'Фейское присутствие', 'Очаровываете или пугаете всех рядом.', 'Fey Presence', 'Charm or frighten those around you.'],
        [6, 'Туманное бегство', 'Получив урон, реакцией исчезаете и телепортируетесь.', 'Misty Escape', 'When hurt, react to vanish and teleport.'],
        [10, 'Обманчивая защита', 'Иммунитет к очарованию; очарование можно вернуть.', 'Beguiling Defenses', 'Immune to charm, and you can turn it back.'],
        [14, 'Тёмный бред', 'Погружаете цель в иллюзорный мир.', 'Dark Delirium', 'Trap a creature in an illusory realm.']
    ],
    'great-old-one': [
        [1, 'Пробуждённый разум', 'Телепатия на 30 фт.', 'Awakened Mind', 'Telepathy within 30 ft.'],
        [6, 'Энтропийный щит', 'Реакцией помеха атаке; промах даёт вам преимущество.', 'Entropic Ward', 'React to hinder an attack; a miss gives you advantage.'],
        [10, 'Щит мыслей', 'Мысли не прочесть; сопротивление психическому урону.', 'Thought Shield', 'Your thoughts are closed; psychic resistance.'],
        [14, 'Создание раба', 'Касанием очаровываете недееспособного гуманоида.', 'Create Thrall', 'Touch an incapacitated humanoid to charm it.']
    ],
    'celestial': [
        [1, 'Бонусные заговоры', '«Свет» и «Священное пламя».', 'Bonus Cantrips', 'Light and Sacred Flame.'],
        [1, 'Целительный свет', 'Запас к6 для лечения бонусным действием.', 'Healing Light', 'A pool of d6 for bonus-action healing.'],
        [6, 'Сияющая душа', 'Сопротивление излучению; Харизма к урону огнём и излучением.', 'Radiant Soul', 'Radiant resistance; Charisma to fire and radiant damage.'],
        [10, 'Небесная стойкость', 'Временные хиты вам и союзникам после отдыха.', 'Celestial Resilience', 'Temporary hit points for you and allies after a rest.'],
        [14, 'Жгучее отмщение', 'Вместо спасброска от смерти встаёте с половиной хитов и ослепляете врагов.', 'Searing Vengeance', 'Rise at half hit points instead of a death save and blind foes.']
    ],
    'hexblade': [
        [1, 'Проклятие клинка', 'Против цели: бонус урона, крит на 19–20, лечение при её гибели.', 'Hexblade’s Curse', 'Against one target: bonus damage, crit on 19–20, heal when it dies.'],
        [1, 'Воин проклятия', 'Средние доспехи, щиты, воинское оружие; Харизма для атак одним оружием.', 'Hex Warrior', 'Medium armour, shields, martial weapons; attack with Charisma.'],
        [6, 'Проклятый призрак', 'Убитый гуманоид служит вам призраком.', 'Accursed Specter', 'A slain humanoid serves you as a specter.'],
        [10, 'Броня проклятий', 'Проклятая цель промахивается на 4+ по к6.', 'Armor of Hexes', 'A cursed target’s hit fails on a d6 roll of 4+.'],
        [14, 'Мастер проклятий', 'Переносите проклятие с павшего на другого.', 'Master of Hexes', 'Move the curse from a fallen foe to another.']
    ],
    'fathomless': [
        [1, 'Щупальце глубин', 'Бонусным действием щупальце: урон холодом и замедление.', 'Tentacle of the Deeps', 'A bonus-action tentacle: cold damage and slowing.'],
        [1, 'Дар моря', 'Плавание и дыхание под водой.', 'Gift of the Sea', 'A swim speed and water breathing.'],
        [6, 'Душа океана', 'Сопротивление холоду; под водой все понимают друг друга.', 'Oceanic Soul', 'Cold resistance; speech understood underwater.'],
        [6, 'Защитные кольца', 'Щупальце гасит урон союзнику.', 'Guardian Coil', 'The tentacle reduces damage to someone.'],
        [10, 'Хватающие щупальца', '«Чёрные щупальца Эварда» бесплатно.', 'Grasping Tentacles', 'A free Evard’s Black Tentacles.'],
        [14, 'Бездонное погружение', 'Телепорт вместе с союзниками к воде.', 'Fathomless Plunge', 'Teleport with allies to a body of water.']
    ],
    'genie': [
        [1, 'Сосуд джинна', 'Убежище в сосуде и дополнительный урон стихии раз в ход.', 'Genie’s Vessel', 'A vessel to rest in and extra elemental damage once per turn.'],
        [6, 'Дар стихии', 'Сопротивление урону стихии и временный полёт.', 'Elemental Gift', 'Elemental resistance and temporary flight.'],
        [10, 'Святилище сосуда', 'Берёте в сосуд союзников; отдых быстрее и лечит.', 'Sanctuary Vessel', 'Bring allies inside for a short, healing rest.'],
        [14, 'Ограниченное желание', 'Джинн исполняет эффект заклинания до 6 уровня.', 'Limited Wish', 'The genie grants a spell effect up to level 6.']
    ],
    'evocation': [
        [2, 'Мастер воплощения', 'Копировать заклинания воплощения вдвое дешевле.', 'Evocation Savant', 'Copy evocation spells at half cost.'],
        [2, 'Лепка заклинаний', 'Союзники вне урона ваших площадных заклинаний.', 'Sculpt Spells', 'Spare allies from your area spells.'],
        [6, 'Могучий заговор', 'Даже при успешном спасброске заговор наносит половину урона.', 'Potent Cantrip', 'Cantrips deal half damage on a successful save.'],
        [10, 'Усиленное воплощение', 'Интеллект к урону воплощения.', 'Empowered Evocation', 'Add Intelligence to evocation damage.'],
        [14, 'Перегрузка', 'Максимальный урон заклинанием до 5 уровня; повторно — ценой здоровья.', 'Overchannel', 'Maximum damage on a spell up to level 5; repeats hurt you.']
    ],
    'abjuration': [
        [2, 'Мастер ограждения', 'Копировать заклинания ограждения вдвое дешевле.', 'Abjuration Savant', 'Copy abjuration spells at half cost.'],
        [2, 'Магический оберег', 'Щит, принимающий урон за вас.', 'Arcane Ward', 'A ward that takes damage for you.'],
        [6, 'Проецируемый оберег', 'Реакцией защищаете оберегом союзника.', 'Projected Ward', 'As a reaction, ward an ally.'],
        [10, 'Улучшенное ограждение', 'Мастерство к проверкам при рассеивании и контрзаклинании.', 'Improved Abjuration', 'Add proficiency to dispel and counterspell checks.'],
        [14, 'Сопротивление заклинаниям', 'Преимущество на спасброски и сопротивление урону заклинаний.', 'Spell Resistance', 'Advantage on saves and resistance to spell damage.']
    ],
    'conjuration': [
        [2, 'Мастер вызова', 'Копировать заклинания вызова вдвое дешевле.', 'Conjuration Savant', 'Copy conjuration spells at half cost.'],
        [2, 'Малое призывание', 'Действием создаёте небольшой предмет на час.', 'Minor Conjuration', 'Conjure a small object for an hour.'],
        [6, 'Добрая перестановка', 'Телепорт на 30 фт или обмен местами с союзником.', 'Benign Transposition', 'Teleport 30 ft or swap places with an ally.'],
        [10, 'Сосредоточенный вызов', 'Урон не сбивает концентрацию на вызове.', 'Focused Conjuration', 'Damage can’t break concentration on conjuration.'],
        [14, 'Стойкие призванные', 'Призванные получают 30 временных хитов.', 'Durable Summons', 'Your summons gain 30 temporary hit points.']
    ],
    'divination': [
        [2, 'Мастер прорицания', 'Копировать заклинания прорицания вдвое дешевле.', 'Divination Savant', 'Copy divination spells at half cost.'],
        [2, 'Знамение', 'После длительного отдыха два броска к20, которыми можно заменить чужие.', 'Portent', 'After a long rest roll two d20s and substitute them later.'],
        [6, 'Искусный прорицатель', 'Заклинание прорицания возвращает ячейку меньшего уровня.', 'Expert Divination', 'Casting divination restores a lower slot.'],
        [10, 'Третий глаз', 'Тёмное или эфирное зрение, чтение языков или видение невидимого.', 'The Third Eye', 'Darkvision, ethereal sight, reading or seeing the invisible.'],
        [14, 'Великое знамение', 'Три броска вместо двух.', 'Greater Portent', 'Three dice instead of two.']
    ],
    'enchantment': [
        [2, 'Мастер очарования', 'Копировать заклинания очарования вдвое дешевле.', 'Enchantment Savant', 'Copy enchantment spells at half cost.'],
        [2, 'Гипнотический взгляд', 'Действием очаровываете и обездвиживаете существо рядом.', 'Hypnotic Gaze', 'Charm and hold an adjacent creature.'],
        [6, 'Инстинктивное очарование', 'Реакцией перенаправляете атаку на другого.', 'Instinctive Charm', 'React to turn an attack onto someone else.'],
        [10, 'Раздвоенное очарование', 'Очарование на одну цель действует на две.', 'Split Enchantment', 'A single-target enchantment hits two.'],
        [14, 'Изменение памяти', 'Цель не помнит, что была очарована.', 'Alter Memories', 'The target forgets being charmed.']
    ],
    'illusion': [
        [2, 'Мастер иллюзий', 'Копировать заклинания иллюзии вдвое дешевле.', 'Illusion Savant', 'Copy illusion spells at half cost.'],
        [2, 'Улучшенная малая иллюзия', 'Заговор создаёт и звук, и образ.', 'Improved Minor Illusion', 'The cantrip makes both sound and image.'],
        [6, 'Податливые иллюзии', 'Действием меняете действующую иллюзию.', 'Malleable Illusions', 'Reshape an ongoing illusion as an action.'],
        [10, 'Иллюзорное «я»', 'Реакцией атака попадает в двойника.', 'Illusory Self', 'React so an attack hits a double.'],
        [14, 'Иллюзорная реальность', 'Один предмет иллюзии становится настоящим на минуту.', 'Illusory Reality', 'Make one illusory object real for a minute.']
    ],
    'necromancy': [
        [2, 'Мастер некромантии', 'Копировать заклинания некромантии вдвое дешевле.', 'Necromancy Savant', 'Copy necromancy spells at half cost.'],
        [2, 'Жатва мрака', 'Убив заклинанием, восстанавливаете хиты.', 'Grim Harvest', 'Regain hit points when a spell kills.'],
        [6, 'Рабы-нежить', '«Восставший труп» поднимает на одного больше, нежить крепче.', 'Undead Thralls', 'Animate Dead raises one more; your undead are stronger.'],
        [10, 'Привычный к нежизни', 'Сопротивление некротике; максимум хитов не уменьшить.', 'Inured to Undeath', 'Necrotic resistance; your maximum hit points can’t drop.'],
        [14, 'Повелитель нежити', 'Подчиняете чужую нежить.', 'Command Undead', 'Take control of another’s undead.']
    ],
    'transmutation': [
        [2, 'Мастер преобразования', 'Копировать заклинания преобразования вдвое дешевле.', 'Transmutation Savant', 'Copy transmutation spells at half cost.'],
        [2, 'Малая алхимия', 'Временно меняете один материал на другой.', 'Minor Alchemy', 'Temporarily change one material into another.'],
        [6, 'Камень преобразователя', 'Камень даёт тёмное зрение, скорость, владение или сопротивление.', 'Transmuter’s Stone', 'A stone granting darkvision, speed, a save or resistance.'],
        [10, 'Меняющий облик', '«Превращение» на себя без ячейки.', 'Shapechanger', 'Polymorph yourself without a slot.'],
        [14, 'Мастер преобразований', 'Разрушив камень: превращение вещества, лечение, омоложение или воскрешение.', 'Master Transmuter', 'Break the stone to transform, heal, restore youth or raise the dead.']
    ],
    'war-magic': [
        [2, 'Мистическое отклонение', 'Реакцией +2 к КБ или +4 к спасброску.', 'Arcane Deflection', 'React for +2 AC or +4 to a save.'],
        [2, 'Тактическое остроумие', 'Интеллект к инициативе.', 'Tactical Wit', 'Add Intelligence to initiative.'],
        [6, 'Всплеск силы', 'Запас всплесков добавляет силовой урон.', 'Power Surge', 'Stored surges add force damage.'],
        [10, 'Стойкая магия', 'Пока концентрируетесь, +2 к КБ и спасброскам.', 'Durable Magic', '+2 to AC and saves while concentrating.'],
        [14, 'Отклоняющий саван', 'Отклонение ранит до трёх врагов рядом.', 'Deflecting Shroud', 'Your deflection lashes up to three foes.']
    ],
    'bladesinging': [
        [2, 'Обучение войне и песне', 'Лёгкие доспехи, одно одноручное оружие, Выступление.', 'Training in War and Song', 'Light armour, a one-handed weapon, Performance.'],
        [2, 'Песнь клинка', 'Бонусным действием: Интеллект к КБ и концентрации, +10 фт скорости.', 'Bladesong', 'Bonus action: Intelligence to AC and concentration, +10 ft speed.'],
        [6, 'Дополнительная атака', 'Две атаки, одну можно заменить заговором.', 'Extra Attack', 'Attack twice; one may be a cantrip.'],
        [10, 'Песнь защиты', 'Тратите ячейку, чтобы уменьшить урон.', 'Song of Defense', 'Spend a slot to reduce damage.'],
        [14, 'Песнь победы', 'Интеллект к урону оружием во время песни.', 'Song of Victory', 'Add Intelligence to weapon damage during Bladesong.']
    ],
    'scribes': [
        [2, 'Перо писца', 'Волшебное перо: быстрое и дешёвое копирование.', 'Wizardly Quill', 'A magic quill: fast, cheap copying.'],
        [2, 'Пробуждённая книга', 'Книга служит фокусировкой; можно менять тип урона.', 'Awakened Spellbook', 'The book is a focus and can swap damage types.'],
        [6, 'Проявленный разум', 'Разум книги летает и колдует через себя.', 'Manifest Mind', 'The book’s mind roams and you cast through it.'],
        [10, 'Мастер-писец', 'После отдыха создаёте свиток на уровень выше.', 'Master Scrivener', 'Make an upcast scroll after a rest.'],
        [14, 'Единение со словом', 'Преимущество на Магию; жертвуя заклинаниями книги, избегаете урона.', 'One with the Word', 'Advantage on Arcana; sacrifice book spells to avoid damage.']
    ]
};
