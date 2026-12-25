// Full rules of the 2014 feats, shown on the sheet (the level-up picker keeps the short summaries of feats.js).
// Written for this app in its own words, not the rulebook's text. Lines starting with "- " form a list.
// Each row: id: [English lines, Russian lines].
export const FEAT_DETAILS = {
    'actor': [
        ['+1 Charisma.', '- Advantage on Deception and Performance checks while passing yourself off as someone else.', '- You can mimic a person\'s speech or a creature\'s sounds after listening for at least 1 minute. A listener sees through it by winning Insight against your Deception.'],
        ['+1 к Харизме.', '- Преимущество на проверки Обмана и Выступления, когда выдаёте себя за другого.', '- Можете подражать речи человека или звукам существа, послушав их не меньше 1 минуты. Слушатель распознаёт подделку, если его Проницательность побеждает ваш Обман.']],
    'alert': [
        ['- +5 to initiative.', '- You cannot be surprised while conscious.', '- Creatures you cannot see gain no advantage on attacks against you for being unseen.'],
        ['- +5 к инициативе.', '- Вас нельзя застать врасплох, пока вы в сознании.', '- Невидимые вам существа не получают преимущества на атаки по вам из-за того, что вы их не видите.']],
    'athlete': [
        ['+1 Strength or Dexterity.', '- Standing up from prone costs only 5 ft of movement.', '- Climbing costs no extra movement.', '- A running long or high jump needs only a 5 ft start instead of 10 ft.'],
        ['+1 к Силе или Ловкости.', '- Чтобы встать из положения лёжа, нужно всего 5 фт перемещения.', '- Лазание не требует дополнительного перемещения.', '- Для прыжка в длину или высоту с разбега хватает 5 фт вместо 10.']],
    'charger': [
        ['When you use your action to Dash, you can use a bonus action to make one melee weapon attack or to shove a creature.', 'If you moved at least 10 ft in a straight line right before it:', '- an attack that hits deals +5 damage;', '- a successful shove pushes the target up to 10 ft.'],
        ['Когда вы тратите действие на Рывок, бонусным действием можно один раз атаковать оружием ближнего боя или толкнуть существо.', 'Если перед этим вы прошли не меньше 10 фт по прямой:', '- попавшая атака наносит +5 урона;', '- удачный толчок отбрасывает цель на 10 фт.']],
    'crossbow-expert': [
        ['- You ignore the loading property of crossbows you are proficient with.', '- Standing within 5 ft of a hostile creature gives your ranged attacks no disadvantage.', '- When you attack with a one-handed weapon using the Attack action, you can attack with a hand crossbow you are holding as a bonus action.'],
        ['- Не учитываете свойство «перезарядка» у арбалетов, которыми владеете.', '- Враг в пределах 5 фт не даёт помехи на ваши дальнобойные атаки.', '- Атаковав одноручным оружием действием Атака, можно бонусным действием выстрелить из ручного арбалета, который вы держите.']],
    'defensive-duelist': [
        ['Requires Dexterity 13.', 'When you are wielding a finesse weapon you are proficient with and a melee attack hits you, you can use your reaction to add your proficiency bonus to your AC against that attack, which may turn it into a miss.'],
        ['Нужна Ловкость 13.', 'Когда вы держите фехтовальное оружие, которым владеете, и по вам попадают атакой ближнего боя, реакцией можно добавить бонус мастерства к КБ против этой атаки — она может превратиться в промах.']],
    'dual-wielder': [
        ['- +1 AC while you wield a separate melee weapon in each hand.', '- Two-weapon fighting works with one-handed melee weapons that are not light.', '- You can draw or stow two one-handed weapons when you could normally draw or stow only one.'],
        ['- +1 к КБ, пока в каждой руке по отдельному оружию ближнего боя.', '- Можно сражаться двумя оружиями, даже если одноручное оружие ближнего боя не лёгкое.', '- Достаёте или убираете два одноручных оружия там, где обычно можно только одно.']],
    'dungeon-delver': [
        ['- Advantage on Perception and Investigation checks to find secret doors.', '- Advantage on saving throws against traps.', '- Resistance to damage dealt by traps.', '- You can look for traps while travelling at a fast pace, not only at a normal one.'],
        ['- Преимущество на проверки Внимательности и Анализа для поиска потайных дверей.', '- Преимущество на спасброски от ловушек.', '- Сопротивление урону от ловушек.', '- Можете искать ловушки, двигаясь в быстром темпе, а не только в обычном.']],
    'durable': [
        ['+1 Constitution.', 'When you roll a Hit Die to regain hit points, you regain at least twice your Constitution modifier (never less than 2).'],
        ['+1 к Телосложению.', 'Бросая кость хитов для лечения, вы восстанавливаете не меньше удвоенного модификатора Телосложения (минимум 2).']],
    'elemental-adept': [
        ['Requires the ability to cast a spell.', 'Pick acid, cold, fire, lightning or thunder.', '- Your spells ignore resistance to that damage type.', '- On damage of that type from your spells, a 1 on a damage die counts as 2.', 'You can take this feat again with a different type.'],
        ['Нужно умение творить заклинания.', 'Выберите кислоту, холод, огонь, электричество или звук.', '- Ваши заклинания игнорируют сопротивление этому урону.', '- Для урона этого типа от ваших заклинаний 1 на кости урона считается как 2.', 'Черту можно взять повторно с другим видом урона.']],
    'grappler': [
        ['Requires Strength 13.', '- Advantage on attack rolls against a creature you are grappling.', '- As an action, you can try to pin it with another grapple check. On a success you are both restrained until the grapple ends.'],
        ['Нужна Сила 13.', '- Преимущество на атаки по существу, которое вы держите в захвате.', '- Действием можно попытаться прижать его ещё одной проверкой захвата. При успехе вы оба опутаны, пока захват не закончится.']],
    'great-weapon-master': [
        ['- On your turn, after you score a critical hit with a melee weapon or reduce a creature to 0 hit points with one, you can make one melee weapon attack as a bonus action.', '- Before a melee attack with a heavy weapon you are proficient with, you can take -5 to the attack roll. If it hits, it deals +10 damage.'],
        ['- Если в свой ход вы нанесли критический удар оружием ближнего боя или опустили им хиты существа до 0, бонусным действием можно атаковать ещё раз оружием ближнего боя.', '- Перед атакой ближнего боя тяжёлым оружием, которым владеете, можно взять −5 к броску атаки. При попадании урон +10.']],
    'healer': [
        ['- When you use a healer\'s kit to stabilize a dying creature, it also regains 1 hit point.', '- As an action, spend one use of the kit to restore 1d6 + 4 hit points to a creature, plus hit points equal to its number of Hit Dice. That creature cannot benefit again until it finishes a short or long rest.'],
        ['- Стабилизируя умирающего набором целителя, вы также восстанавливаете ему 1 хит.', '- Действием и одним использованием набора восстанавливаете существу 1к6 + 4 хита плюс число его костей хитов. Повторно на это существо — только после его короткого или длительного отдыха.']],
    'heavily-armored': [
        ['Requires medium armor proficiency.', '- +1 Strength.', '- Proficiency with heavy armor.'],
        ['Нужно владение средними доспехами.', '- +1 к Силе.', '- Владение тяжёлыми доспехами.']],
    'heavy-armor-master': [
        ['Requires heavy armor proficiency.', '- +1 Strength.', '- While you wear heavy armor, bludgeoning, piercing and slashing damage from nonmagical weapons is reduced by 3.'],
        ['Нужно владение тяжёлыми доспехами.', '- +1 к Силе.', '- Пока вы в тяжёлых доспехах, дробящий, колющий и рубящий урон от немагического оружия уменьшается на 3.']],
    'inspiring-leader': [
        ['Requires Charisma 13.', 'You spend 10 minutes inspiring up to six friendly creatures (you may be one) within 30 ft that can see or hear you and understand you. Each gains temporary hit points equal to your level + your Charisma modifier.', 'A creature cannot gain them again until it finishes a short or long rest.'],
        ['Нужна Харизма 13.', 'За 10 минут вы воодушевляете до шести дружественных существ (включая себя) в пределах 30 фт, которые видят или слышат вас и понимают. Каждое получает временные хиты: ваш уровень + модификатор Харизмы.', 'Повторно существо получит их только после короткого или длительного отдыха.']],
    'keen-mind': [
        ['+1 Intelligence.', '- You always know which way is north.', '- You always know the number of hours until the next sunrise or sunset.', '- You accurately recall anything you have seen or heard within the past month.'],
        ['+1 к Интеллекту.', '- Всегда знаете, где север.', '- Всегда знаете, сколько часов до ближайшего рассвета или заката.', '- Точно помните всё, что видели и слышали за последний месяц.']],
    'lightly-armored': [
        ['- +1 Strength or Dexterity.', '- Proficiency with light armor.'],
        ['- +1 к Силе или Ловкости.', '- Владение лёгкими доспехами.']],
    'linguist': [
        ['+1 Intelligence.', '- You learn three languages.', '- You can write ciphers. Others can read them only if you teach them, with magic, or with an Intelligence check (DC = your Intelligence score + proficiency bonus).'],
        ['+1 к Интеллекту.', '- Выучиваете три языка.', '- Умеете составлять шифры. Другие прочтут их, только если вы научите, с помощью магии или проверкой Интеллекта (Сл = ваше значение Интеллекта + бонус мастерства).']],
    'lucky': [
        ['Inexplicable luck helps you just when you need it. You have 3 luck points and regain the spent ones after a long rest.', '- On your attack roll, ability check or saving throw, spend a point to roll an extra d20 and choose which die to use. You may decide after rolling, but before the outcome is known.', '- When you are attacked, spend a point to roll a d20 and choose whether the attack uses the attacker\'s roll or yours.', 'If more than one creature spends luck on the same roll, the points cancel each other and no extra dice are rolled.'],
        ['Необъяснимая удача выручает вас в нужный момент. У вас есть 3 очка удачи; потраченные восстанавливаются после длительного отдыха.', '- При своей атаке, проверке характеристики или спасброске потратьте очко: бросьте лишний к20 и выберите, какой использовать. Решать можно после броска, но до объявления результата.', '- Когда атакуют вас, потратьте очко: бросьте к20 и выберите, использовать для атаки бросок противника или ваш.', 'Если на один и тот же бросок удачу тратят несколько существ, очки гасят друг друга, и дополнительные кости не бросаются.']],
    'mage-slayer': [
        ['- When a creature within 5 ft of you casts a spell, you can use your reaction to make a melee weapon attack against it.', '- When you damage a creature that is concentrating, it has disadvantage on the saving throw to keep concentration.', '- You have advantage on saving throws against spells cast by creatures within 5 ft of you.'],
        ['- Когда существо в пределах 5 фт творит заклинание, реакцией можно атаковать его оружием ближнего боя.', '- Если вы ранили существо, поддерживающее концентрацию, оно делает спасбросок концентрации с помехой.', '- Преимущество на спасброски от заклинаний существ в пределах 5 фт.']],
    'magic-initiate': [
        ['Choose bard, cleric, druid, sorcerer, warlock or wizard.', '- You learn two cantrips from that class\'s list.', '- You learn one 1st-level spell from it and can cast it at its lowest level once per long rest.', 'The spellcasting ability is Charisma (bard, sorcerer, warlock), Wisdom (cleric, druid) or Intelligence (wizard).'],
        ['Выберите класс: бард, жрец, друид, чародей, колдун или волшебник.', '- Выучиваете два заговора из списка этого класса.', '- Выучиваете одно заклинание 1-го уровня оттуда же и накладываете его на минимальном уровне раз за длительный отдых.', 'Заклинательная характеристика: Харизма (бард, чародей, колдун), Мудрость (жрец, друид) или Интеллект (волшебник).']],
    'martial-adept': [
        ['- You learn two manoeuvres of the Battle Master. Their save DC is 8 + proficiency bonus + Strength or Dexterity modifier.', '- You gain one superiority die, a d6 (added to any you already have). A spent die returns after a short or long rest.'],
        ['- Изучаете два приёма Мастера боевых искусств. Сл спасброска от них: 8 + бонус мастерства + модификатор Силы или Ловкости.', '- Получаете одну кость превосходства к6 (в дополнение к уже имеющимся). Потраченная кость возвращается после короткого или длительного отдыха.']],
    'medium-armor-master': [
        ['Requires medium armor proficiency.', '- Medium armor gives you no disadvantage on Stealth.', '- In medium armor you can add up to 3 of your Dexterity modifier to AC instead of 2 (with Dexterity 16 or higher).'],
        ['Нужно владение средними доспехами.', '- Средние доспехи не дают помехи на Скрытность.', '- В средних доспехах к КБ добавляется до 3 от модификатора Ловкости вместо 2 (при Ловкости 16 и выше).']],
    'mobile': [
        ['- +10 ft speed.', '- When you Dash, difficult terrain costs you no extra movement that turn.', '- When you make a melee attack against a creature, hit or miss, it cannot make opportunity attacks against you for the rest of your turn.'],
        ['- Скорость +10 фт.', '- Когда вы делаете Рывок, труднопроходимая местность в этот ход не требует дополнительного перемещения.', '- Атаковав существо в ближнем бою (даже мимо), вы не провоцируете его атаки до конца своего хода.']],
    'moderately-armored': [
        ['Requires light armor proficiency.', '- +1 Strength or Dexterity.', '- Proficiency with medium armor and shields.'],
        ['Нужно владение лёгкими доспехами.', '- +1 к Силе или Ловкости.', '- Владение средними доспехами и щитами.']],
    'mounted-combatant': [
        ['While mounted and not incapacitated:', '- you have advantage on melee attacks against unmounted creatures smaller than your mount;', '- you can force an attack aimed at your mount to target you instead;', '- when your mount makes a Dexterity save to take half damage, it takes none on a success and half on a failure.'],
        ['Пока вы верхом и дееспособны:', '- преимущество на атаки ближнего боя по пешим существам меньше вашего скакуна;', '- атаку по скакуну можно перенаправить на себя;', '- если эффект позволяет скакуну спасбросок Ловкости ради половины урона, при успехе он не получает урона, а при провале получает половину.']],
    'observant': [
        ['+1 Intelligence or Wisdom.', '- You can read the lips of a creature whose mouth you see, if you know its language.', '- +5 to passive Perception and passive Investigation.'],
        ['+1 к Интеллекту или Мудрости.', '- Читаете по губам, если видите рот существа и знаете его язык.', '- +5 к пассивным Внимательности и Анализу.']],
    'polearm-master': [
        ['- When you take the Attack action with only a glaive, halberd, quarterstaff or spear, you can attack with the other end as a bonus action: 1d4 bludgeoning damage, with the same ability modifier.', '- While you wield a glaive, halberd, pike, quarterstaff or spear, creatures provoke an opportunity attack from you when they enter your reach.'],
        ['- Действием Атака только глефой, алебардой, боевым посохом или копьём можно бонусным действием ударить другим концом: 1к4 дробящего урона с тем же модификатором.', '- Пока вы держите глефу, алебарду, пику, боевой посох или копьё, существа провоцируют вашу атаку, входя в вашу досягаемость.']],
    'resilient': [
        ['Choose one ability.', '- +1 to it.', '- Proficiency in saving throws with it.'],
        ['Выберите одну характеристику.', '- +1 к ней.', '- Владение спасбросками этой характеристики.']],
    'ritual-caster': [
        ['Requires Intelligence or Wisdom 13.', 'Choose bard, cleric, druid, sorcerer, warlock or wizard. You get a ritual book with two 1st-level ritual spells of that class and can cast them only as rituals.', 'You can copy a ritual you find into the book if it is on that class\'s list and its level is no higher than half your level, rounded up. It takes 2 hours and 50 gp per spell level.'],
        ['Нужен Интеллект или Мудрость 13.', 'Выберите класс: бард, жрец, друид, чародей, колдун или волшебник. Вы получаете книгу с двумя ритуалами 1-го уровня этого класса и творите их только как ритуалы.', 'Найденный ритуал можно переписать в книгу, если он есть в списке этого класса и его уровень не выше половины вашего (с округлением вверх). Нужно 2 часа и 50 зм за каждый уровень заклинания.']],
    'savage-attacker': [
        ['Once per turn, when you roll damage for a melee weapon attack, you can reroll the weapon\'s damage dice and use either total.'],
        ['Раз в ход, бросая урон атаки оружием ближнего боя, можно перебросить кости урона оружия и взять любой из двух результатов.']],
    'sentinel': [
        ['- A creature you hit with an opportunity attack has speed 0 for the rest of the turn.', '- Creatures provoke your opportunity attacks even if they Disengage.', '- When a creature within 5 ft attacks someone other than you (who does not have this feat), you can use your reaction to make a melee weapon attack against it.'],
        ['- Если вы попали провоцированной атакой, скорость существа становится 0 до конца хода.', '- Существа провоцируют ваши атаки, даже если используют Отход.', '- Когда существо в пределах 5 фт атакует не вас (и у цели нет этой черты), реакцией можно атаковать его оружием ближнего боя.']],
    'sharpshooter': [
        ['- Long range gives no disadvantage to your ranged weapon attacks.', '- Your ranged weapon attacks ignore half and three-quarters cover.', '- Before an attack with a ranged weapon you are proficient with, you can take -5 to the attack roll. If it hits, it deals +10 damage.'],
        ['- Дальняя дистанция не даёт помехи на атаки дальнобойным оружием.', '- Такие атаки игнорируют укрытие на половину и на три четверти.', '- Перед атакой дальнобойным оружием, которым владеете, можно взять −5 к броску атаки. При попадании урон +10.']],
    'shield-master': [
        ['While you hold a shield:', '- after taking the Attack action, you can shove a creature within 5 ft with the shield as a bonus action;', '- if you are not incapacitated, add the shield\'s AC bonus to Dexterity saves against effects that target only you;', '- when a Dexterity save would halve the damage, you can use your reaction to take none on a success.'],
        ['Пока вы держите щит:', '- после действия Атака можно бонусным действием толкнуть щитом существо в пределах 5 фт;', '- если вы дееспособны, добавляйте бонус КБ щита к спасброскам Ловкости против эффектов, направленных только на вас;', '- когда успешный спасбросок Ловкости даёт половину урона, реакцией можно не получить урона совсем.']],
    'skilled': [
        ['Proficiency in any three skills or tools, in any combination.'],
        ['Владение тремя любыми навыками или инструментами в любом сочетании.']],
    'skulker': [
        ['Requires Dexterity 13.', '- You can try to hide when you are only lightly obscured.', '- Missing with a ranged weapon attack while hidden does not reveal you.', '- Dim light gives you no disadvantage on sight-based Perception checks.'],
        ['Нужна Ловкость 13.', '- Можете прятаться, даже если вы лишь слабо заслонены.', '- Промах дальнобойной атакой из укрытия не выдаёт вашу позицию.', '- Тусклый свет не даёт помехи на проверки Внимательности, основанные на зрении.']],
    'spell-sniper': [
        ['Requires the ability to cast a spell.', '- The range of your spells that need an attack roll is doubled.', '- Your ranged spell attacks ignore half and three-quarters cover.', '- You learn one cantrip that needs an attack roll from the bard, cleric, druid, sorcerer, warlock or wizard list; its ability is that class\'s.'],
        ['Нужно умение творить заклинания.', '- Дистанция ваших заклинаний с броском атаки удваивается.', '- Дальнобойные атаки заклинаниями игнорируют укрытие на половину и на три четверти.', '- Выучиваете один заговор с броском атаки из списка барда, жреца, друида, чародея, колдуна или волшебника; характеристика — от этого класса.']],
    'tavern-brawler': [
        ['+1 Strength or Constitution.', '- Proficiency with improvised weapons.', '- Your unarmed strike deals d4 damage.', '- When you hit with an unarmed strike or improvised weapon on your turn, you can try to grapple the target as a bonus action.'],
        ['+1 к Силе или Телосложению.', '- Владение импровизированным оружием.', '- Безоружный удар наносит 1к4 урона.', '- Попав в свой ход безоружным ударом или импровизированным оружием, бонусным действием можно попытаться схватить цель.']],
    'tough': [
        ['Your hit point maximum increases by twice your level when you take the feat, and by 2 more with every level after that.'],
        ['При взятии черты максимум хитов растёт на удвоенный уровень, а с каждым следующим уровнем — ещё на 2.']],
    'war-caster': [
        ['Requires the ability to cast a spell.', '- Advantage on Constitution saves to keep concentration when you take damage.', '- You can perform somatic components with weapons or a shield in your hands.', '- As an opportunity attack you can cast a spell at the creature instead. It must have a casting time of 1 action and target only that creature.'],
        ['Нужно умение творить заклинания.', '- Преимущество на спасброски Телосложения для поддержания концентрации при получении урона.', '- Можете выполнять жесты (соматические компоненты), держа в руках оружие или щит.', '- Вместо провоцированной атаки можно наложить на существо заклинание со временем накладывания 1 действие, нацеленное только на него.']],
    'weapon-master': [
        ['- +1 Strength or Dexterity.', '- Proficiency with four weapons of your choice, simple or martial.'],
        ['- +1 к Силе или Ловкости.', '- Владение четырьмя видами оружия на выбор, простого или воинского.']],

    // Xanathar's Guide: racial feats.
    'bountiful-luck': [
        ['Halfling.', 'When an ally you can see within 30 ft rolls a 1 on a d20 for an attack, check or save, you can use your reaction to let them reroll it; they must use the new roll.', 'You then cannot use your Lucky racial trait until the end of your next turn.'],
        ['Полурослик.', 'Когда видимый вам союзник в пределах 30 фт выбрасывает 1 на к20 при атаке, проверке или спасброске, реакцией можно дать ему перебросить; он обязан взять новый результат.', 'После этого ваша расовая черта «Везучий» недоступна до конца вашего следующего хода.']],
    'second-chance': [
        ['Halfling.', '- +1 Dexterity, Constitution or Charisma.', '- When a creature you can see hits you, you can use your reaction to make it reroll the attack. You cannot do this again until you roll initiative or finish a short or long rest.'],
        ['Полурослик.', '- +1 к Ловкости, Телосложению или Харизме.', '- Когда видимое вам существо попадает по вам, реакцией заставьте его перебросить атаку. Повторно — после нового броска инициативы или короткого/длительного отдыха.']],
    'prodigy': [
        ['Half-elf, half-orc or human.', '- One skill, one tool and one language of your choice.', '- Expertise (double proficiency bonus) in one skill you are proficient in.'],
        ['Полуэльф, полуорк или человек.', '- Один навык, один инструмент и один язык на выбор.', '- Компетентность (удвоенный бонус мастерства) в одном навыке, которым владеете.']],
    'drow-high-magic': [
        ['Drow.', '- Cast detect magic at will, without a spell slot.', '- Cast levitate and dispel magic once each per long rest, without a slot.', 'Charisma is the spellcasting ability.'],
        ['Дроу.', '- «Обнаружение магии» без ограничений и без ячеек.', '- «Левитация» и «Рассеивание магии» по разу за длительный отдых без ячеек.', 'Заклинательная характеристика — Харизма.']],
    'dwarven-fortitude': [
        ['Dwarf.', '- +1 Constitution.', '- When you take the Dodge action, you can spend one Hit Die: roll it, add your Constitution modifier and regain that many hit points (at least 1).'],
        ['Дварф.', '- +1 к Телосложению.', '- Совершая Уклонение, можно потратить одну кость хитов: бросьте её, добавьте модификатор Телосложения и восстановите столько хитов (минимум 1).']],
    'dragon-fear': [
        ['Dragonborn.', '+1 Strength, Constitution or Charisma.', 'Instead of using your breath weapon, you can spend its use on a roar. Creatures of your choice within 30 ft must make a Wisdom save (DC 8 + proficiency bonus + Charisma modifier) or be frightened of you for 1 minute. A creature repeats the save after taking damage, ending the effect on a success.'],
        ['Драконорождённый.', '+1 к Силе, Телосложению или Харизме.', 'Вместо дыхания можно потратить его использование на рёв. Выбранные вами существа в пределах 30 фт делают спасбросок Мудрости (Сл 8 + бонус мастерства + модификатор Харизмы), иначе испуганы вами на 1 минуту. Получив урон, существо повторяет спасбросок и при успехе перестаёт бояться.']],
    'dragon-hide': [
        ['Dragonborn.', '- +1 Strength, Constitution or Charisma.', '- Without armor your AC is 13 + Dexterity modifier; a shield still counts.', '- Your claws make unarmed strikes dealing 1d4 + Strength modifier slashing damage.'],
        ['Драконорождённый.', '- +1 к Силе, Телосложению или Харизме.', '- Без доспехов КБ = 13 + модификатор Ловкости; щит тоже учитывается.', '- Когти: безоружный удар наносит 1к4 + модификатор Силы рубящего урона.']],
    'infernal-constitution': [
        ['Tiefling.', '- +1 Constitution.', '- Resistance to cold and poison damage.', '- Advantage on saving throws against being poisoned.'],
        ['Тифлинг.', '- +1 к Телосложению.', '- Сопротивление урону холодом и ядом.', '- Преимущество на спасброски от состояния «отравленный».']],
    'fade-away': [
        ['Gnome.', '+1 Dexterity or Intelligence.', 'Right after you take damage, you can use your reaction to turn invisible until the end of your next turn, or until you attack, deal damage or force a saving throw. Once per short or long rest.'],
        ['Гном.', '+1 к Ловкости или Интеллекту.', 'Сразу после получения урона реакцией можно стать невидимым до конца своего следующего хода или пока не атакуете, не нанесёте урон или не заставите сделать спасбросок. Раз за короткий или длительный отдых.']],
    'wood-elf-magic': [
        ['Wood elf.', '- You learn one druid cantrip.', '- Cast longstrider and pass without trace once each per long rest, without a slot.', 'Wisdom is the spellcasting ability.'],
        ['Лесной эльф.', '- Выучиваете один заговор друида.', '- «Скороход» и «Бесследное передвижение» по разу за длительный отдых без ячеек.', 'Заклинательная характеристика — Мудрость.']],
    'squat-nimbleness': [
        ['Dwarf or a Small race.', '- +1 Strength or Dexterity.', '- +5 ft speed.', '- Proficiency in Acrobatics or Athletics.', '- Advantage on Acrobatics or Athletics checks to escape a grapple.'],
        ['Дварф или раса маленького размера.', '- +1 к Силе или Ловкости.', '- Скорость +5 фт.', '- Владение Акробатикой или Атлетикой.', '- Преимущество на проверки Акробатики или Атлетики, чтобы вырваться из захвата.']],
    'orcish-fury': [
        ['Half-orc.', '- +1 Strength or Constitution.', '- When you hit with a simple or martial weapon, you can roll one of its damage dice once more and add it. Once per short or long rest.', '- Right after you use Relentless Endurance, you can use your reaction to make one weapon attack.'],
        ['Полуорк.', '- +1 к Силе или Телосложению.', '- Попав простым или воинским оружием, можно бросить ещё одну его кость урона и добавить к урону. Раз за короткий или длительный отдых.', '- Сразу после «Непоколебимой стойкости» реакцией можно один раз атаковать оружием.']],
    'flames-of-phlegethos': [
        ['Tiefling.', '+1 Intelligence or Charisma.', '- When you roll fire damage for a spell, reroll any 1s and use the new rolls.', '- When you cast a spell that deals fire damage, flames surround you until the end of your next turn: they shed bright light 30 ft and dim light 30 ft more, and a creature within 5 ft that hits you in melee takes 1d4 fire damage.'],
        ['Тифлинг.', '+1 к Интеллекту или Харизме.', '- Бросая урон огнём от заклинания, перебрасывайте 1 и берите новый результат.', '- Наложив заклинание с уроном огнём, вы окутаны пламенем до конца следующего хода: яркий свет 30 фт и тусклый ещё 30 фт, а попавший по вам в ближнем бою из пределов 5 фт получает 1к4 урона огнём.']],
    'fey-teleportation': [
        ['High elf.', '- +1 Intelligence or Charisma.', '- You speak, read and write Sylvan.', '- You learn misty step and can cast it once per short or long rest without a slot. Intelligence is the spellcasting ability.'],
        ['Высший эльф.', '- +1 к Интеллекту или Харизме.', '- Говорите, читаете и пишете на языке сильван.', '- Выучиваете «Туманный шаг» и накладываете его без ячейки раз за короткий или длительный отдых. Характеристика — Интеллект.']],
    'elven-accuracy': [
        ['Elf or half-elf.', '- +1 Dexterity, Intelligence, Wisdom or Charisma.', '- When you have advantage on an attack roll that uses one of those four abilities, you can reroll one of the dice once.'],
        ['Эльф или полуэльф.', '- +1 к Ловкости, Интеллекту, Мудрости или Харизме.', '- Если у вас преимущество на атаку с одной из этих четырёх характеристик, можно один раз перебросить одну из костей.']]
};
