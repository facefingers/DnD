// English equivalents of the locally authored 2014 species, backgrounds and alignments (draft, pending owner review).

export const races = {
    human: {
        name: "Human",
        description: "Versatile and ambitious",
        abilityBonus: {
            str: 1,
            dex: 1,
            con: 1,
            int: 1,
            wis: 1,
            cha: 1
        },
        speed: 30,
        size: "Medium",
        languages: [
            "Common",
            "one of your choice"
        ],
        features: [
            {
                name: "Versatility",
                description: "+1 to all ability scores"
            }
        ],
        subraces: null
    },
    elf: {
        name: "Elf",
        description: "Graceful and long-lived",
        abilityBonus: {
            dex: 2
        },
        speed: 30,
        size: "Medium",
        languages: [
            "Common",
            "Elvish"
        ],
        features: [
            {
                name: "Darkvision",
                description: "60 ft, you see in the dark as if it were dim light"
            },
            {
                name: "Keen Senses",
                description: "Proficiency in the Perception skill"
            },
            {
                name: "Fey Ancestry",
                description: "Advantage on saving throws against being charmed, and magic cannot put you to sleep"
            },
            {
                name: "Trance",
                description: "Meditate for 4 hours instead of sleeping for 8"
            }
        ],
        subraces: {
            "high-elf": {
                name: "High Elf",
                abilityBonus: {
                    int: 1
                },
                features: [
                    {
                        name: "Elf Weapon Training",
                        description: "Longsword, shortsword, shortbow and longbow"
                    },
                    {
                        name: "Cantrip",
                        description: "One wizard cantrip of your choice"
                    },
                    {
                        name: "Extra Language",
                        description: "One language of your choice"
                    }
                ]
            },
            "wood-elf": {
                name: "Wood Elf",
                abilityBonus: {
                    wis: 1
                },
                features: [
                    {
                        name: "Elf Weapon Training",
                        description: "Longsword, shortsword, shortbow and longbow"
                    },
                    {
                        name: "Fleet of Foot",
                        description: "Base walking speed 35 feet"
                    },
                    {
                        name: "Mask of the Wild",
                        description: "You can hide even when only lightly obscured by natural phenomena"
                    }
                ]
            },
            drow: {
                name: "Drow (Dark Elf)",
                abilityBonus: {
                    cha: 1
                },
                features: [
                    {
                        name: "Superior Darkvision",
                        description: "120 ft"
                    },
                    {
                        name: "Sunlight Sensitivity",
                        description: "Disadvantage on attack rolls and Perception checks in bright light"
                    },
                    {
                        name: "Drow Magic",
                        description: "Dancing Lights (cantrip), Faerie Fire (1st level, from level 3), Darkness (2nd level, from level 5)"
                    },
                    {
                        name: "Drow Weapon Training",
                        description: "Rapier, shortsword, hand crossbow"
                    }
                ]
            }
        }
    },
    dwarf: {
        name: "Dwarf",
        description: "Sturdy, hardy craftsfolk",
        abilityBonus: {
            con: 2
        },
        speed: 25,
        size: "Medium",
        languages: [
            "Common",
            "Dwarvish"
        ],
        features: [
            {
                name: "Darkvision",
                description: "60 ft"
            },
            {
                name: "Dwarven Resilience",
                description: "Advantage on saving throws against poison, and resistance to poison damage"
            },
            {
                name: "Dwarven Combat Training",
                description: "Proficiency with the battleaxe, handaxe, light hammer and warhammer"
            },
            {
                name: "Tool Proficiency",
                description: "Proficiency with one artisan's tool of your choice"
            },
            {
                name: "Stonecunning",
                description: "Double your proficiency bonus on Intelligence (History) checks related to the origin of stonework"
            }
        ],
        subraces: {
            "hill-dwarf": {
                name: "Hill Dwarf",
                abilityBonus: {
                    wis: 1
                },
                features: [
                    {
                        name: "Dwarven Toughness",
                        description: "+1 hit point per level"
                    }
                ]
            },
            "mountain-dwarf": {
                name: "Mountain Dwarf",
                abilityBonus: {
                    str: 2
                },
                features: [
                    {
                        name: "Dwarven Armor Training",
                        description: "Proficiency with light and medium armor"
                    }
                ]
            }
        }
    },
    halfling: {
        name: "Halfling",
        description: "Small and lucky",
        abilityBonus: {
            dex: 2
        },
        speed: 25,
        size: "Small",
        languages: [
            "Common",
            "Halfling"
        ],
        features: [
            {
                name: "Lucky",
                description: "When you roll a 1 on a d20, you can reroll it and must use the new roll"
            },
            {
                name: "Brave",
                description: "Advantage on saving throws against being frightened"
            },
            {
                name: "Halfling Nimbleness",
                description: "You can move through the space of any creature that is larger than you"
            }
        ],
        subraces: {
            lightfoot: {
                name: "Lightfoot Halfling",
                abilityBonus: {
                    cha: 1
                },
                features: [
                    {
                        name: "Naturally Stealthy",
                        description: "You can hide behind a creature that is at least one size larger than you"
                    }
                ]
            },
            stout: {
                name: "Stout Halfling",
                abilityBonus: {
                    con: 1
                },
                features: [
                    {
                        name: "Stout Resilience",
                        description: "Advantage on saving throws against poison, and resistance to poison damage"
                    }
                ]
            }
        }
    },
    dragonborn: {
        name: "Dragonborn",
        description: "Proud descendants of dragons",
        abilityBonus: {
            str: 2,
            cha: 1
        },
        speed: 30,
        size: "Medium",
        languages: [
            "Common",
            "Draconic"
        ],
        features: [
            {
                name: "Draconic Ancestry",
                description: "Choose a type of dragon (determines damage type and resistance)"
            },
            {
                name: "Breath Weapon",
                description: "Use your action to exhale destructive energy (recharges on a short rest)"
            },
            {
                name: "Damage Resistance",
                description: "Resistance to the damage type tied to your draconic ancestry"
            }
        ],
        subraces: null
    },
    gnome: {
        name: "Gnome",
        description: "Small inventors",
        abilityBonus: {
            int: 2
        },
        speed: 25,
        size: "Small",
        languages: [
            "Common",
            "Gnomish"
        ],
        features: [
            {
                name: "Darkvision",
                description: "60 ft"
            },
            {
                name: "Gnome Cunning",
                description: "Advantage on Intelligence, Wisdom and Charisma saving throws against magic"
            }
        ],
        subraces: {
            "forest-gnome": {
                name: "Forest Gnome",
                abilityBonus: {
                    dex: 1
                },
                features: [
                    {
                        name: "Natural Illusionist",
                        description: "You know the Minor Illusion cantrip"
                    },
                    {
                        name: "Speak with Small Beasts",
                        description: "You can communicate simple ideas with Small or smaller beasts"
                    }
                ]
            },
            "rock-gnome": {
                name: "Rock Gnome",
                abilityBonus: {
                    con: 1
                },
                features: [
                    {
                        name: "Artificer's Lore",
                        description: "Proficiency with artisan's tools"
                    },
                    {
                        name: "Tinker",
                        description: "You can build tiny clockwork devices"
                    }
                ]
            }
        }
    },
    "half-elf": {
        name: "Half-Elf",
        description: "Combine human drive with elven grace",
        abilityBonus: {
            cha: 2,
            any: 2
        },
        speed: 30,
        size: "Medium",
        languages: [
            "Common",
            "Elvish",
            "one of your choice"
        ],
        features: [
            {
                name: "Darkvision",
                description: "60 ft"
            },
            {
                name: "Fey Ancestry",
                description: "Advantage on saving throws against being charmed, and magic cannot put you to sleep"
            },
            {
                name: "Skill Versatility",
                description: "Proficiency in two skills of your choice"
            }
        ],
        subraces: null
    },
    "half-orc": {
        name: "Half-Orc",
        description: "Strong, enduring warriors",
        abilityBonus: {
            str: 2,
            con: 1
        },
        speed: 30,
        size: "Medium",
        languages: [
            "Common",
            "Orc"
        ],
        features: [
            {
                name: "Darkvision",
                description: "60 ft"
            },
            {
                name: "Menacing",
                description: "Proficiency in the Intimidation skill"
            },
            {
                name: "Relentless Endurance",
                description: "When you are reduced to 0 hit points, you can drop to 1 hit point instead (once per long rest)"
            },
            {
                name: "Savage Attacks",
                description: "When you score a critical hit, roll one additional weapon damage die"
            }
        ],
        subraces: null
    },
    tiefling: {
        name: "Tiefling",
        description: "Bearers of an infernal legacy",
        abilityBonus: {
            cha: 2,
            int: 1
        },
        speed: 30,
        size: "Medium",
        languages: [
            "Common",
            "Infernal"
        ],
        features: [
            {
                name: "Darkvision",
                description: "60 ft"
            },
            {
                name: "Hellish Resistance",
                description: "Resistance to fire damage"
            },
            {
                name: "Infernal Legacy",
                description: "You know the Thaumaturgy cantrip; from level 3 Hellish Rebuke (1/day); from level 5 Darkness (1/day)"
            }
        ],
        subraces: null
    }
};

