export const CLASS_FEATURES = {
    "barbarian": {
        "features": [
            {
                "index": "barbarian-rage",
                "name": "Rage",
                "description": [
                    "You can imbue yourself with a primal power called Rage, a force that grants you extraordinary might and resilience. You can enter it as a Bonus Action if you aren't wearing Heavy armor.",
                    "You can enter your Rage the number of times shown for your Barbarian level in the Rages column of the Barbarian Features table. You regain one expended use when you finish a Short Rest, and you regain all expended uses when you finish a Long Rest.",
                    "While active, your Rage follows the rules below.",
                    "**Damage Resistance.** You have Resistance to Bludgeoning, Piercing, and Slashing damage.",
                    "**Rage Damage.** When you make an attack using Strength-with either a weapon or an Unarmed Strike-and deal damage to the target, you gain a bonus to the damage that increases as you gain levels as a Barbarian, as shown in the Rage Damage column of the Barbarian Features table.",
                    "**Strength Advantage.** You have Advantage on Strength checks and Strength saving throws.",
                    "**No Concentration or Spells.** You can't maintain Concentration, and you can't cast spells.",
                    "**Duration.** The Rage lasts until the end of your next turn, and it ends early if you don Heavy armor or have the Incapacitated condition. If your Rage is still active on your next turn, you can extend the Rage for another round by doing one of the following:",
                    "- Make an attack roll against an enemy.",
                    "- Force an enemy to make a saving throw.",
                    "- Take a Bonus Action to extend your Rage.",
                    "Each time the Rage is extended, it lasts until the end of your next turn. You can maintain a Rage for up to 10 minutes."
                ]
            },
            {
                "index": "barbarian-unarmored-defense",
                "name": "Unarmored Defense",
                "description": [
                    "While you aren't wearing any armor, your base Armor Class equals 10 plus your Dexterity and Constitution modifiers. You can use a Shield and still gain this benefit."
                ]
            },
            {
                "index": "barbarian-weapon-mastery",
                "name": "Weapon Mastery",
                "description": [
                    "Your training with weapons allows you to use the mastery properties of two kinds of Simple or Martial Melee weapons of your choice, such as Greataxes and Handaxes. Whenever you finish a Long Rest, you can practice weapon drills and change one of those weapon choices.",
                    "When you reach certain Barbarian levels, you gain the ability to use the mastery properties of more kinds of weapons, as shown in the Weapon Mastery column of the Barbarian Features table."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "path-of-the-berserker",
                "name": "Path of the Berserker",
                "summary": "Channel Rage into Violent Fury",
                "description": [
                    "Barbarians who walk the Path of the Berserker direct their Rage primarily toward violence. Their path is one of untrammeled fury, and they thrill in the chaos of battle as they allow their Rage to seize and empower them."
                ]
            }
        ]
    },
    "bard": {
        "features": [
            {
                "index": "bard-bardic-inspiration",
                "name": "Bardic Inspiration",
                "description": [
                    "You can supernaturally inspire others through words, music, or dance. This inspiration is represented by your Bardic Inspiration die, which is a d6.",
                    "Using Bardic Inspiration. As a Bonus Action, you can inspire another creature within 60 feet of yourself who can see or hear you. That creature gains",
                    "one of your Bardic Inspiration dice. A creature can have only one Bardic Inspiration die at a time.",
                    "Once within the next hour when the creature fails a D20 Test, the creature can roll the Bardic Inspiration die and add the number rolled to the d20, potentially turning the failure into a success. A Bardic Inspiration die is expended when it's rolled.",
                    "Number of Uses. You can confer a Bardic Inspiration die a number of times equal to your Charisma modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
                    "At Higher Levels. Your Bardic Inspiration die changes when you reach certain Bard levels, as shown in the Bardic Die column of the Bard Features table. The die becomes a d8 at level 5, a d10 at level 10, and a d12 at level 15."
                ]
            },
            {
                "index": "bard-spellcasting",
                "name": "Spellcasting",
                "description": [
                    "You have learned to cast spells through your bardic arts. See \"Spells\" for the rules on spellcasting. The information below details how you use those rules with Bard spells, which appear in the Bard spell list later in the class's description.",
                    "Cantrips. You know two cantrips of your choice from the Bard spell list. Dancing Lights and Vicious Mockery are recommended.",
                    "Whenever you gain a Bard level, you can replace one of your cantrips with another cantrip of your choice from the Bard spell list.",
                    "When you reach Bard levels 4 and 10, you learn another cantrip of your choice from the Bard spell list, as shown in the Cantrips column of the Bard Features table.",
                    "Spell Slots. The Bard Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest.",
                    "Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose four level 1 spells from the Bard spell list. Charm Person, Color Spray, Dissonant Whispers, and Healing Word are recommended.",
                    "The number of spells on your list increases as you gain Bard levels, as shown in the Prepared Spells column of the Bard Features table. Whenever that number increases, choose additional spells from the Bard spell list until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which you have spell slots.",
                    "For example, if you're a level 3 Bard, your list of",
                    "prepared spells can include six spells of levels 1 and 2 in any combination.",
                    "If another Bard feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Bard spells for you.",
                    "Changing Your Prepared Spells. Whenever you gain a Bard level, you can replace one spell on your list with another Bard spell for which you have spell slots.",
                    "Spellcasting Ability. Charisma is your spellcasting ability for your Bard spells.",
                    "Spellcasting Focus. You can use a Musical Instrument as a Spellcasting Focus for your Bard spells."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "college-of-lore",
                "name": "College of Lore",
                "summary": "Plumb the Depths of Magical Knowledge",
                "description": [
                    "Bards of the College of Lore collect spells and secrets from diverse sources, such as scholarly tomes, mystical rites, and peasant tales. The college's members gather in libraries and universities to share their lore with one another. They also meet at festivals or affairs of state, where they can expose corruption, unravel lies, and poke fun at self-important figures of authority."
                ]
            }
        ]
    },
    "cleric": {
        "features": [
            {
                "index": "cleric-divine-order",
                "name": "Divine Order",
                "description": [
                    "You have dedicated yourself to one of the following sacred roles of your choice.",
                    "Protector. Trained for battle, you gain proficiency with Martial weapons and training with Heavy armor.",
                    "Thaumaturge. You know one extra cantrip from the Cleric spell list. In addition, your mystical connection to the divine gives you a bonus to your Intelligence (Arcana or Religion) checks. The bonus equals your Wisdom modifier (minimum of +1)."
                ]
            },
            {
                "index": "cleric-spellcasting",
                "name": "Spellcasting",
                "description": [
                    "You have learned to cast spells through prayer and meditation. See \"Spells\" for the rules on spellcasting. The information below details how you use those rules with Cleric spells, which appear on the Cleric spell list later in the class's description.",
                    "Cantrips. You know three cantrips of your choice from the Cleric spell list. Guidance, Sacred Flame, and Thaumaturgy are recommended.",
                    "Whenever you gain a Cleric level, you can replace one of your cantrips with another cantrip of your choice from the Cleric spell list.",
                    "When you reach Cleric levels 4 and 10, you learn another cantrip of your choice from the Cleric spell list, as shown in the Cantrips column of the Cleric Features table.",
                    "Spell Slots. The Cleric Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest.",
                    "Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose four level 1 spells from the Cleric spell list. Bless, Cure Wounds, Guiding Bolt, and Shield of Faith are recommended.",
                    "The number of spells on your list increases as you gain Cleric levels, as shown in the Prepared Spells column of the Cleric Features table. Whenever that number increases, choose additional spells from the Cleric spell list until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which you have spell slots. For example, if you're a level 3 Cleric, your list of prepared spells can include six spells of levels 1 and 2 in any combination.",
                    "If another Cleric feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Cleric spells for you.",
                    "Changing Your Prepared Spells. Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells there with other Cleric spells for which you have spell slots.",
                    "Spellcasting Ability. Wisdom is your spellcasting ability for your Cleric spells.",
                    "Spellcasting Focus. You can use a Holy Symbol as a Spellcasting Focus for your Cleric spells."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "life-domain",
                "name": "Life Domain",
                "summary": "Soothe the Hurts of the World",
                "description": [
                    "The Life Domain focuses on the positive energy that helps sustain all life in the multiverse. Clerics who tap into this domain are masters of healing, using that life force to cure many hurts.",
                    "Existence itself relies on the positive energy associated with this domain, so a Cleric of almost any religious tradition might choose it. This domain is particularly associated with agricultural deities, gods of healing or endurance, and gods of home and community. Religious orders of healing also seek the magic of this domain."
                ]
            }
        ]
    },
    "druid": {
        "features": [
            {
                "index": "druid-druidic",
                "name": "Druidic",
                "description": [
                    "You know Druidic, the secret language of Druids. While learning this ancient tongue, you also unlocked the magic of communicating with animals; you always have the Speak with Animals spell prepared.",
                    "You can use Druidic to leave hidden messages. You and others who know Druidic automatically spot such a message. Others spot the message's presence with a successful DC 15 Intelligence (Investigation) check but can't decipher it without magic."
                ]
            },
            {
                "index": "druid-primal-order",
                "name": "Primal Order",
                "description": [
                    "You have dedicated yourself to one of the following sacred roles of your choice.",
                    "Magician. You know one extra cantrip from the Druid spell list. In addition, your mystical connection to nature gives you a bonus to your Intelligence (Arcana or Nature) checks. The bonus equals your Wisdom modifier (minimum bonus of +1).",
                    "Warden. Trained for battle, you gain proficiency with Martial weapons and training with Medium armor."
                ]
            },
            {
                "index": "druid-spellcasting",
                "name": "Spellcasting",
                "description": [
                    "You have learned to cast spells through studying the mystical forces of nature. See \"Spells\" for the rules on spellcasting. The information below details how you use those rules with Druid spells, which appear on the Druid spell list later in the class's description.",
                    "Cantrips. You know two cantrips of your choice from the Druid spell list. Druidcraft and Produce Flame are recommended.",
                    "Whenever you gain a Druid level, you can replace one of your cantrips with another cantrip of your choice from the Druid spell list.",
                    "When you reach Druid levels 4 and 10, you learn another cantrip of your choice from the Druid spell list, as shown in the Cantrips column of the Druid Features table.",
                    "Spell Slots. The Druid Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest.",
                    "Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose four level 1 spells from the Druid spell list. Animal Friendship, Cure Wounds, Faerie Fire, and Thunderwave are recommended.",
                    "The number of spells on your list increases as you gain Druid levels, as shown in the Prepared Spells column of the Druid Features table. Whenever that number increases, choose additional spells from the Druid spell list until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which you have spell slots. For example, if you're a level 3 Druid, your list of prepared spells can include six spells of levels 1 and 2 in any combination.",
                    "If another Druid feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Druid spells for you.",
                    "Changing Your Prepared Spells. Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells with other Druid spells for which you have spell slots.",
                    "Spellcasting Ability. Wisdom is your spellcasting ability for your Druid spells.",
                    "Spellcasting Focus. You can use a Druidic Focus as a Spellcasting Focus for your Druid spells."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "circle-of-the-land",
                "name": "Circle of the Land",
                "summary": "Celebrate Connection to the Natural World",
                "description": [
                    "The Circle of the Land comprises mystics and sages who safeguard ancient knowledge and rites. These Druids meet within sacred circles of trees or standing stones to whisper primal secrets in Druidic. The circle's wisest members preside as the chief priests of their communities."
                ]
            }
        ]
    },
    "fighter": {
        "features": [
            {
                "index": "fighter-fighting-style",
                "name": "Fighting Style",
                "description": [
                    "You have honed your martial prowess and gain a Fighting Style feat of your choice (see \"Feats\"). Defense is recommended.",
                    "Whenever you gain a Fighter level, you can replace the feat you chose with a different Fighting Style feat."
                ]
            },
            {
                "index": "fighter-second-wind",
                "name": "Second Wind",
                "description": [
                    "You have a limited well of physical and mental stamina that you can draw on. As a Bonus Action, you can use it to regain Hit Points equal to 1d10 plus your Fighter level.",
                    "You can use this feature twice. You regain one expended use when you finish a Short Rest, and you regain all expended uses when you finish a Long Rest.",
                    "When you reach certain Fighter levels, you gain more uses of this feature, as shown in the Second Wind column of the Fighter Features table."
                ]
            },
            {
                "index": "fighter-weapon-mastery",
                "name": "Weapon Mastery",
                "description": [
                    "Your training with weapons allows you to use the mastery properties of three kinds of Simple or Martial weapons of your choice. Whenever you finish",
                    "a Long Rest, you can practice weapon drills and change one of those weapon choices.",
                    "When you reach certain Fighter levels, you gain the ability to use the mastery properties of more kinds of weapons, as shown in the Weapon Mastery column of the Fighter Features table."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "champion",
                "name": "Champion",
                "summary": "Pursue Physical Excellence in Combat",
                "description": [
                    "A Champion focuses on the development of martial prowess in a relentless pursuit of victory. Champions combine rigorous training with physical excellence to deal devastating blows, withstand peril, and garner glory. Whether in athletic contests or bloody battle, Champions strive for the crown of the victor."
                ]
            }
        ]
    },
    "monk": {
        "features": [
            {
                "index": "monk-martial-arts",
                "name": "Martial Arts",
                "description": [
                    "Your practice of martial arts gives you mastery of combat styles that use your Unarmed Strike and Monk weapons, which are the following:",
                    "• Simple Melee weapons",
                    "• Martial Melee weapons that have the Light property",
                    "You gain the following benefits while you are unarmed or wielding only Monk weapons and you aren't wearing armor or wielding a Shield.",
                    "Bonus Unarmed Strike. You can make an Unarmed Strike as a Bonus Action.",
                    "Martial Arts Die. You can roll 1d6 in place of the normal damage of your Unarmed Strike or Monk weapons. This die changes as you gain Monk levels, as shown in the Martial Arts column of the Monk Features table.",
                    "Dexterous Attacks. You can use your Dexterity modifier instead of your Strength modifier for the attack and damage rolls of your Unarmed Strikes and Monk weapons. In addition, when you use the Grapple or Shove option of your Unarmed Strike, you can use your Dexterity modifier instead of your Strength modifier to determine the save DC."
                ]
            },
            {
                "index": "monk-unarmored-defense",
                "name": "Unarmored Defense",
                "description": [
                    "While you aren't wearing armor or wielding a Shield, your base Armor Class equals 10 plus your Dexterity and Wisdom modifiers."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "warrior-of-the-open-hand",
                "name": "Warrior of the Open Hand",
                "summary": "Master Unarmed Combat Techniques",
                "description": [
                    "Warriors of the Open Hand are masters of unarmed combat. They learn techniques to push and trip their opponents and manipulate their own energy to protect themselves from harm."
                ]
            }
        ]
    },
    "paladin": {
        "features": [
            {
                "index": "paladin-lay-on-hands",
                "name": "Lay On Hands",
                "description": [
                    "Your blessed touch can heal wounds. You have a pool of healing power that replenishes when you finish a Long Rest. With that pool, you can restore a total number of Hit Points equal to five times your Paladin level.",
                    "As a Bonus Action, you can touch a creature (which could be yourself) and draw power from the pool of healing to restore a number of Hit Points to that creature, up to the maximum amount remaining in the pool.",
                    "You can also expend 5 Hit Points from the pool of healing power to remove the Poisoned condition from the creature; those points don't also restore Hit Points to the creature."
                ]
            },
            {
                "index": "paladin-spellcasting",
                "name": "Spellcasting",
                "description": [
                    "You have learned to cast spells through prayer and meditation. See \"Spells\" for the rules on spellcasting. The information below details how you use those rules with Paladin spells, which appear in the Paladin spell list later in the class's description.",
                    "Spell Slots. The Paladin Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest.",
                    "Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Paladin spells. Heroism and Searing Smite are recommended.",
                    "The number of spells on your list increases as you gain Paladin levels, as shown in the Prepared Spells column of the Paladin Features table. Whenever that number increases, choose additional Paladin spells until the number of spells on your list matches the number in the Paladin Features table. The chosen spells must be of a level for which you have spell slots. For example, if you're a level 5 Paladin, your list of prepared spells can include six Paladin spells of level 1 or 2 in any combination.",
                    "If another Paladin feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Paladin spells for you.",
                    "Changing Your Prepared Spells. Whenever you finish a Long Rest, you can replace one spell on your list with another Paladin spell for which you have spell slots.",
                    "Spellcasting Ability. Charisma is your spellcasting ability for your Paladin spells.",
                    "Spellcasting Focus. You can use a Holy Symbol as a Spellcasting Focus for your Paladin spells."
                ]
            },
            {
                "index": "paladin-weapon-mastery",
                "name": "Weapon Mastery",
                "description": [
                    "Your training with weapons allows you to use the mastery properties of two kinds of weapons of your choice with which you have proficiency, such as Longswords and Javelins.",
                    "Whenever you finish a Long Rest, you can change the kinds of weapons you chose. For example, you could switch to using the mastery properties of Halberds and Flails."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "oath-of-devotion",
                "name": "Oath of Devotion",
                "summary": "Uphold the Ideals of Justice and Order",
                "description": [
                    "The Oath of Devotion binds Paladins to the ideals of justice and order. These Paladins meet the archetype of the knight in shining armor. They hold themselves to the highest standards of conduct, and some-for better or worse-hold the rest of the world to the same standards.",
                    "Many who swear this oath are devoted to gods of law and good and use their gods' tenets as the",
                    "measure of personal devotion. Others hold angels as their ideals and incorporate images of angelic wings into their helmets or coats of arms.",
                    "These paladins share the following tenets:",
                    "- Let your word be your promise.",
                    "- Protect the weak and never fear to act.",
                    "- Let your honorable deeds be an example."
                ]
            }
        ]
    },
    "ranger": {
        "features": [
            {
                "index": "ranger-favored-enemy",
                "name": "Favored Enemy",
                "description": [
                    "You always have the Hunter's Mark spell prepared. You can cast it twice without expending a spell slot, and you regain all expended uses of this ability when you finish a Long Rest.",
                    "The number of times you can cast the spell without a spell slot increases when you reach certain Ranger levels, as shown in the Favored Enemy column of the Ranger Features table."
                ]
            },
            {
                "index": "ranger-spellcasting",
                "name": "Spellcasting",
                "description": [
                    "You have learned to channel the magical essence of nature to cast spells. See \"Spells\" for the rules on spellcasting. The information below details how you use those rules with Ranger spells, which appear in the Ranger spell list later in the class's description.",
                    "Spell Slots. The Ranger Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest.",
                    "Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1",
                    "Ranger spells. Cure Wounds and Ensnaring Strike are recommended.",
                    "The number of spells on your list increases as you gain Ranger levels, as shown in the Prepared Spells column of the Ranger Features table. Whenever that number increases, choose additional Ranger spells until the number of spells on your list matches the number in the Ranger Features table. The chosen spells must be of a level for which you have spell slots. For example, if you're a level 5 Ranger, your list of prepared spells can include six Ranger spells of level 1 or 2 in any combination.",
                    "If another Ranger feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Ranger spells for you.",
                    "Changing Your Prepared Spells. Whenever you finish a Long Rest, you can replace one spell on your list with another Ranger spell for which you have spell slots.",
                    "Spellcasting Ability. Wisdom is your spellcasting ability for your Ranger spells.",
                    "Spellcasting Focus. You can use a Druidic Focus as a Spellcasting Focus for your Ranger spells."
                ]
            },
            {
                "index": "ranger-weapon-mastery",
                "name": "Weapon Mastery",
                "description": [
                    "Your training with weapons allows you to use the mastery properties of two kinds of weapons of your choice with which you have proficiency, such as Longbows and Shortswords.",
                    "Whenever you finish a Long Rest, you can change the kinds of weapons you chose. For example, you could switch to using the mastery properties of Scimitars and Longswords."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "hunter",
                "name": "Hunter",
                "summary": "Protect Nature and People from Destruction",
                "description": [
                    "You stalk prey in the wilds and elsewhere, using your abilities as a Hunter to protect nature and people everywhere from forces that would destroy them."
                ]
            }
        ]
    },
    "rogue": {
        "features": [
            {
                "index": "rogue-expertise",
                "name": "Expertise",
                "description": [
                    "You gain Expertise in two of your skill proficiencies of your choice. Sleight of Hand and Stealth are recommended if you have proficiency in them.",
                    "At Rogue level 6, you gain Expertise in two more of your skill proficiencies of your choice."
                ]
            },
            {
                "index": "rogue-sneak-attack",
                "name": "Sneak Attack",
                "description": [
                    "You know how to strike subtly and exploit a foe's distraction. Once per turn, you can deal an extra 1d6 damage to one creature you hit with an attack roll if you have Advantage on the roll and the attack uses a Finesse or a Ranged weapon. The extra damage's type is the same as the weapon's type.",
                    "You don't need Advantage on the attack roll if at least one of your allies is within 5 feet of the target, the ally doesn't have the Incapacitated condition, and you don't have Disadvantage on the attack roll.",
                    "The extra damage increases as you gain Rogue levels, as shown in the Sneak Attack column of the Rogue Features table."
                ]
            },
            {
                "index": "rogue-thieves-cant",
                "name": "Thieves' Cant",
                "description": [
                    "You picked up various languages in the communities where you plied your roguish talents. You know Thieves' Cant and one other language of your choice, which you choose from the language tables in \"Character Creation.\""
                ]
            },
            {
                "index": "rogue-weapon-mastery",
                "name": "Weapon Mastery",
                "description": [
                    "Your training with weapons allows you to use the mastery properties of two kinds of weapons of your choice with which you have proficiency, such as Daggers and Shortbows.",
                    "Whenever you finish a Long Rest, you can change the kinds of weapons you chose. For example, you could switch to using the mastery properties of Scimitars and Shortswords."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "thief",
                "name": "Thief",
                "summary": "Hunt for Treasure as a Classic Adventurer",
                "description": [
                    "A mix of burglar, treasure hunter, and explorer, you are the epitome of an adventurer. In addition to improving your agility and stealth, you gain abilities useful for delving into ruins and getting maximum benefit from the magic items you find there."
                ]
            }
        ]
    },
    "sorcerer": {
        "features": [
            {
                "index": "sorcerer-innate-sorcery",
                "name": "Innate Sorcery",
                "description": [
                    "An event in your past left an indelible mark on you, infusing you with simmering magic. As a Bonus Action, you can unleash that magic for 1 minute, during which you gain the following benefits: - The spell save DC of your Sorcerer spells increases by 1.",
                    "- You have Advantage on the attack rolls of Sorcerer spells you cast.",
                    "You can use this feature twice, and you regain all expended uses of it when you finish a Long Rest."
                ]
            },
            {
                "index": "sorcerer-spellcasting",
                "name": "Spellcasting",
                "description": [
                    "Drawing from your innate magic, you can cast spells. See \"Spells\" for the rules on spellcasting. The information below details how you use those rules with Sorcerer spells, which appear in the Sorcerer spell list later in the class’s description.",
                    "Cantrips. You know four Sorcerer cantrips of your choice. Light, Prestidigitation, Shocking Grasp, and Sorcerous Burst are recommended. Whenever you gain a Sorcerer level, you can replace one of your cantrips from this feature with another Sorcerer cantrip of your choice.",
                    "When you reach Sorcerer levels 4 and 10, you learn another Sorcerer cantrip of your choice, as shown in the Cantrips column of the Sorcerer Features table.",
                    "Spell Slots. The Sorcerer Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest.",
                    "Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Sorcerer spells. Burning Hands and Detect Magic are recommended.",
                    "The number of spells on your list increases as you gain Sorcerer levels, as shown in the Prepared Spells column of the Sorcerer Features table. Whenever that number increases, choose additional Sorcerer spells until the number of spells on your list matches the number in the Sorcerer Features table. The chosen spells must be of a level for which you have spell slots. For example, if you’re a level 3 Sorcerer, your list of prepared spells can include six Sorcerer spells of level 1 or 2 in any combination.",
                    "If another Sorcerer feature gives you spells that you always have prepared, those spells don’t count against the number of spells you can prepare with this feature, but those spells otherwise count as Sorcerer spells for you.",
                    "Changing Your Prepared Spells. Whenever you gain a Sorcerer level, you can replace one spell on your list with another Sorcerer spell for which you have spell slots.",
                    "Spellcasting Ability. Charisma is your spellcasting ability for your Sorcerer spells.",
                    "Spellcasting Focus. You can use an Arcane Focus as a Spellcasting Focus for your Sorcerer spells."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "draconic-sorcery",
                "name": "Draconic Sorcery",
                "summary": "Breathe the Magic of Dragons",
                "description": [
                    "Your innate magic comes from the gift of a dragon. Perhaps an ancient dragon facing death bequeathed some of its magical power to you or your ancestor. You might have absorbed magic from a site infused with dragons' power. Or perhaps you handled a treasure taken from a dragon's hoard that was steeped in draconic power. Or you might have a dragon for an ancestor."
                ]
            }
        ]
    },
    "warlock": {
        "features": [
            {
                "index": "warlock-eldritch-invocations",
                "name": "Eldritch Invocations",
                "description": [
                    "You have unearthed Eldritch Invocations, pieces of forbidden knowledge that imbue you with an abiding magical ability or other lessons. You gain one invocation of your choice, such as Pact of the Tome. Invocations are described in the \"Eldritch Invocation Options\" section later in this class's description.",
                    "Prerequisites. If an invocation has a prerequisite, you must meet it to learn that invocation. For example, if an invocation requires you to be a level 5+ Warlock, you can select the invocation once you reach Warlock level 5.",
                    "Replacing and Gaining Invocations. Whenever you gain a Warlock level, you can replace one of your invocations with another one for which you qualify. You can't replace an invocation if it's a prerequisite for another invocation that you have.",
                    "When you gain certain Warlock levels, you gain more invocations of your choice, as shown in the Invocations column of the Warlock Features table.",
                    "You can't pick the same invocation more than once unless its description says otherwise."
                ]
            },
            {
                "index": "warlock-pact-magic",
                "name": "Pact Magic",
                "description": [
                    "Through occult ceremony, you have formed a pact with a mysterious entity to gain magical powers.",
                    "The entity is a voice in the shadows—its identity unclear—but its boon to you is concrete: the ability to cast spells. See \"Spells\" for the rules on spellcasting.",
                    "The information below details how you use those rules with Warlock spells, which appear in the Warlock spell list later in the class's description.",
                    "Cantrips. You know two Warlock cantrips of your choice. Eldritch Blast and Prestidigitation are recommended.",
                    "Whenever you gain a Warlock level, you can replace one of your cantrips from this feature with another Warlock cantrip of your choice.",
                    "When you reach Warlock levels 4 and 10, you learn another Warlock cantrip of your choice, as shown in the Cantrips column of the Warlock Features table.",
                    "Spell Slots. The Warlock Features table shows how many spell slots you have to cast your Warlock spells of levels 1–5. The table also shows the level of those slots, all of which are the same level. You regain all expended Pact Magic spell slots when you finish a Short or Long Rest.",
                    "For example, when you're a level 5 Warlock, you have two level 3 spell slots. To cast the level 1 spell Charm Person, you must spend one of those slots, and you cast it as a level 3 spell.",
                    "Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Warlock spells. Charm Person and Hex are recommended.",
                    "The number of spells on your list increases as you gain Warlock levels, as shown in the Prepared Spells column of the Warlock Features table. Whenever that number increases, choose additional Warlock spells until the number of spells on your list matches the number in the table. The chosen spells must be of a level no higher than what's shown in the table's Slot Level column for your level. When you reach level 6, for example, you learn a new Warlock spell, which can be of levels 1–3.",
                    "If another Warlock feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Warlock spells for you.",
                    "Changing Your Prepared Spells. Whenever you gain a Warlock level, you can replace one spell on your list with another Warlock spell of an eligible level.",
                    "Spellcasting Ability. Charisma is the spellcasting ability for your Warlock spells.",
                    "Spellcasting Focus. You can use an Arcane Focus as a Spellcasting Focus for your Warlock spells."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "fiend-patron",
                "name": "Fiend Patron",
                "summary": "Make a Deal with the Lower Planes",
                "description": [
                    "Your pact draws on the Lower Planes, the realms of perdition. You might forge a bargain with a demon lord, an archdevil, or another fiend that is especially mighty. That patron's aims are evil-the corruption or destruction of all things, ultimately including you-and your path is defined by the extent to which you strive against those aims."
                ]
            }
        ]
    },
    "wizard": {
        "features": [
            {
                "index": "wizard-arcane-recovery",
                "name": "Arcane Recovery",
                "description": [
                    "You can regain some of your magical energy by studying your spellbook. When you finish a Short Rest, you can choose expended spell slots to recover.",
                    "The spell slots can have a combined level equal to no more than half your Wizard level (round up), and none of the slots can be level 6 or higher.",
                    "For example, if you’re a level 4 Wizard, you can recover up to two levels’ worth of spell slots, regaining either one level 2 spell slot or two level 1 spell slots.",
                    "Once you use this feature, you can’t do so again until you finish a Long Rest."
                ]
            },
            {
                "index": "wizard-ritual-adept",
                "name": "Ritual Adept",
                "description": [
                    "You can cast any spell as a Ritual if that spell has the Ritual tag and the spell is in your spellbook. You needn’t have the spell prepared, but you must read from the book to cast a spell in this way."
                ]
            },
            {
                "index": "wizard-spellcasting",
                "name": "Spellcasting",
                "description": [
                    "As a student of arcane magic, you have learned to cast spells. See \"Spells\" for the rules on spellcasting.",
                    "The information below details how you use those rules with Wizard spells, which appear in the Wizard spell list later in the class’s description.",
                    "Cantrips. You know three Wizard cantrips of your choice. Light, Mage Hand, and Ray of Frost are recommended.",
                    "Whenever you finish a Long Rest, you can replace one of your cantrips from this feature with another Wizard cantrip of your choice.",
                    "When you reach Wizard levels 4 and 10, you learn another Wizard cantrip of your choice, as shown in the Cantrips column of the Wizard Features table.",
                    "Spellbook. Your wizardly apprenticeship culminated in the creation of a unique book: your spellbook. It is a Tiny object that weighs 3 pounds, contains 100 pages, and can be read only by you or someone casting Identify. You determine the book’s appearance and materials, such as a gilt-edged tome or a collection of vellum bound with twine.",
                    "The book contains the level 1+ spells you know. It starts with six level 1 Wizard spells of your choice.",
                    "Detect Magic, Feather Fall, Mage Armor, Magic Missile, Sleep, and Thunderwave are recommended.",
                    "Whenever you gain a Wizard level after 1, add two Wizard spells of your choice to your spellbook. Each of these spells must be of a level for which you have spell slots, as shown in the Wizard Features table.",
                    "The spells are the culmination of arcane research you do regularly.",
                    "Spell Slots. The Wizard Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest.",
                    "Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To do so, choose four spells from your spellbook. The chosen spells must be of a level for which you have spell slots.",
                    "The number of spells on your list increases as you gain Wizard levels, as shown in the Prepared Spells column of the Wizard Features table. Whenever that number increases, choose additional Wizard spells until the number of spells on your list matches the number in the table. The chosen spells must be of a level for which you have spell slots. For example, if you’re a level 3 Wizard, your list of prepared spells can include six spells of levels 1 and 2 in any combination, chosen from your spellbook.",
                    "If another Wizard feature gives you spells that you always have prepared, those spells don’t count against the number of spells you can prepare with this feature, but those spells otherwise count as Wizard spells for you.",
                    "Changing Your Prepared Spells. Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells there with spells from your spellbook.",
                    "Spellcasting Ability. Intelligence is your spellcasting ability for your Wizard spells.",
                    "Spellcasting Focus. You can use an Arcane Focus or your spellbook as a Spellcasting Focus for your Wizard spells."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "evoker",
                "name": "Evoker",
                "summary": "Create Explosive Elemental Effects",
                "description": [
                    "Your studies focus on magic that creates powerful elemental effects such as bitter cold, searing flame, rolling thunder, crackling lightning, and burning acid. Some Evokers find employment in military forces, serving as artillery to blast armies from afar. Others use their power to protect others, while some seek their own gain."
                ]
            }
        ]
    }
};
