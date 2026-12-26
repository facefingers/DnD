export const CLASS_FEATURES = {
    "barbarian": {
        "features": [
            {
                "index": "rage",
                "name": "Rage",
                "description": [
                    "In battle, you fight with primal ferocity. On your turn, you can enter a rage as a bonus action. While raging, you gain the following benefits if you aren't wearing heavy armor:",
                    "- You have advantage on Strength checks and Strength saving throws.",
                    "- When you make a melee weapon Attack using Strength, you gain a +2 bonus to the damage roll. This bonus increases as you level.",
                    "- You have Resistance to bludgeoning, piercing, and slashing damage.",
                    "If you are able to cast Spells, you can't cast them or concentrate on them while raging.",
                    "Your rage lasts for 1 minute. It ends early if you are knocked Unconscious or if Your Turn ends and you haven't attacked a hostile creature since your last turn or taken damage since then. You can also end your rage on Your Turn as a Bonus Action.",
                    "Once you have raged the maximum number of times for your barbarian level, you must finish a Long Rest before you can rage again. You may rage 2 times at 1st level, 3 at 3rd, 4 at 6th, 5 at 12th, and 6 at 17th."
                ]
            },
            {
                "index": "barbarian-unarmored-defense",
                "name": "Unarmored Defense",
                "description": [
                    "While you are not wearing any armor, your Armor Class equals 10 + your Dexterity modifier + your Constitution modifier. You can use a shield and still gain this benefit."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "berserker",
                "name": "Berserker",
                "summary": null,
                "description": [
                    "For some barbarians, rage is a means to an end--that end being violence. The Path of the Berserker is a path of untrammeled fury, slick with blood. As you enter the berserker's rage, you thrill in the chaos of battle, heedless of your own health or well-being."
                ]
            }
        ]
    },
    "bard": {
        "features": [
            {
                "index": "spellcasting-bard",
                "name": "Spellcasting: Bard",
                "description": [
                    "You have learned to untangle and reshape the fabric of reality in harmony with your wishes and music. Your spells are part of your vast repertoire, magic that you can tune to different situations.",
                    "Spellcasting Focus. You can use a musical instrument as a spellcasting focus for your bard spells. It replaces material components that have no listed cost and are not consumed."
                ]
            },
            {
                "index": "bardic-inspiration-d6",
                "name": "Bardic Inspiration (d6)",
                "description": [
                    "You can inspire others through stirring words or music. To do so, you use a bonus action on your turn to choose one creature other than yourself within 60 feet of you who can hear you. That creature gains one Bardic Inspiration die, a d6. Once within the next 10 minutes, the creature can roll the die and add the number rolled to one ability check, attack roll, or saving throw it makes. The creature can wait until after it rolls the d20 before deciding to use the Bardic Inspiration die, but must decide before the GM says whether the roll succeeds or fails. Once the Bardic Inspiration die is rolled, it is lost. A creature can have only one Bardic Inspiration die at a time.",
                    "You can use this feature a number of times equal to your Charisma modifier (a minimum of once). You regain any expended uses when you finish a long rest.",
                    "Your Bardic Inspiration die changes when you reach certain levels in this class. The die becomes a d8 at 5th level, a d10 at 10th level, and a d12 at 15th level."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "lore",
                "name": "Lore",
                "summary": null,
                "description": [
                    "Bards of the College of Lore know something about most things, collecting bits of knowledge from sources as diverse as scholarly tomes and peasant tales. Whether singing folk ballads in taverns or elaborate compositions in royal courts, these bards use their gifts to hold audiences spellbound. When the applause dies down, the audience members might find themselves questioning everything they held to be true, from their faith in the priesthood of the local temple to their loyalty to the king. The loyalty of these bards lies in the pursuit of beauty and truth, not in fealty to a monarch or following the tenets of a deity. A noble who keeps such a bard as a herald or advisor knows that the bard would rather be honest than politic. The college's members gather in libraries and sometimes in actual colleges, complete with classrooms and dormitories, to share their lore with one another. They also meet at festivals or affairs of state, where they can expose corruption, unravel lies, and poke fun at self-important figures of authority."
                ]
            }
        ]
    },
    "cleric": {
        "features": [
            {
                "index": "spellcasting-cleric",
                "name": "Spellcasting: Cleric",
                "description": [
                    "As a conduit for divine power, you can cast cleric spells.",
                    "Spellcasting Focus. You can use a holy symbol as a spellcasting focus for your cleric spells. It replaces material components that have no listed cost and are not consumed."
                ]
            },
            {
                "index": "divine-domain",
                "name": "Divine Domain",
                "description": [
                    "Choose one domain related to your deity, such as Knowledge, Life, Light, Nature, Tempest, Trickery, or War. Only the Life domain is detailed in the Open Game Licensed SRD. Additional Domains are described in the official rulebooks or products from other publishers.",
                    "Your domain grants you domain spells and other features when you choose it at 1st level. It also grants you additional ways to use Channel Divinity when you gain that feature at 2nd level, and additional benefits at 6th, 8th, and 17th levels."
                ]
            },
            {
                "index": "domain-spells-1",
                "name": "Domain Spells",
                "description": [
                    "Each domain has a list of spells--its domain spells--that you gain at the cleric levels noted in the domain description. Once you gain a domain spell, you always have it prepared, and it doesn't count against the number of spells you can prepare each day.",
                    "If you have a domain spell that doesn't appear on the cleric spell list, the spell is nonetheless a cleric spell for you."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "life",
                "name": "Life",
                "summary": null,
                "description": [
                    "The Life domain focuses on the vibrant positive energy--one of the fundamental forces of the universe--that sustains all life. The gods of life promote vitality and health through healing the sick and wounded, caring for those in need, and driving away the forces of death and undeath. Almost any non-evil deity can claim influence over this domain, particularly agricultural deities, sun gods, gods of healing or endurance, and gods of home and community."
                ]
            }
        ]
    },
    "druid": {
        "features": [
            {
                "index": "spellcasting-druid",
                "name": "Spellcasting: Druid",
                "description": [
                    "Drawing on the divine essence of nature itself, you can cast spells to shape that essence to your will.",
                    "Spellcasting Focus. You can use a druidic focus as a spellcasting focus for your druid spells. It replaces material components that have no listed cost and are not consumed."
                ]
            },
            {
                "index": "druidic",
                "name": "Druidic",
                "description": [
                    "You know Druidic, the secret language of druids. You can speak the language and use it to leave hidden messages. You and others who know this language automatically spot such a message. Others spot the message's presence with a successful DC 15 Wisdom (Perception) check but can't decipher it without magic."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "land",
                "name": "Land",
                "summary": null,
                "description": [
                    "The Circle of the Land is made up of mystics and sages who safeguard ancient knowledge and rites through a vast oral tradition. These druids meet within sacred circles of trees or standing stones to whisper primal secrets in Druidic. The circle's wisest members preside as the chief priests of communities that hold to the Old Faith and serve as advisors to the rulers of those folk. As a member of this circle, your magic is influenced by the land where you were initiated into the circle's mysterious rites."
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
                    "You adopt a particular style of fighting as your specialty. Choose one of the following options. You can't take a Fighting Style option more than once, even if you later get to choose again."
                ]
            },
            {
                "index": "second-wind",
                "name": "Second Wind",
                "description": [
                    "You have a limited well of stamina that you can draw on to protect yourself from harm. On your turn, you can use a bonus action to regain hit points equal to 1d10 + your fighter level. Once you use this feature, you must finish a short or long rest before you can use it again."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "champion",
                "name": "Champion",
                "summary": null,
                "description": [
                    "The archetypal Champion focuses on the development of raw physical power honed to deadly perfection. Those who model themselves on this archetype combine rigorous training with physical excellence to deal devastating blows."
                ]
            }
        ]
    },
    "monk": {
        "features": [
            {
                "index": "monk-unarmored-defense",
                "name": "Unarmored Defense",
                "description": [
                    "Beginning at 1st level, while you are wearing no armor and not wielding a shield, your AC equals 10 + your Dexterity modifier + your Wisdom modifier."
                ]
            },
            {
                "index": "martial-arts",
                "name": "Martial Arts",
                "description": [
                    "At 1st level, your practice of martial arts gives you mastery of combat styles that use unarmed strikes and monk weapons, which are shortswords and any simple melee weapons that don't have the two- handed or heavy property.",
                    "You gain the following benefits while you are unarmed or wielding only monk weapons and you aren't wearing armor or wielding a shield:",
                    "- You can use Dexterity instead of Strength for the attack and damage rolls of your unarmed strikes and monk weapons.",
                    "- You can roll a d4 in place of the normal damage of your unarmed strike or monk weapon. This die changes as you gain monk levels, as shown in the Martial Arts column of Table: The Monk.",
                    "- When you use the Attack action with an unarmed strike or a monk weapon on your turn, you can make one unarmed strike as a bonus action. For example, if you take the Attack action and attack with a quarterstaff, you can also make an unarmed strike as a bonus action, assuming you haven't already taken a bonus action this turn.",
                    "Certain monasteries use specialized forms of the monk weapons. For example, you might use a club that is two lengths of wood connected by a short chain (called a nunchaku) or a sickle with a shorter, straighter blade (called a kama). Whatever name you use for a monk weapon, you can use the game statistics provided for the weapon."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "open-hand",
                "name": "Open Hand",
                "summary": null,
                "description": [
                    "Monks of the Way of the Open Hand are the ultimate masters of martial arts combat, whether armed or unarmed. They learn techniques to push and trip their opponents, manipulate ki to heal damage to their bodies, and practice advanced meditation that can protect them from harm."
                ]
            }
        ]
    },
    "paladin": {
        "features": [
            {
                "index": "divine-sense",
                "name": "Divine Sense",
                "description": [
                    "The presence of strong evil registers on your senses like a noxious odor, and powerful good rings like heavenly music in your ears. As an action, you can open your awareness to detect such forces. Until the end of your next turn, you know the location of any celestial, fiend, or undead within 60 feet of you that is not behind total cover. You know the type (celestial, fiend, or undead) of any being whose presence you sense, but not its identity. Within the same radius, you also detect the presence of any place or object that has been consecrated or desecrated, as with the hallow spell.",
                    "You can use this feature a number of times equal to 1 + your Charisma modifier. When you finish a long rest, you regain all expended uses."
                ]
            },
            {
                "index": "lay-on-hands",
                "name": "Lay on Hands",
                "description": [
                    "Your blessed touch can heal wounds. You have a pool of healing power that replenishes when you take a long rest. With that pool, you can restore a total number of hit points equal to your paladin level x 5.",
                    "As an action, you can touch a creature and draw power from the pool to restore a number of hit points to that creature, up to the maximum amount remaining in your pool.",
                    "Alternatively, you can expend 5 hit points from your pool of healing to cure the target of one disease or neutralize one poison affecting it. You can cure multiple diseases and neutralize multiple poisons with a single use of Lay on Hands, expending hit points separately for each one.",
                    "This feature has no effect on undead and constructs."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "devotion",
                "name": "Devotion",
                "summary": null,
                "description": [
                    "The Oath of Devotion binds a paladin to the loftiest ideals of justice, virtue, and order. Sometimes called cavaliers, white knights, or holy warriors, these paladins meet the ideal of the knight in shining armor, acting with honor in pursuit of justice and the greater good. They hold themselves to the highest standards of conduct, and some, for better or worse, hold the rest of the world to the same standards. Many who swear this oath are devoted to gods of law and good and use their gods' tenets as the measure of their devotion. They hold angels--the perfect servants of good--as their ideals, and incorporate images of angelic wings into their helmets or coats of arms."
                ]
            }
        ]
    },
    "ranger": {
        "features": [
            {
                "index": "favored-enemy-1-type",
                "name": "Favored Enemy (1 type)",
                "description": [
                    "Beginning at 1st level, you have significant experience studying, tracking, hunting, and even talking to a certain type of enemy.",
                    "Choose a type of favored enemy: aberrations, beasts, celestials, constructs, dragons, elementals, fey, fiends, giants, monstrosities, oozes, plants, or undead. Alternatively, you can select two races of humanoid (such as gnolls and orcs) as favored enemies.",
                    "You have advantage on Wisdom (Survival) checks to track your favored enemies, as well as on Intelligence checks to recall information about them.",
                    "When you gain this feature, you also learn one language of your choice that is spoken by your favored enemies, if they speak one at all.",
                    "You choose one additional favored enemy, as well as an associated language, at 6th and 14th level. As you gain levels, your choices should reflect the types of monsters you have encountered on your adventures."
                ]
            },
            {
                "index": "natural-explorer-1-terrain-type",
                "name": "Natural Explorer (1 terrain type)",
                "description": [
                    "You are particularly familiar with one type of natural environment and are adept at traveling and surviving in such regions. Choose one type of favored terrain: arctic, coast, desert, forest, grassland, mountain, or swamp. When you make an Intelligence or Wisdom check related to your favored terrain, your proficiency bonus is doubled if you are using a skill that you're proficient in.",
                    "While traveling for an hour or more in your favored terrain, you gain the following benefits:",
                    "- Difficult terrain doesn't slow your group's travel.",
                    "- Your group can't become lost except by magical means.",
                    "- Even when you are engaged in another activity while traveling (such as foraging, navigating, or tracking), you remain alert to danger.",
                    "- If you are traveling alone, you can move stealthily at a normal pace.",
                    "- When you forage, you find twice as much food as you normally would.",
                    "- While tracking other creatures, you also learn their exact number, their sizes, and how long ago they passed through the area.",
                    "You choose additional favored terrain types at 6th and 10th level."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "hunter",
                "name": "Hunter",
                "summary": null,
                "description": [
                    "Emulating the Hunter archetype means accepting your place as a bulwark between civilization and the terrors of the wilderness. As you walk the Hunter's path, you learn specialized techniques for fighting the threats you face, from rampaging ogres and hordes of orcs to towering giants and terrifying dragons."
                ]
            }
        ]
    },
    "rogue": {
        "features": [
            {
                "index": "rogue-expertise-1",
                "name": "Expertise",
                "description": [
                    "At 1st level, choose two of your skill proficiencies, or one of your skill proficiencies and your proficiency with thieves' tools. Your proficiency bonus is doubled for any ability check you make that uses either of the chosen proficiencies.",
                    "At 6th level, you can choose two more of your proficiencies (in skills or with thieves' tools) to gain this benefit"
                ]
            },
            {
                "index": "sneak-attack",
                "name": "Sneak Attack",
                "description": [
                    "Beginning at 1st level, you know how to strike subtly and exploit a foe's distraction. Once per turn, you can deal an extra 1d6 damage to one creature you hit with an attack if you have advantage on the attack roll. The attack must use a finesse or a ranged weapon.",
                    "You don't need advantage on the attack roll if another enemy of the target is within 5 feet of it, that enemy isn't incapacitated, and you don't have disadvantage on the attack roll.",
                    "The amount of the extra damage increases as you gain levels in this class, as shown in the Sneak Attack column of the Rogue table."
                ]
            },
            {
                "index": "thieves-cant",
                "name": "Thieves' Cant",
                "description": [
                    "During your rogue training you learned thieves' cant, a secret mix of dialect, jargon, and code that allows you to hide messages in seemingly normal conversation. Only another creature that knows thieves' cant understands such messages. It takes four times longer to convey such a message than it does to speak the same idea plainly.",
                    "In addition, you understand a set of secret signs and symbols used to convey short, simple messages, such as whether an area is dangerous or the territory of a thieves' guild, whether loot is nearby, or whether the people in an area are easy marks or will provide a safe house for thieves on the run."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "thief",
                "name": "Thief",
                "summary": null,
                "description": [
                    "You hone your skills in the larcenous arts. Burglars, bandits, cutpurses, and other criminals typically follow this archetype, but so do rogues who prefer to think of themselves as professional treasure seekers, explorers, delvers, and investigators. In addition to improving your agility and stealth, you learn skills useful for delving into ancient ruins, reading unfamiliar languages, and using magic items you normally couldn't employ."
                ]
            }
        ]
    },
    "sorcerer": {
        "features": [
            {
                "index": "spellcasting-sorcerer",
                "name": "Spellcasting: Sorcerer",
                "description": [
                    "An event in your past, or in the life of a parent or ancestor, left an indelible mark on you, infusing you with arcane magic. This font of magic, whatever its origin, fuels your spells.",
                    "Spellcasting Focus. You can use an arcane focus as a spellcasting focus for your sorcerer spells. It replaces material components that have no listed cost and are not consumed."
                ]
            },
            {
                "index": "sorcerous-origin",
                "name": "Sorcerous Origin",
                "description": [
                    "Choose a sorcerous origin, which describes the source of your innate magical power, such as Draconic Bloodline.",
                    "Your choice grants you features when you choose it at 1st level and again at 6th, 14th, and 18th level."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "draconic",
                "name": "Draconic",
                "summary": null,
                "description": [
                    "Your innate magic comes from draconic magic that was mingled with your blood or that of your ancestors. Most often, sorcerers with this origin trace their descent back to a mighty sorcerer of ancient times who made a bargain with a dragon or who might even have claimed a dragon parent. Some of these bloodlines are well established in the world, but most are obscure. Any given sorcerer could be the first of a new bloodline, as a result of a pact or some other exceptional circumstance."
                ]
            }
        ]
    },
    "warlock": {
        "features": [
            {
                "index": "otherworldly-patron",
                "name": "Otherworldly Patron",
                "description": [
                    "At 1st level, you have struck a bargain with an otherworldly being of your choice, such as the Fiend. Your choice grants you features at 1st level and again at 6th, 10th, and 14th level."
                ]
            },
            {
                "index": "pact-magic",
                "name": "Pact Magic",
                "description": [
                    "Your arcane research and the magic bestowed on you by your patron have given you facility with spells.",
                    "Spellcasting Focus. You can use an arcane focus as a spellcasting focus for your warlock spells. It replaces material components that have no listed cost and are not consumed."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "fiend",
                "name": "Fiend",
                "summary": null,
                "description": [
                    "You have made a pact with a fiend from the lower planes of existence, a being whose aims are evil, even if you strive against those aims. Such beings desire the corruption or destruction of all things, ultimately including you. Fiends powerful enough to forge a pact include demon lords such as Demogorgon, Orcus, Fraz'Urb-luu, and Baphomet; archdevils such as Asmodeus, Dispater, Mephistopheles, and Belial; pit fiends and balors that are especially mighty; and ultroloths and other lords of the yugoloths."
                ]
            }
        ]
    },
    "wizard": {
        "features": [
            {
                "index": "spellcasting-wizard",
                "name": "Spellcasting: Wizard",
                "description": [
                    "As a student of arcane magic, you have a spellbook containing spells that show the first glimmerings of your true power.",
                    "Spellcasting Focus. You can use an arcane focus as a spellcasting focus for your wizard spells. It replaces material components that have no listed cost and are not consumed."
                ]
            },
            {
                "index": "arcane-recovery",
                "name": "Arcane Recovery",
                "description": [
                    "You have learned to regain some of your magical energy by studying your spellbook. Once per day when you finish a short rest, you can choose expended spell slots to recover. The spell slots can have a combined level that is equal to or less than half your wizard level (rounded up), and none of the slots can be 6th level or higher.",
                    "For example, if you're a 4th-level wizard, you can recover up to two levels worth of spell slots. You can recover either a 2nd-level spell slot or two 1st-level spell slots."
                ]
            }
        ],
        "subclasses": [
            {
                "index": "evocation",
                "name": "Evocation",
                "summary": null,
                "description": [
                    "You focus your study on magic that creates powerful elemental effects such as bitter cold, searing flame, rolling thunder, crackling lightning, and burning acid. Some evokers find employment in military forces, serving as artillery to blast enemy armies from afar. Others use their spectacular power to protect the weak, while some seek their own gain as bandits, adventurers, or aspiring tyrants."
                ]
            }
        ]
    }
};