export const backgrounds = {
    acolyte: {
        name: "Acolyte",
        description: "You served in a temple to a god or pantheon",
        skillProficiencies: [
            "Insight",
            "Religion"
        ],
        toolProficiencies: [],
        languages: 2,
        equipment: [
            "A holy symbol (a gift when you entered the priesthood)",
            "A prayer book or prayer wheel",
            "5 sticks of incense",
            "Vestments",
            "A set of common clothes",
            "A belt pouch with 15 gp"
        ],
        feature: {
            name: "Shelter of the Faithful",
            description: "You and your companions can expect free healing and care at a temple of your faith, and the followers of your religion will support you."
        }
    },
    charlatan: {
        name: "Charlatan",
        description: "A master of deceit and manipulation",
        skillProficiencies: [
            "Deception",
            "Sleight of Hand"
        ],
        toolProficiencies: [
            "Disguise kit",
            "Forgery kit"
        ],
        languages: 0,
        equipment: [
            "A set of fine clothes",
            "Disguise kit",
            "Tools of the con of your choice (ten stoppered bottles, a set of weighted dice, a deck of marked cards, or a signet ring)",
            "A belt pouch with 15 gp"
        ],
        feature: {
            name: "False Identity",
            description: "You have created a false identity with documents, acquaintances and disguises. You can create additional identities."
        }
    },
    criminal: {
        name: "Criminal",
        description: "A history of breaking the law",
        skillProficiencies: [
            "Deception",
            "Stealth"
        ],
        toolProficiencies: [
            "Thieves' tools",
            "One type of gaming set"
        ],
        languages: 0,
        equipment: [
            "A crowbar",
            "A set of dark common clothes with a hood",
            "A belt pouch with 15 gp"
        ],
        feature: {
            name: "Criminal Contact",
            description: "You have a contact who acts as your liaison to a network of other criminals. You know how to send and receive messages through this agent."
        }
    },
    "folk-hero": {
        name: "Folk Hero",
        description: "You come from humble origins, but fate called you to more",
        skillProficiencies: [
            "Survival",
            "Animal Handling"
        ],
        toolProficiencies: [
            "One type of artisan's tools",
            "Land vehicles"
        ],
        languages: 0,
        equipment: [
            "A set of artisan's tools of one type",
            "A shovel",
            "An iron pot",
            "A set of common clothes",
            "A belt pouch with 10 gp"
        ],
        feature: {
            name: "Rustic Hospitality",
            description: "Common folk will do their best to help you, hide you, or keep your secret, even at risk to themselves."
        }
    },
    noble: {
        name: "Noble",
        description: "You understand wealth, power and privilege",
        skillProficiencies: [
            "History",
            "Persuasion"
        ],
        toolProficiencies: [
            "One type of gaming set"
        ],
        languages: 1,
        equipment: [
            "A set of fine clothes",
            "A signet ring",
            "A scroll of pedigree",
            "A belt pouch with 25 gp"
        ],
        feature: {
            name: "Position of Privilege",
            description: "High society welcomes you, and common folk make every effort to accommodate you. You can secure an audience with local nobles."
        }
    },
    sage: {
        name: "Sage",
        description: "You spent years learning the lore of the multiverse",
        skillProficiencies: [
            "History",
            "Arcana"
        ],
        toolProficiencies: [],
        languages: 2,
        equipment: [
            "A bottle of black ink",
            "A quill",
            "A small knife",
            "A letter from a dead colleague posing a question you have not yet answered",
            "A set of common clothes",
            "A belt pouch with 10 gp"
        ],
        feature: {
            name: "Researcher",
            description: "You know where and from whom to get information. If you do not know something yourself, you know where to find it (a library, scriptorium, university or sage)."
        }
    },
    soldier: {
        name: "Soldier",
        description: "Training and experience in military campaigns",
        skillProficiencies: [
            "Athletics",
            "Intimidation"
        ],
        toolProficiencies: [
            "One type of gaming set",
            "Land vehicles"
        ],
        languages: 0,
        equipment: [
            "An insignia of rank",
            "A trophy from a fallen enemy (a dagger, broken blade, or piece of a banner)",
            "A set of bone dice or a deck of cards",
            "A set of common clothes",
            "A belt pouch with 10 gp"
        ],
        feature: {
            name: "Military Rank",
            description: "Soldiers of the military organizations you once belonged to recognize your authority and influence. You can command soldiers of lower rank."
        }
    },
    'entertainer': {
        name: 'Entertainer',
        description: 'You have performed for crowds and know how to hold them',
        skillProficiencies: ['Acrobatics', 'Performance'],
        toolProficiencies: ['Disguise kit', 'One musical instrument'],
        languages: 0,
        equipment: ['A musical instrument of your choice', 'A favour from an admirer', 'A costume', 'A belt pouch with 15 gp'],
        feature: {
            name: 'By Popular Demand',
            description: 'Where there is an audience you can get a bed and a meal for a performance, and locals come to recognise you.'
        }
    },
    'guild-artisan': {
        name: 'Guild Artisan',
        description: 'A skilled craftsperson and a member of a guild',
        skillProficiencies: ['Insight', 'Persuasion'],
        toolProficiencies: ['One type of artisan’s tools'],
        languages: 1,
        equipment: ['Artisan’s tools of your choice', 'A letter of introduction from your guild', 'Traveller’s clothes', 'A belt pouch with 15 gp'],
        feature: {
            name: 'Guild Membership',
            description: 'Your guild offers lodging and contacts and speaks for you to the authorities, as long as you pay your dues.'
        }
    },
    'hermit': {
        name: 'Hermit',
        description: 'You lived in seclusion for a long time and understood something there',
        skillProficiencies: ['Medicine', 'Religion'],
        toolProficiencies: ['Herbalism kit'],
        languages: 1,
        equipment: ['A scroll case of notes', 'A winter blanket', 'Common clothes', 'A herbalism kit', 'A belt pouch with 5 gp'],
        feature: {
            name: 'Discovery',
            description: 'Your seclusion taught you something rare and important. Decide what with your GM.'
        }
    },
    'outlander': {
        name: 'Outlander',
        description: 'You grew up far from towns, on the road and in the wild',
        skillProficiencies: ['Athletics', 'Survival'],
        toolProficiencies: ['One musical instrument'],
        languages: 1,
        equipment: ['A staff', 'A hunting trap', 'A trophy from an animal', 'Traveller’s clothes', 'A belt pouch with 10 gp'],
        feature: {
            name: 'Wanderer',
            description: 'You remember maps and terrain well and can find food and water for yourself and your company in the wild.'
        }
    },
    'sailor': {
        name: 'Sailor',
        description: 'You have sailed and you know the ports',
        skillProficiencies: ['Athletics', 'Perception'],
        toolProficiencies: ['Navigator’s tools', 'Water vehicles'],
        languages: 0,
        equipment: ['A belaying pin (club)', '50 feet of silk rope', 'A lucky charm', 'Common clothes', 'A belt pouch with 10 gp'],
        feature: {
            name: 'Ship’s Passage',
            description: 'You can get free passage on a ship for yourself and your company in return for helping on the voyage.'
        }
    },
    urchin: {
        name: "Urchin",
        description: "You grew up poor on the streets",
        skillProficiencies: [
            "Sleight of Hand",
            "Stealth"
        ],
        toolProficiencies: [
            "Disguise kit",
            "Thieves' tools"
        ],
        languages: 0,
        equipment: [
            "A small knife",
            "A map of the city you grew up in",
            "A pet mouse",
            "A token to remember your parents by",
            "A set of common clothes",
            "A belt pouch with 10 gp"
        ],
        feature: {
            name: "City Secrets",
            description: "You know the secret patterns and flow of cities. You can find passages others would miss and travel twice as fast through urban areas."
        }
    }
};

export const alignments = {
    lg: {
        name: "Lawful Good",
        short: "LG",
        description: "Acts with honor, compassion and responsibility"
    },
    ng: {
        name: "Neutral Good",
        short: "NG",
        description: "Does good without being bound by law"
    },
    cg: {
        name: "Chaotic Good",
        short: "CG",
        description: "Follows their conscience and scorns rules"
    },
    ln: {
        name: "Lawful Neutral",
        short: "LN",
        description: "Acts according to law, tradition or a code"
    },
    tn: {
        name: "True Neutral",
        short: "TN",
        description: "Leans toward neither good nor evil, law nor chaos"
    },
    cn: {
        name: "Chaotic Neutral",
        short: "CN",
        description: "Follows whims and values freedom"
    },
    le: {
        name: "Lawful Evil",
        short: "LE",
        description: "Takes what they want within the bounds of tradition and orders"
    },
    ne: {
        name: "Neutral Evil",
        short: "NE",
        description: "Does whatever they can get away with, without compassion or remorse"
    },
    ce: {
        name: "Chaotic Evil",
        short: "CE",
        description: "Acts with cruelty and arbitrary violence"
    }
};
