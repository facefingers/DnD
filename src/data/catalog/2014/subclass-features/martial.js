// Subclass features by level, in short summaries written for this app (not the books' text).
// An entry: [class level, Russian name, Russian summary, English name, English summary].
export const MARTIAL = {
    'berserker': [
        [3, 'Бешенство', 'Входя в ярость, можно впасть в бешенство: атака оружием ближнего боя бонусным действием каждый ход. После ярости получаете уровень истощения.', 'Frenzy', 'You may frenzy while raging: a melee weapon attack as a bonus action each turn. When the rage ends you gain a level of exhaustion.'],
        [6, 'Бездумная ярость', 'В ярости вас нельзя очаровать или испугать; уже действующие эффекты приостанавливаются.', 'Mindless Rage', 'While raging you can’t be charmed or frightened; effects already on you are suspended.'],
        [10, 'Пугающее присутствие', 'Действием пугаете существо в 30 фт (спасбросок Мудрости), страх можно продлевать действием.', 'Intimidating Presence', 'As an action, frighten a creature within 30 ft (Wisdom save); you can extend it with further actions.'],
        [14, 'Ответный удар', 'Получив урон от существа в 5 фт, реакцией бьёте его оружием ближнего боя.', 'Retaliation', 'When a creature within 5 ft damages you, use your reaction for a melee weapon attack against it.']
    ],
    'totem-warrior': [
        [3, 'Искатель духов', 'Можете ритуалом накладывать «Чувство зверя» и «Разговор с животными».', 'Spirit Seeker', 'You can cast Beast Sense and Speak with Animals as rituals.'],
        [3, 'Дух тотема', 'Выберите зверя. Медведь: в ярости сопротивление всему урону, кроме психического. Орёл: рывок бонусным действием, по вам труднее бить на ходу. Волк: союзники с преимуществом бьют врагов рядом с вами.', 'Totem Spirit', 'Pick an animal. Bear: resistance to all damage but psychic while raging. Eagle: Dash as a bonus action, opportunity attacks against you have disadvantage. Wolf: allies have advantage against foes next to you.'],
        [6, 'Аспект зверя', 'Медведь: вдвое большая грузоподъёмность. Орёл: зоркость на милю. Волк: выслеживаете на полном ходу и крадётесь в обычном темпе.', 'Aspect of the Beast', 'Bear: double carrying capacity. Eagle: see a mile off clearly. Wolf: track at a fast pace and sneak at a normal pace.'],
        [10, 'Гуляющий с духами', 'Можете ритуалом накладывать «Общение с природой».', 'Spirit Walker', 'You can cast Commune with Nature as a ritual.'],
        [14, 'Тотемная гармония', 'В ярости. Медведь: враги рядом бьют других с помехой. Орёл: короткий полёт. Волк: бонусным действием сбиваете с ног после попадания.', 'Totemic Attunement', 'While raging. Bear: nearby foes have disadvantage against others. Eagle: brief flight. Wolf: knock a foe prone as a bonus action after a hit.']
    ],
    'ancestral-guardian': [
        [3, 'Защитники-предки', 'В ярости первая поражённая цель бьёт других с помехой, а они получают сопротивление её урону.', 'Ancestral Protectors', 'While raging, the first creature you hit attacks others with disadvantage, and they resist its damage.'],
        [6, 'Щит духов', 'Реакцией уменьшаете урон союзнику в 30 фт на 2к6 (позже 3к6 и 4к6).', 'Spirit Shield', 'As a reaction, reduce damage to an ally within 30 ft by 2d6 (later 3d6 and 4d6).'],
        [10, 'Совет духов', 'Накладываете «Гадание» или «Ясновидение» без компонентов; 1 раз за отдых.', 'Consult the Spirits', 'Cast Augury or Clairvoyance without components, once per rest.'],
        [14, 'Мстительные предки', 'Урон, отведённый Щитом духов, возвращается атакующему силовым полем.', 'Vengeful Ancestors', 'Damage your Spirit Shield prevents is dealt back to the attacker as force damage.']
    ],
    'storm-herald': [
        [3, 'Аура бури', 'В ярости вокруг вас аура 10 фт (пустыня, море или тундра): урон огнём, молнией или временные хиты.', 'Storm Aura', 'While raging, a 10 ft aura (desert, sea or tundra): fire damage, lightning damage or temporary hit points.'],
        [6, 'Душа бури', 'Сопротивление урону выбранной стихии и связанное с ней умение.', 'Storm Soul', 'Resistance to your environment’s damage type and a related ability.'],
        [10, 'Щит бури', 'Союзники в ауре тоже получают это сопротивление.', 'Shielding Storm', 'Allies in your aura gain that resistance too.'],
        [14, 'Бушующая буря', 'Реакцией отвечаете врагам в ауре: огнём, сбиванием с ног или обездвиживанием.', 'Raging Storm', 'As a reaction, punish foes in your aura with fire, a knock prone or a freeze in place.']
    ],
    'zealot': [
        [3, 'Божественная ярость', 'В ярости первое попадание в ход наносит дополнительно 1к6 + половину уровня урона излучением или некротикой.', 'Divine Fury', 'While raging, your first hit each turn deals an extra 1d6 + half your level in radiant or necrotic damage.'],
        [3, 'Воин богов', 'Заклинания, возвращающие вас к жизни, не требуют материальных компонентов.', 'Warrior of the Gods', 'Spells that bring you back to life need no material components.'],
        [6, 'Фанатичная сосредоточенность', 'В ярости 1 раз можно перебросить проваленный спасбросок.', 'Fanatical Focus', 'Once per rage, reroll a failed saving throw.'],
        [10, 'Фанатичное присутствие', 'Бонусным действием даёте до 10 союзникам преимущество на атаки и спасброски; 1 раз за длительный отдых.', 'Zealous Presence', 'As a bonus action, up to 10 allies gain advantage on attacks and saves; once per long rest.'],
        [14, 'Ярость за гранью смерти', 'В ярости 0 хитов не лишают вас сознания; умираете лишь по окончании ярости.', 'Rage Beyond Death', 'While raging, 0 hit points don’t knock you out; you die only when the rage ends.']
    ],
    'beast': [
        [3, 'Облик зверя', 'Входя в ярость, отращиваете пасть (лечит), когти (лишняя атака) или хвост (реакцией +к КБ).', 'Form of the Beast', 'When you rage, grow a bite (heals), claws (extra attack) or a tail (reaction bonus to AC).'],
        [6, 'Звериная душа', 'Природное оружие магическое; на выбор плавание, лазание по стенам или длинные прыжки.', 'Bestial Soul', 'Natural weapons are magical; choose swimming, climbing walls or long leaps.'],
        [10, 'Заразная ярость', 'Попаданием заставляете цель атаковать соседа или получать психический урон.', 'Infectious Fury', 'A hit can force the target to attack a neighbour or take psychic damage.'],
        [14, 'Зов охоты', 'Входя в ярость, получаете временные хиты, а союзники — дополнительный урон 1к6.', 'Call the Hunt', 'When you rage, gain temporary hit points and allies deal an extra 1d6.']
    ],
    'wild-magic-barbarian': [
        [3, 'Чувство магии', 'Действием чуете магию в 60 фт.', 'Magic Awareness', 'As an action, sense magic within 60 ft.'],
        [3, 'Дикий всплеск', 'Входя в ярость, получаете случайный магический эффект из таблицы.', 'Wild Surge', 'When you rage, a random magical effect from a table happens.'],
        [6, 'Подпитывающая магия', 'Действием даёте существу +к3 к броскам на 10 минут или возвращаете ячейку заклинания.', 'Bolstering Magic', 'As an action, give a creature +d3 to rolls for 10 minutes or restore a spell slot.'],
        [10, 'Нестабильная отдача', 'Получив урон или провалив спасбросок в ярости, реакцией меняете эффект всплеска.', 'Unstable Backlash', 'When hurt or failing a save while raging, use a reaction to roll a new surge effect.'],
        [14, 'Управляемый всплеск', 'Бросаете эффект дважды и выбираете.', 'Controlled Surge', 'Roll twice on the surge table and choose.']
    ],
    'champion': [
        [3, 'Улучшенный крит', 'Критическое попадание на 19–20.', 'Improved Critical', 'Your weapon attacks crit on 19–20.'],
        [7, 'Выдающийся атлет', 'Половина бонуса мастерства к проверкам СЛ, ЛВ и ТЛ без владения; прыжки дальше.', 'Remarkable Athlete', 'Half proficiency on unproficient STR, DEX and CON checks; longer jumps.'],
        [10, 'Дополнительный боевой стиль', 'Выберите второй боевой стиль.', 'Additional Fighting Style', 'Choose a second Fighting Style.'],
        [15, 'Превосходный крит', 'Критическое попадание на 18–20.', 'Superior Critical', 'You crit on 18–20.'],
        [18, 'Уцелевший', 'В начале хода восстанавливаете 5 + мод. ТЛ хитов, если их не больше половины.', 'Survivor', 'At the start of your turn regain 5 + CON modifier hit points while at half or fewer.']
    ],
    'battle-master': [
        [3, 'Боевое превосходство', '3 манёвра и 4 кости превосходства к8; кости восстанавливаются после отдыха.', 'Combat Superiority', 'Learn 3 manoeuvres and gain 4 d8 superiority dice, regained on a rest.'],
        [3, 'Ученик войны', 'Владение одним видом ремесленных инструментов.', 'Student of War', 'Proficiency with one type of artisan’s tools.'],
        [7, 'Познай врага', 'Понаблюдав минуту, узнаёте, сильнее или слабее вас существо по двум параметрам.', 'Know Your Enemy', 'After a minute of study, learn how two of a creature’s traits compare to yours.'],
        [10, 'Улучшенное превосходство', 'Кости превосходства к10.', 'Improved Combat Superiority', 'Superiority dice become d10.'],
        [15, 'Неумолимый', 'Начиная бой без костей превосходства, получаете одну.', 'Relentless', 'If you have no dice when initiative is rolled, regain one.'],
        [18, 'Превосходство мастера', 'Кости превосходства к12.', 'Master of Superiority', 'Superiority dice become d12.']
    ],
    'eldritch-knight': [
        [3, 'Использование заклинаний', 'Заклинания волшебника (Интеллект), в основном ограждения и воплощения.', 'Spellcasting', 'Wizard spells (Intelligence), mostly abjuration and evocation.'],
        [3, 'Связь с оружием', 'До двух оружий: их нельзя выбить, призываются в руку бонусным действием.', 'Weapon Bond', 'Bond with up to two weapons: they can’t be disarmed and you summon them as a bonus action.'],
        [7, 'Боевая магия', 'Наложив заговор действием, бонусным действием атакуете оружием.', 'War Magic', 'After casting a cantrip as an action, make a weapon attack as a bonus action.'],
        [10, 'Мистический удар', 'Поражённая оружием цель с помехой спасается от вашего следующего заклинания.', 'Eldritch Strike', 'A creature you hit has disadvantage on its next save against your spell.'],
        [15, 'Мистический рывок', 'Всплеском действий телепортируетесь на 30 фт.', 'Arcane Charge', 'When you use Action Surge, teleport up to 30 ft.'],
        [18, 'Улучшенная боевая магия', 'Наложив заклинание действием, бонусным действием атакуете оружием.', 'Improved War Magic', 'After casting a spell as an action, make a weapon attack as a bonus action.']
    ],
    'arcane-archer': [
        [3, 'Знания мистического лучника', 'Владение Магией или Природой и заговор «Фокусы» или «Искусство друидов».', 'Arcane Archer Lore', 'Arcana or Nature proficiency and the Prestidigitation or Druidcraft cantrip.'],
        [3, 'Мистический выстрел', 'Заряжаете стрелу магическим эффектом (2 приёма), 2 раза за отдых.', 'Arcane Shot', 'Imbue an arrow with a magic effect (2 options), twice per rest.'],
        [7, 'Магическая стрела', 'Ваши обычные стрелы считаются магическими.', 'Magic Arrow', 'Your nonmagical arrows count as magical.'],
        [7, 'Изгибающийся выстрел', 'Промахнувшись, бонусным действием перенаправляете стрелу в другую цель.', 'Curving Shot', 'On a miss, use a bonus action to redirect the arrow to another target.'],
        [15, 'Всегда готовый выстрел', 'Начиная бой без выстрелов, получаете один.', 'Ever-Ready Shot', 'If you have no shots when initiative is rolled, regain one.']
    ],
    'cavalier': [
        [3, 'Дополнительное владение', 'Навык из списка или язык.', 'Bonus Proficiency', 'One skill from a list, or a language.'],
        [3, 'Прирождённый всадник', 'Преимущество, чтобы не упасть с ездового животного; сесть и слезть за 5 фт.', 'Born to the Saddle', 'Advantage to stay mounted; mounting and dismounting costs 5 ft.'],
        [3, 'Непреклонная метка', 'Помечаете поражённую цель: ей труднее бить других, а вы можете наказать бонусной атакой.', 'Unwavering Mark', 'Mark a creature you hit: it struggles to attack others and you can punish it with a bonus attack.'],
        [7, 'Оберегающий манёвр', 'Реакцией добавляете 1к8 к КБ себе или союзнику рядом.', 'Warding Maneuver', 'As a reaction, add 1d8 to the AC of you or an adjacent ally.'],
        [10, 'Держать строй', 'Враги провоцируют атаку, даже двигаясь внутри досягаемости; попадание останавливает их.', 'Hold the Line', 'Foes provoke when moving within your reach; a hit stops them.'],
        [15, 'Свирепый натиск', 'После разбега поражённая цель падает ничком при провале спасброска.', 'Ferocious Charger', 'After a straight charge, a creature you hit may be knocked prone.'],
        [18, 'Бдительный защитник', 'Отдельная реакция для атаки по возможности в ход каждого существа.', 'Vigilant Defender', 'A special reaction for an opportunity attack on every creature’s turn.']
    ],
    'samurai': [
        [3, 'Дополнительное владение', 'Навык из списка или язык.', 'Bonus Proficiency', 'One skill from a list, or a language.'],
        [3, 'Боевой дух', 'Бонусным действием преимущество на атаки оружием до конца хода и временные хиты; 3 раза за длительный отдых.', 'Fighting Spirit', 'Bonus action: advantage on weapon attacks this turn and temporary hit points; 3 per long rest.'],
        [7, 'Изящный придворный', 'Мудрость добавляется к Убеждению; владение спасбросками Мудрости.', 'Elegant Courtier', 'Add Wisdom to Persuasion; gain Wisdom saving throw proficiency.'],
        [10, 'Неутомимый дух', 'Начиная бой без Боевого духа, получаете одно использование.', 'Tireless Spirit', 'If you have no Fighting Spirit when initiative is rolled, regain one.'],
        [15, 'Быстрый удар', 'Атакуя с преимуществом, меняете его на ещё одну атаку.', 'Rapid Strike', 'Trade advantage on one attack for an extra attack.'],
        [18, 'Сила перед смертью', 'Упав до 0 хитов, реакцией немедленно делаете дополнительный ход; 1 раз за длительный отдых.', 'Strength Before Death', 'On dropping to 0 hit points, take an immediate extra turn as a reaction; once per long rest.']
    ],
    'psi-warrior': [
        [3, 'Псионическая сила', 'Кости псионической энергии: защита, дополнительный урон силовым полем, перемещение предметов.', 'Psionic Power', 'Psionic energy dice: a protective field, extra force damage, moving objects.'],
        [7, 'Телекинетический адепт', 'Бонусным действием полёт; удар может сбить с ног или отбросить.', 'Telekinetic Adept', 'Fly as a bonus action; your strike can knock prone or push.'],
        [10, 'Защищённый разум', 'Сопротивление психическому урону и снятие очарования и страха за кость.', 'Guarded Mind', 'Psychic resistance, and spend a die to end charm and fear.'],
        [15, 'Оплот силы', 'Даёте союзникам укрытие наполовину.', 'Bulwark of Force', 'Grant allies half cover.'],
        [18, 'Мастер телекинеза', 'Накладываете «Телекинез» и при этом атакуете бонусным действием.', 'Telekinetic Master', 'Cast Telekinesis and attack as a bonus action meanwhile.']
    ],
    'rune-knight': [
        [3, 'Дополнительные владения', 'Кузнечные инструменты и великаний язык.', 'Bonus Proficiencies', 'Smith’s tools and the Giant language.'],
        [3, 'Рунный резчик', 'Наносите на снаряжение 2 руны великанов с пассивным и активным эффектом.', 'Rune Carver', 'Inscribe 2 giant runes on gear, each with a passive and an active effect.'],
        [3, 'Мощь великанов', 'Бонусным действием становитесь Большим: преимущество по СЛ и +1к6 урона.', 'Giant’s Might', 'Bonus action: become Large, with advantage on Strength and +1d6 damage.'],
        [7, 'Рунный щит', 'Реакцией заставляете перебросить попадание по союзнику.', 'Runic Shield', 'As a reaction, force a reroll of a hit against an ally.'],
        [10, 'Великий рост', 'Урон Мощи великанов растёт до 1к8.', 'Great Stature', 'Giant’s Might damage becomes 1d8 and you grow taller.'],
        [15, 'Мастер рун', 'Каждую руну можно активировать дважды за отдых.', 'Master of Runes', 'Invoke each rune twice per rest.'],
        [18, 'Рунный колосс', 'Урон 1к10, можно стать Огромным.', 'Runic Juggernaut', 'Damage becomes 1d10 and you can grow Huge.']
    ],
    'open-hand': [
        [3, 'Техника открытой ладони', 'Попав Шквалом ударов: сбить с ног, оттолкнуть на 15 фт или лишить реакции.', 'Open Hand Technique', 'On a Flurry of Blows hit: knock prone, push 15 ft or deny reactions.'],
        [6, 'Целостность тела', 'Действием лечите себя на 3 × уровень монаха; 1 раз за длительный отдых.', 'Wholeness of Body', 'As an action, heal 3 × monk level; once per long rest.'],
        [11, 'Безмятежность', 'После длительного отдыха действует как «Убежище».', 'Tranquility', 'After a long rest you are warded as by Sanctuary.'],
        [17, 'Дрожащая ладонь', 'За 3 ци оставляете вибрации, которые позже можете довести до смертельных.', 'Quivering Palm', 'For 3 ki, set up vibrations you can later make deadly.']
    ],
    'shadow': [
        [3, 'Искусство теней', 'За 2 ци: тьма, тёмное зрение, бесшумное передвижение; заговор «Малая иллюзия».', 'Shadow Arts', 'For 2 ki: darkness, darkvision, silent movement; the Minor Illusion cantrip.'],
        [6, 'Шаг тени', 'Бонусным действием телепорт из тени в тень на 60 фт с преимуществом на следующую атаку.', 'Shadow Step', 'Bonus action teleport 60 ft between shadows, with advantage on your next attack.'],
        [11, 'Плащ теней', 'Действием становитесь невидимым в полумраке или темноте.', 'Cloak of Shadows', 'Become invisible in dim light or darkness as an action.'],
        [17, 'Оппортунист', 'Реакцией атакуете того, кого ударил союзник в 5 фт от вас.', 'Opportunist', 'React with an attack on a creature next to you that someone else hits.']
    ],
    'four-elements': [
        [3, 'Ученик стихий', 'Приёмы стихий за очки ци; новые открываются на 6, 11 и 17 уровнях.', 'Disciple of the Elements', 'Elemental disciplines paid for with ki; new ones at levels 6, 11 and 17.'],
        [6, 'Новый приём стихий', 'Выберите ещё один приём.', 'Extra Elemental Discipline', 'Learn one more discipline.'],
        [11, 'Новый приём стихий (11)', 'Выберите ещё один приём.', 'Extra Elemental Discipline (11)', 'Learn one more discipline.'],
        [17, 'Новый приём стихий (17)', 'Выберите ещё один приём.', 'Extra Elemental Discipline (17)', 'Learn one more discipline.']
    ],
    'drunken-master': [
        [3, 'Дополнительные владения', 'Выступление и инструменты пивовара.', 'Bonus Proficiencies', 'Performance and brewer’s supplies.'],
        [3, 'Пьяная техника', 'Шквал ударов даёт Отход и +10 фт скорости.', 'Drunken Technique', 'Flurry of Blows also grants Disengage and +10 ft speed.'],
        [6, 'Пошатывание', 'Встаёте за 5 фт; промах по вам можно перенаправить в другого.', 'Tipsy Sway', 'Stand up for 5 ft; redirect a miss against you to another creature.'],
        [11, 'Пьяная удача', 'За 2 ци снимаете помеху с броска.', 'Drunkard’s Luck', 'Spend 2 ki to cancel disadvantage.'],
        [17, 'Опьяняющий кураж', 'Шквалом можно бить до 5 раз по разным целям.', 'Intoxicated Frenzy', 'Flurry can make up to 5 attacks against different targets.']
    ],
    'kensei': [
        [3, 'Путь кэнсэя', 'Выбранное оружие становится монашеским; защита при атаке без оружия, усиленные дальние выстрелы; каллиграфия или живопись.', 'Path of the Kensei', 'Chosen weapons become monk weapons; a parry, stronger ranged shots; calligraphy or painting.'],
        [6, 'Единство с клинком', 'Оружие кэнсэя магическое; за 1 ци добавляете кость боевых искусств к урону.', 'One with the Blade', 'Kensei weapons are magical; 1 ki adds a martial arts die to damage.'],
        [11, 'Заточка клинка', 'За ци даёте оружию до +3 на минуту.', 'Sharpen the Blade', 'Spend ki to give a weapon up to +3 for a minute.'],
        [17, 'Безошибочная меткость', 'Промахнувшись, 1 раз за ход перебрасываете атаку.', 'Unerring Accuracy', 'Once per turn, reroll a missed attack.']
    ],
    'sun-soul': [
        [3, 'Сияющий луч', 'Дальняя атака излучением на 30 фт вместо удара.', 'Radiant Sun Bolt', 'A 30 ft ranged radiant attack in place of a strike.'],
        [6, 'Удар испепеляющей дуги', 'После атаки за ци накладываете «Огненные ладони».', 'Searing Arc Strike', 'After attacking, spend ki to cast Burning Hands.'],
        [11, 'Жгучая солнечная вспышка', 'Действием взрыв света, урон излучением по области.', 'Searing Sunburst', 'An action: a burst of light dealing radiant damage in an area.'],
        [17, 'Солнечный щит', 'Светитесь и реакцией наносите урон ударившему.', 'Sun Shield', 'You shed light and use a reaction to burn an attacker.']
    ],
    'mercy': [
        [3, 'Орудия милосердия', 'Владение Проницательностью, Медициной и набором травника.', 'Implements of Mercy', 'Proficiency in Insight, Medicine and the herbalism kit.'],
        [3, 'Рука исцеления и вреда', 'За 1 ци лечите касанием или добавляете некротический урон.', 'Hand of Healing and Harm', 'Spend 1 ki to heal by touch or to add necrotic damage.'],
        [6, 'Касание врача', 'Лечение снимает недуги, вред отравляет.', 'Physician’s Touch', 'Your healing ends conditions; your harm poisons.'],
        [11, 'Шквал исцеления и вреда', 'Заменяете удары Шквала лечением; вред не тратит ци.', 'Flurry of Healing and Harm', 'Replace flurry strikes with healing; Hand of Harm costs no ki with it.'],
        [17, 'Рука высшего милосердия', 'За 5 ци возвращаете умершего не более 24 часов назад.', 'Hand of Ultimate Mercy', 'For 5 ki, revive a creature dead up to 24 hours.']
    ],
    'astral-self': [
        [3, 'Руки астрального тела', 'За ци призываете призрачные руки: удары на Мудрости, досягаемость больше.', 'Arms of the Astral Self', 'Spend ki for spectral arms: Wisdom-based strikes with longer reach.'],
        [6, 'Лик астрального тела', 'Тёмное зрение, преимущество на Проницательность и Запугивание, далёкий голос.', 'Visage of the Astral Self', 'See in darkness, advantage on Insight and Intimidation, a carrying voice.'],
        [11, 'Тело астрального тела', 'Реакцией гасите урон стихий, удары наносят больше.', 'Body of the Astral Self', 'Deflect elemental damage as a reaction and hit harder.'],
        [17, 'Пробуждённое астральное тело', 'За 5 ци полная форма: +2 к КБ и три удара.', 'Awakened Astral Self', 'For 5 ki, the full form: +2 AC and three attacks.']
    ],
    'thief': [
        [3, 'Быстрые руки', 'Хитрым действием: ловкость рук, воровские инструменты или Использование предмета.', 'Fast Hands', 'Use Cunning Action for Sleight of Hand, thieves’ tools or Use an Object.'],
        [3, 'Второй этаж', 'Лазание не замедляет; прыжки дальше.', 'Second-Story Work', 'Climbing costs no extra movement; longer jumps.'],
        [9, 'Превосходная скрытность', 'Преимущество на Скрытность, если прошли не больше половины скорости.', 'Supreme Sneak', 'Advantage on Stealth if you move no more than half speed.'],
        [13, 'Использование магических устройств', 'Игнорируете требования класса и расы у магических предметов.', 'Use Magic Device', 'Ignore class and race requirements on magic items.'],
        [17, 'Воровские рефлексы', 'Два хода в первом раунде боя.', 'Thief’s Reflexes', 'Two turns in the first round of combat.']
    ],
    'assassin': [
        [3, 'Дополнительные владения', 'Набор для грима и набор отравителя.', 'Bonus Proficiencies', 'Disguise kit and poisoner’s kit.'],
        [3, 'Ликвидация', 'Преимущество против не ходивших в бою; попадание по застигнутому врасплох критическое.', 'Assassinate', 'Advantage against creatures that haven’t acted; hits on surprised ones are critical.'],
        [9, 'Мастер внедрения', 'Создаёте правдоподобную личину за 7 дней и 25 зм.', 'Infiltration Expertise', 'Build a believable false identity in 7 days for 25 gp.'],
        [13, 'Самозванец', 'Подражаете речи, почерку и повадкам человека.', 'Impostor', 'Mimic a person’s speech, writing and behaviour.'],
        [17, 'Смертельный удар', 'Застигнутый врасплох проваливает спасбросок ТЛ — урон удваивается.', 'Death Strike', 'A surprised target failing a CON save takes double damage.']
    ],
    'arcane-trickster': [
        [3, 'Использование заклинаний', 'Заклинания волшебника (Интеллект), в основном очарования и иллюзии.', 'Spellcasting', 'Wizard spells (Intelligence), mostly enchantment and illusion.'],
        [3, 'Ловкая волшебная рука', 'Невидимая «Волшебная рука», способная на ловкость рук и взлом.', 'Mage Hand Legerdemain', 'An invisible Mage Hand that can pick pockets and locks.'],
        [9, 'Магическая засада', 'Если вы скрыты, цель с помехой спасается от вашего заклинания.', 'Magical Ambush', 'While hidden, targets have disadvantage on saves against your spells.'],
        [13, 'Ловкач', 'Волшебная рука отвлекает врага: преимущество на атаки по нему.', 'Versatile Trickster', 'Use Mage Hand to distract a foe and gain advantage against it.'],
        [17, 'Похититель заклинаний', 'Реакцией перехватываете заклинание и можете использовать его сами.', 'Spell Thief', 'As a reaction, steal a spell cast at you and use it yourself.']
    ],
    'inquisitive': [
        [3, 'Ухо на ложь', 'В проверках Проницательности против лжи результат кости не ниже 8.', 'Ear for Deceit', 'Insight checks against lies treat low rolls as 8.'],
        [3, 'Зоркий глаз', 'Бонусным действием ищете скрытое.', 'Eye for Detail', 'Search for hidden things as a bonus action.'],
        [3, 'Проницательный бой', 'Разгадав цель, наносите Скрытую атаку без преимущества.', 'Insightful Fighting', 'Read a foe to use Sneak Attack without advantage.'],
        [9, 'Твёрдый взгляд', 'Преимущество на Внимательность и Анализ, если идёте не быстрее половины скорости.', 'Steady Eye', 'Advantage on Perception and Investigation at half speed or less.'],
        [13, 'Безошибочный взор', 'Действием чуете иллюзии, оборотней и обманную магию.', 'Unerring Eye', 'As an action, sense illusions, shapechangers and deceiving magic.'],
        [17, 'Взгляд на слабое место', '+3к6 к Скрытой атаке против разгаданной цели.', 'Eye for Weakness', '+3d6 Sneak Attack against a foe you have read.']
    ],
    'mastermind': [
        [3, 'Мастер интриг', 'Грим, подделка, игровой набор, два языка; подражание речи.', 'Master of Intrigue', 'Disguise and forgery kits, a gaming set, two languages; mimic voices.'],
        [3, 'Мастер тактики', 'Помощь бонусным действием на 30 фт.', 'Master of Tactics', 'Help as a bonus action, up to 30 ft away.'],
        [9, 'Проницательный манипулятор', 'Понаблюдав минуту, сравниваете характеристики существа со своими.', 'Insightful Manipulator', 'After a minute, learn how a creature compares to you.'],
        [13, 'Ложный след', 'Реакцией перенаправляете атаку на того, кто служит вам укрытием.', 'Misdirection', 'Redirect an attack to a creature giving you cover.'],
        [17, 'Душа обмана', 'Ваши мысли нельзя прочесть, а ложь не распознать магией.', 'Soul of Deceit', 'Your mind can’t be read and magic can’t detect your lies.']
    ],
    'scout': [
        [3, 'Застрельщик', 'Реакцией отходите на полскорости, когда враг подошёл вплотную.', 'Skirmisher', 'As a reaction, move half speed when an enemy ends its turn next to you.'],
        [3, 'Выживальщик', 'Природа и Выживание с удвоенным бонусом мастерства.', 'Survivalist', 'Nature and Survival with doubled proficiency.'],
        [9, 'Превосходная подвижность', 'Скорость +10 фт.', 'Superior Mobility', '+10 ft speed.'],
        [13, 'Мастер засад', 'Преимущество на инициативу; первую цель бой даёт атаковать с преимуществом всем.', 'Ambush Master', 'Advantage on initiative; everyone has advantage on your first target.'],
        [17, 'Внезапный удар', 'Бонусным действием вторая атака; Скрытая атака и по второй цели.', 'Sudden Strike', 'A second attack as a bonus action, with Sneak Attack on a second target.']
    ],
    'swashbuckler': [
        [3, 'Изящная работа ног', 'Атакованный вами в ближнем бою не может бить вас по возможности.', 'Fancy Footwork', 'A creature you attack in melee can’t make opportunity attacks against you.'],
        [3, 'Бесшабашная отвага', 'Харизма к инициативе; Скрытая атака в поединке один на один.', 'Rakish Audacity', 'Add Charisma to initiative; Sneak Attack in a one-on-one.'],
        [9, 'Щегольство', 'Убеждением отвлекаете врага на себя или очаровываете.', 'Panache', 'Persuasion to taunt a foe or charm someone.'],
        [13, 'Изящный манёвр', 'Бонусным действием преимущество на Акробатику или Атлетику.', 'Elegant Maneuver', 'Bonus action: advantage on Acrobatics or Athletics.'],
        [17, 'Мастер дуэли', 'Промахнувшись, перебрасываете с преимуществом; 1 раз за отдых.', 'Master Duelist', 'Reroll a miss with advantage, once per rest.']
    ],
    'phantom': [
        [3, 'Шёпот мёртвых', 'После отдыха получаете одно владение навыком или инструментом до следующего.', 'Whispers of the Dead', 'After a rest, borrow one skill or tool proficiency until the next.'],
        [3, 'Стенания из могилы', 'Вместе со Скрытой атакой раните вторую цель некротикой.', 'Wails from the Grave', 'Sneak Attack also deals necrotic damage to a second creature.'],
        [9, 'Знаки ушедших', 'Собираете обереги душ: преимущества на спасброски и вопросы мёртвым.', 'Tokens of the Departed', 'Collect soul trinkets: save advantages and questions for the dead.'],
        [13, 'Призрачная поступь', 'Бонусным действием полупризрачная форма: полёт и проход сквозь преграды.', 'Ghost Walk', 'Bonus action: a spectral form that flies and passes through objects.'],
        [17, 'Друг смерти', 'Стенания бьют и первую цель; оберег появляется после отдыха.', 'Death’s Friend', 'Wails also hits the first target; a trinket appears after a rest.']
    ],
    'soulknife': [
        [3, 'Псионическая сила', 'Кости псионической энергии: помощь проваленным проверкам и телепатия.', 'Psionic Power', 'Psionic energy dice: boost failed checks and speak mind to mind.'],
        [3, 'Психические клинки', 'Клинки из мысли для ближнего боя и метания.', 'Psychic Blades', 'Blades of thought to strike with or throw.'],
        [9, 'Клинки души', 'Кости добавляются к промаху; телепорт, метнув клинок.', 'Soul Blades', 'Add a die to a miss; teleport by throwing a blade.'],
        [13, 'Психическая завеса', 'Становитесь невидимым на час.', 'Psychic Veil', 'Turn invisible for an hour.'],
        [17, 'Разрыв разума', 'Скрытая атака клинком может оглушить.', 'Rend Mind', 'Sneak Attack with a blade can stun.']
    ]
};
