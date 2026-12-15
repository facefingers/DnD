export const RULES_2024 = {
    "backgrounds": [
        {
            "index": "acolyte",
            "name": "Acolyte",
            "ability_scores": [
                {
                    "index": "int",
                    "name": "INT",
                    "url": "/api/2024/ability-scores/int"
                },
                {
                    "index": "wis",
                    "name": "WIS",
                    "url": "/api/2024/ability-scores/wis"
                },
                {
                    "index": "cha",
                    "name": "CHA",
                    "url": "/api/2024/ability-scores/cha"
                }
            ],
            "feat": {
                "index": "magic-initiate",
                "name": "Magic Initiate",
                "note": "Cleric",
                "url": "/api/2024/feats/magic-initiate"
            },
            "proficiencies": [
                {
                    "index": "skill-insight",
                    "name": "Skill: Insight",
                    "url": "/api/2024/proficiencies/skill-insight"
                },
                {
                    "index": "skill-religion",
                    "name": "Skill: Religion",
                    "url": "/api/2024/proficiencies/skill-religion"
                },
                {
                    "index": "tool-calligraphers-supplies",
                    "name": "Tool: Calligrapher's Supplies",
                    "url": "/api/2024/proficiencies/tool-calligraphers-supplies"
                }
            ],
            "equipment_options": [
                {
                    "desc": "Choose A or B: (A) Calligrapher's Supplies, Book (prayers), Holy Symbol, Parchment (10 sheets), Robe, 8 GP; or (B) 50 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "calligraphers-supplies",
                                            "name": "Calligrapher's Supplies",
                                            "url": "/api/2024/equipment/calligraphers-supplies"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "book",
                                            "name": "Book",
                                            "note": "Prayers",
                                            "url": "/api/2024/equipment/book"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "holy-symbols",
                                            "name": "Holy Symbols",
                                            "url": "/api/2024/equipment-categories/holy-symbols"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 10,
                                        "of": {
                                            "index": "parchment",
                                            "name": "Parchment",
                                            "url": "/api/2024/equipment/parchment"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "robe",
                                            "name": "Robe",
                                            "url": "/api/2024/equipment/robe"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 8,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 50,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "url": "/api/2024/backgrounds/acolyte",
            "updated_at": "2026-04-23T07:06:25.976Z",
            "proficiency_choices": []
        },
        {
            "index": "criminal",
            "name": "Criminal",
            "ability_scores": [
                {
                    "index": "dex",
                    "name": "DEX",
                    "url": "/api/2024/ability-scores/dex"
                },
                {
                    "index": "con",
                    "name": "CON",
                    "url": "/api/2024/ability-scores/con"
                },
                {
                    "index": "int",
                    "name": "INT",
                    "url": "/api/2024/ability-scores/int"
                }
            ],
            "feat": {
                "index": "alert",
                "name": "Alert",
                "url": "/api/2024/feats/alert"
            },
            "proficiencies": [
                {
                    "index": "skill-sleight-of-hand",
                    "name": "Skill: Sleight of Hand",
                    "url": "/api/2024/proficiencies/skill-sleight-of-hand"
                },
                {
                    "index": "skill-stealth",
                    "name": "Skill: Stealth",
                    "url": "/api/2024/proficiencies/skill-stealth"
                },
                {
                    "index": "tool-thieves-tools",
                    "name": "Tool: Thieves' Tools",
                    "url": "/api/2024/proficiencies/tool-thieves-tools"
                }
            ],
            "equipment_options": [
                {
                    "desc": "Choose A or B: (A) 2 Daggers, Thieves' Tools, Crowbar, 2 Pouches, Traveler's Clothes, 16 GP; or (B) 50 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 2,
                                        "of": {
                                            "index": "dagger",
                                            "name": "Dagger",
                                            "url": "/api/2024/equipment/dagger"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "thieves-tools",
                                            "name": "Thieves' Tools",
                                            "url": "/api/2024/equipment/thieves-tools"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "crowbar",
                                            "name": "Crowbar",
                                            "url": "/api/2024/equipment/crowbar"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 2,
                                        "of": {
                                            "index": "pouch",
                                            "name": "Pouch",
                                            "url": "/api/2024/equipment/pouch"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "clothes-travelers",
                                            "name": "Clothes, Traveler's",
                                            "url": "/api/2024/equipment/clothes-travelers"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 16,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 50,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "url": "/api/2024/backgrounds/criminal",
            "updated_at": "2026-04-23T07:06:25.976Z",
            "proficiency_choices": []
        },
        {
            "index": "sage",
            "name": "Sage",
            "ability_scores": [
                {
                    "index": "con",
                    "name": "CON",
                    "url": "/api/2024/ability-scores/con"
                },
                {
                    "index": "int",
                    "name": "INT",
                    "url": "/api/2024/ability-scores/int"
                },
                {
                    "index": "wis",
                    "name": "WIS",
                    "url": "/api/2024/ability-scores/wis"
                }
            ],
            "feat": {
                "index": "magic-initiate",
                "name": "Magic Initiate",
                "note": "Wizard",
                "url": "/api/2024/feats/magic-initiate"
            },
            "proficiencies": [
                {
                    "index": "skill-arcana",
                    "name": "Skill: Arcana",
                    "url": "/api/2024/proficiencies/skill-arcana"
                },
                {
                    "index": "skill-history",
                    "name": "Skill: History",
                    "url": "/api/2024/proficiencies/skill-history"
                },
                {
                    "index": "tool-calligraphers-supplies",
                    "name": "Tool: Calligrapher's Supplies",
                    "url": "/api/2024/proficiencies/tool-calligraphers-supplies"
                }
            ],
            "equipment_options": [
                {
                    "desc": "Choose A or B: (A) Quarterstaff, Calligrapher's Supplies, Book (history), Parchment (8 sheets), Robe, 8 GP; or (B) 50 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "quarterstaff",
                                            "name": "Quarterstaff",
                                            "url": "/api/2024/equipment/quarterstaff"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "calligraphers-supplies",
                                            "name": "Calligrapher's Supplies",
                                            "url": "/api/2024/equipment/calligraphers-supplies"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "book",
                                            "name": "Book",
                                            "note": "History",
                                            "url": "/api/2024/equipment/book"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 8,
                                        "of": {
                                            "index": "parchment",
                                            "name": "Parchment",
                                            "url": "/api/2024/equipment/parchment"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "robe",
                                            "name": "Robe",
                                            "url": "/api/2024/equipment/robe"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 8,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 50,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "url": "/api/2024/backgrounds/sage",
            "updated_at": "2026-11-18T19:27:20.811Z",
            "proficiency_choices": []
        },
        {
            "index": "soldier",
            "name": "Soldier",
            "ability_scores": [
                {
                    "index": "str",
                    "name": "STR",
                    "url": "/api/2024/ability-scores/str"
                },
                {
                    "index": "dex",
                    "name": "DEX",
                    "url": "/api/2024/ability-scores/dex"
                },
                {
                    "index": "con",
                    "name": "CON",
                    "url": "/api/2024/ability-scores/con"
                }
            ],
            "feat": {
                "index": "savage-attacker",
                "name": "Savage Attacker",
                "url": "/api/2024/feats/savage-attacker"
            },
            "proficiencies": [
                {
                    "index": "skill-athletics",
                    "name": "Skill: Athletics",
                    "url": "/api/2024/proficiencies/skill-athletics"
                },
                {
                    "index": "skill-intimidation",
                    "name": "Skill: Intimidation",
                    "url": "/api/2024/proficiencies/skill-intimidation"
                }
            ],
            "proficiency_choices": [
                {
                    "desc": "Choose one kind of Gaming Set (see \"Equipment\")",
                    "choose": 1,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "tool-dice",
                                    "name": "Tool: Dice",
                                    "url": "/api/2024/proficiencies/tool-dice"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "tool-dragonchess",
                                    "name": "Tool: Dragonchess",
                                    "url": "/api/2024/proficiencies/tool-dragonchess"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "tool-playing-cards",
                                    "name": "Tool: Playing Cards",
                                    "url": "/api/2024/proficiencies/tool-playing-cards"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "tool-three-dragon-ante",
                                    "name": "Tool: Three-Dragon Ante",
                                    "url": "/api/2024/proficiencies/tool-three-dragon-ante"
                                }
                            }
                        ]
                    }
                }
            ],
            "equipment_options": [
                {
                    "desc": "Choose A or B: (A) Spear, Shortbow, 20 Arrows, Gaming Set (same as above), Healer's Kit, Quiver, Traveler's Clothes, 14 GP; or (B) 50 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "spear",
                                            "name": "Spear",
                                            "url": "/api/2024/equipment/spear"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "shortbow",
                                            "name": "Shortbow",
                                            "url": "/api/2024/equipment/shortbow"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 20,
                                        "of": {
                                            "index": "arrows",
                                            "name": "Arrows",
                                            "url": "/api/2024/equipment/arrows"
                                        }
                                    },
                                    {
                                        "option_type": "choice",
                                        "choice": {
                                            "choose": 1,
                                            "type": "equipment",
                                            "from": {
                                                "option_set_type": "equipment_category",
                                                "equipment_category": {
                                                    "index": "gaming-sets",
                                                    "name": "Gaming Sets",
                                                    "url": "/api/2024/equipment-categories/gaming-sets"
                                                }
                                            }
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "healers-kit",
                                            "name": "Healer's Kit",
                                            "url": "/api/2024/equipment/healers-kit"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "quiver",
                                            "name": "Quiver",
                                            "url": "/api/2024/equipment/quiver"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "clothes-travelers",
                                            "name": "Clothes, Traveler's",
                                            "url": "/api/2024/equipment/clothes-travelers"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 14,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 50,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "url": "/api/2024/backgrounds/soldier",
            "updated_at": "2026-04-23T07:06:25.976Z"
        }
    ],
    "feats": [
        {
            "index": "ability-score-improvement",
            "name": "Ability Score Improvement",
            "type": "general",
            "prerequisites": {
                "minimum_level": 4
            },
            "description": "Increase one ability score of your choice by 2, or increase two ability scores of your choice by 1. This feat can't increase an ability score above 20.",
            "repeatable": "You can take this feat more than once.",
            "url": "/api/2024/feats/ability-score-improvement",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "alert",
            "name": "Alert",
            "description": "You gain the following benefits.\n**Initiative Proficiency.** When you roll Initiative, you can add your Proficiency Bonus to the roll.\n**Initiative Swap.** Immediately after you roll Initiative, you can swap your Initiative with the Initiative of one willing ally in the same combat. You can't make this swap if you or the ally has the Incapacitated condition.",
            "type": "origin",
            "url": "/api/2024/feats/alert",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "archery",
            "name": "Archery",
            "type": "fighting-style",
            "prerequisites": {
                "feature_named": "Fighting Style"
            },
            "description": "You gain a +2 bonus to attack rolls you make with Ranged weapons.",
            "url": "/api/2024/feats/archery",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "boon-of-combat-prowess",
            "name": "Boon of Combat Prowess",
            "type": "epic-boon",
            "prerequisites": {
                "minimum_level": 19
            },
            "description": "You gain the following benefits.\n**Ability Score Increase.** Increase one ability score of your choice by 1, to a maximum of 30.\n**Peerless Aim.** When you miss with an attack roll, you can hit instead. Once you use this benefit, you can't use it again until the start of your next turn.",
            "url": "/api/2024/feats/boon-of-combat-prowess",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "boon-of-dimensional-travel",
            "name": "Boon of Dimensional Travel",
            "type": "epic-boon",
            "prerequisites": {
                "minimum_level": 19
            },
            "description": "You gain the following benefits.\n**Ability Score Increase.** Increase one ability score of your choice by 1, to a maximum of 30.\n**Blink Steps.** Immediately after you take the Attack action or the Magic action, you can teleport up to 30 feet to an unoccupied space you can see.",
            "url": "/api/2024/feats/boon-of-dimensional-travel",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "boon-of-fate",
            "name": "Boon of Fate",
            "type": "epic-boon",
            "prerequisites": {
                "minimum_level": 19
            },
            "description": "You gain the following benefits.\n**Ability Score Increase.** Increase one ability score of your choice by 1, to a maximum of 30.\n**Improve Fate.** When you or another creature within 60 feet of you succeeds on or fails a D20 Test, you can roll 2d4 and apply the total rolled as a bonus or penalty to the d20 roll. Once you use this benefit, you can't use it again until you roll Initiative or finish a Short or Long Rest.",
            "url": "/api/2024/feats/boon-of-fate",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "boon-of-irresistible-offense",
            "name": "Boon of Irresistible Offense",
            "type": "epic-boon",
            "prerequisites": {
                "minimum_level": 19
            },
            "description": "You gain the following benefits.\n**Ability Score Increase.** Increase your Strength or Dexterity score by 1, to a maximum of 30.\n**Overcome Defenses.** The Bludgeoning, Piercing, and Slashing damage you deal always ignores Resistance.\n**Overwhelming Strike.** When you roll a 20 on the d20 for an attack roll, you can deal extra damage to the target equal to the ability score increased by this feat. The extra damage's type is the same as the attack's type.",
            "url": "/api/2024/feats/boon-of-irresistible-offense",
            "updated_at": "2026-11-18T19:27:20.982Z"
        },
        {
            "index": "boon-of-spell-recall",
            "name": "Boon of Spell Recall",
            "type": "epic-boon",
            "prerequisites": {
                "minimum_level": 19,
                "feature_named": "Spellcasting"
            },
            "description": "You gain the following benefits.\n**Ability Score Increase.** Increase your Intelligence, Wisdom, or Charisma score by 1, to a maximum of 30.\n**Free Casting.** Whenever you cast a spell with a level 1–4 spell slot, roll 1d4. If the number you roll is the same as the slot's level, the slot isn't expended.",
            "url": "/api/2024/feats/boon-of-spell-recall",
            "updated_at": "2026-11-18T19:27:20.982Z"
        },
        {
            "index": "boon-of-the-night-spirit",
            "name": "Boon of the Night Spirit",
            "type": "epic-boon",
            "prerequisites": {
                "minimum_level": 19
            },
            "description": "You gain the following benefits.\n**Ability Score Increase.** Increase one ability score of your choice by 1, to a maximum of 30.\n**Merge with Shadows.** While within Dim Light or Darkness, you can give yourself the Invisible condition as a Bonus Action. The condition ends on you immediately after you take an action, a Bonus Action, or a Reaction.\n**Shadowy form.** While within Dim Light or Darkness, you have Resistance to all damage except Psychic and Radiant.",
            "url": "/api/2024/feats/boon-of-the-night-spirit",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "boon-of-truesight",
            "name": "Boon of Truesight",
            "type": "epic-boon",
            "prerequisites": {
                "minimum_level": 19
            },
            "description": "You gain the following benefits.\n**Ability Score Increase.** Increase one ability score of your choice by 1, to a maximum of 30.\n**Truesight.** You have Truesight with a range of 60 feet.",
            "url": "/api/2024/feats/boon-of-truesight",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "defense",
            "name": "Defense",
            "type": "fighting-style",
            "prerequisites": {
                "feature_named": "Fighting Style"
            },
            "description": "While you're wearing Light, Medium, or Heavy armor, you gain a +1 bonus to Armor Class.",
            "url": "/api/2024/feats/defense",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "grappler",
            "name": "Grappler",
            "type": "general",
            "prerequisites": {
                "minimum_level": 4
            },
            "prerequisite_options": {
                "desc": "Strength or Dexterity 13+",
                "type": "ability-scores",
                "choose": 1,
                "from": {
                    "option_set_type": "options_array",
                    "options": [
                        {
                            "option_type": "score_prerequisite",
                            "ability_score": {
                                "index": "str",
                                "name": "STR",
                                "url": "/api/2024/ability-scores/str"
                            },
                            "minimum_score": 13
                        },
                        {
                            "option_type": "score_prerequisite",
                            "ability_score": {
                                "index": "dex",
                                "name": "DEX",
                                "url": "/api/2024/ability-scores/dex"
                            },
                            "minimum_score": 13
                        }
                    ]
                }
            },
            "description": "You gain the following benefits.\n**Ability Score Increase.** Increase your Strength or Dexterity score by 1, to a maximum of 20.\n**Punch and Grab.** When you hit a creature with an Unarmed Strike as part of the Attack action on your turn, you can use both the Damage and the Grapple option. You can use this benefit only once per turn.\n**Attack Advantage.** You have Advantage on attack rolls against a creature Grappled by you.\n**Fast Wrestler.** You don't have to spend extra movement to move a creature Grappled by you if the creature is your size or smaller.",
            "url": "/api/2024/feats/grappler",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "great-weapon-fighting",
            "name": "Great Weapon Fighting",
            "type": "fighting-style",
            "prerequisites": {
                "feature_named": "Fighting Style"
            },
            "description": "When you roll damage for an attack you make with a Melee weapon that you are holding with two hands, you can treat any 1 or 2 on a damage die as a 3. The weapon must have the Two-Handed or Versatile property to gain this benefit.",
            "url": "/api/2024/feats/great-weapon-fighting",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "magic-initiate",
            "name": "Magic Initiate",
            "description": "You gain the following benefits.\n**Two Cantrips.** You learn two cantrips of your choice from the Cleric, Druid, or Wizard spell list. Intelligence, Wisdom, or Charisma is your spellcasting ability for this feat's spells (choose when you select this feat).\n**Level 1 Spell.** Choose a level 1 spell from the same list you selected for this feat's cantrips. You always have that spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast the spell using any spell slots you have.\n**Spell Change.** Whenever you gain a new level, you can replace one of the spells you chose for this feat with a different spell of the same level from the chosen spell list.",
            "repeatable": "You can take this feat more than once, but you must choose a different spell list each time.",
            "type": "origin",
            "url": "/api/2024/feats/magic-initiate",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "savage-attacker",
            "name": "Savage Attacker",
            "description": "You've trained to deal particularly damaging strikes. Once per turn when you hit a target with a weapon, you can roll the weapon's damage dice twice and use either roll against the target.",
            "type": "origin",
            "url": "/api/2024/feats/savage-attacker",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "skilled",
            "name": "Skilled",
            "description": "You gain proficiency in any combination of three skills or tools of your choice.",
            "repeatable": "You can take this feat more than once.",
            "type": "origin",
            "url": "/api/2024/feats/skilled",
            "updated_at": "2026-04-23T07:06:27.241Z"
        },
        {
            "index": "two-weapon-fighting",
            "name": "Two-Weapon Fighting",
            "type": "fighting-style",
            "prerequisites": {
                "feature_named": "Fighting Style"
            },
            "description": "When you make an extra attack as a result of using a weapon that has the Light property, you can add your ability modifier to the damage of that attack if you aren't already adding it to the damage.",
            "url": "/api/2024/feats/two-weapon-fighting",
            "updated_at": "2026-11-18T19:27:20.982Z"
        }
    ],
    "classes": [
        {
            "index": "barbarian",
            "name": "Barbarian",
            "primary_ability": {
                "desc": "Strength",
                "ability_scores": [
                    {
                        "index": "str",
                        "name": "STR",
                        "url": "/api/2024/ability-scores/str"
                    }
                ]
            },
            "hit_die": 12,
            "proficiency_choices": [
                {
                    "desc": "Choose 2: Animal Handling, Athletics, Intimidation, Nature, Perception, or Survival",
                    "choose": 2,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-animal-handling",
                                    "name": "Skill: Animal Handling",
                                    "url": "/api/2024/proficiencies/skill-animal-handling"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-athletics",
                                    "name": "Skill: Athletics",
                                    "url": "/api/2024/proficiencies/skill-athletics"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-intimidation",
                                    "name": "Skill: Intimidation",
                                    "url": "/api/2024/proficiencies/skill-intimidation"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-nature",
                                    "name": "Skill: Nature",
                                    "url": "/api/2024/proficiencies/skill-nature"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-perception",
                                    "name": "Skill: Perception",
                                    "url": "/api/2024/proficiencies/skill-perception"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-survival",
                                    "name": "Skill: Survival",
                                    "url": "/api/2024/proficiencies/skill-survival"
                                }
                            }
                        ]
                    }
                }
            ],
            "proficiencies": [
                {
                    "index": "light-armor",
                    "name": "Light Armor",
                    "url": "/api/2024/proficiencies/light-armor"
                },
                {
                    "index": "medium-armor",
                    "name": "Medium Armor",
                    "url": "/api/2024/proficiencies/medium-armor"
                },
                {
                    "index": "shields",
                    "name": "Shields",
                    "url": "/api/2024/proficiencies/shields"
                },
                {
                    "index": "simple-weapons",
                    "name": "Simple Weapons",
                    "url": "/api/2024/proficiencies/simple-weapons"
                },
                {
                    "index": "martial-weapons",
                    "name": "Martial Weapons",
                    "url": "/api/2024/proficiencies/martial-weapons"
                },
                {
                    "index": "saving-throw-str",
                    "name": "Saving Throw: STR",
                    "url": "/api/2024/proficiencies/saving-throw-str"
                },
                {
                    "index": "saving-throw-con",
                    "name": "Saving Throw: CON",
                    "url": "/api/2024/proficiencies/saving-throw-con"
                }
            ],
            "saving_throws": [
                {
                    "index": "str",
                    "name": "STR",
                    "url": "/api/2024/ability-scores/str"
                },
                {
                    "index": "con",
                    "name": "CON",
                    "url": "/api/2024/ability-scores/con"
                }
            ],
            "starting_equipment_options": [
                {
                    "desc": "(a) Greataxe, 4 Handaxes, Explorer's Pack, and 15 GP or (b) 75 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "greataxe",
                                            "name": "Greataxe",
                                            "url": "/api/2024/equipment/greataxe"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 4,
                                        "of": {
                                            "index": "handaxe",
                                            "name": "Handaxe",
                                            "url": "/api/2024/equipment/handaxe"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "explorers-pack",
                                            "name": "Explorer's Pack",
                                            "url": "/api/2024/equipment/explorers-pack"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 15,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 75,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "class_levels": "/api/2024/classes/barbarian/levels",
            "multi_classing": {
                "prerequisites": [
                    {
                        "ability_score": {
                            "index": "str",
                            "name": "STR",
                            "url": "/api/2024/ability-scores/str"
                        },
                        "minimum_score": 13
                    }
                ],
                "proficiencies": [
                    {
                        "index": "shields",
                        "name": "Shields",
                        "url": "/api/2024/proficiencies/shields"
                    },
                    {
                        "index": "martial-weapons",
                        "name": "Martial Weapons",
                        "url": "/api/2024/proficiencies/martial-weapons"
                    }
                ],
                "proficiency_choices": []
            },
            "subclasses": [
                {
                    "index": "path-of-the-berserker",
                    "name": "Path of the Berserker",
                    "url": "/api/2024/subclasses/path-of-the-berserker"
                }
            ],
            "url": "/api/2024/classes/barbarian",
            "updated_at": "2026-04-25T18:44:21.214Z"
        },
        {
            "index": "bard",
            "name": "Bard",
            "primary_ability": {
                "desc": "Charisma",
                "ability_scores": [
                    {
                        "index": "cha",
                        "name": "CHA",
                        "url": "/api/2024/ability-scores/cha"
                    }
                ]
            },
            "hit_die": 8,
            "proficiency_choices": [
                {
                    "desc": "Choose any 3 skills",
                    "choose": 3,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-acrobatics",
                                    "name": "Skill: Acrobatics",
                                    "url": "/api/2024/proficiencies/skill-acrobatics"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-animal-handling",
                                    "name": "Skill: Animal Handling",
                                    "url": "/api/2024/proficiencies/skill-animal-handling"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-arcana",
                                    "name": "Skill: Arcana",
                                    "url": "/api/2024/proficiencies/skill-arcana"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-athletics",
                                    "name": "Skill: Athletics",
                                    "url": "/api/2024/proficiencies/skill-athletics"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-deception",
                                    "name": "Skill: Deception",
                                    "url": "/api/2024/proficiencies/skill-deception"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-history",
                                    "name": "Skill: History",
                                    "url": "/api/2024/proficiencies/skill-history"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-insight",
                                    "name": "Skill: Insight",
                                    "url": "/api/2024/proficiencies/skill-insight"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-intimidation",
                                    "name": "Skill: Intimidation",
                                    "url": "/api/2024/proficiencies/skill-intimidation"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-investigation",
                                    "name": "Skill: Investigation",
                                    "url": "/api/2024/proficiencies/skill-investigation"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-medicine",
                                    "name": "Skill: Medicine",
                                    "url": "/api/2024/proficiencies/skill-medicine"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-nature",
                                    "name": "Skill: Nature",
                                    "url": "/api/2024/proficiencies/skill-nature"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-perception",
                                    "name": "Skill: Perception",
                                    "url": "/api/2024/proficiencies/skill-perception"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-performance",
                                    "name": "Skill: Performance",
                                    "url": "/api/2024/proficiencies/skill-performance"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-persuasion",
                                    "name": "Skill: Persuasion",
                                    "url": "/api/2024/proficiencies/skill-persuasion"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-religion",
                                    "name": "Skill: Religion",
                                    "url": "/api/2024/proficiencies/skill-religion"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-sleight-of-hand",
                                    "name": "Skill: Sleight of Hand",
                                    "url": "/api/2024/proficiencies/skill-sleight-of-hand"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-stealth",
                                    "name": "Skill: Stealth",
                                    "url": "/api/2024/proficiencies/skill-stealth"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-survival",
                                    "name": "Skill: Survival",
                                    "url": "/api/2024/proficiencies/skill-survival"
                                }
                            }
                        ]
                    }
                },
                {
                    "desc": "Three musical instruments of your choice",
                    "choose": 3,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "bagpipes",
                                    "name": "Bagpipes",
                                    "url": "/api/2024/proficiencies/bagpipes"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "drum",
                                    "name": "Drum",
                                    "url": "/api/2024/proficiencies/drum"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "dulcimer",
                                    "name": "Dulcimer",
                                    "url": "/api/2024/proficiencies/dulcimer"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "flute",
                                    "name": "Flute",
                                    "url": "/api/2024/proficiencies/flute"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "lute",
                                    "name": "Lute",
                                    "url": "/api/2024/proficiencies/lute"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "lyre",
                                    "name": "Lyre",
                                    "url": "/api/2024/proficiencies/lyre"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "horn",
                                    "name": "Horn",
                                    "url": "/api/2024/proficiencies/horn"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "pan-flute",
                                    "name": "Pan flute",
                                    "url": "/api/2024/proficiencies/pan-flute"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "shawm",
                                    "name": "Shawm",
                                    "url": "/api/2024/proficiencies/shawm"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "viol",
                                    "name": "Viol",
                                    "url": "/api/2024/proficiencies/viol"
                                }
                            }
                        ]
                    }
                }
            ],
            "proficiencies": [
                {
                    "index": "light-armor",
                    "name": "Light Armor",
                    "url": "/api/2024/proficiencies/light-armor"
                },
                {
                    "index": "simple-weapons",
                    "name": "Simple Weapons",
                    "url": "/api/2024/proficiencies/simple-weapons"
                },
                {
                    "index": "saving-throw-dex",
                    "name": "Saving Throw: DEX",
                    "url": "/api/2024/proficiencies/saving-throw-dex"
                },
                {
                    "index": "saving-throw-cha",
                    "name": "Saving Throw: CHA",
                    "url": "/api/2024/proficiencies/saving-throw-cha"
                }
            ],
            "saving_throws": [
                {
                    "index": "dex",
                    "name": "DEX",
                    "url": "/api/2024/ability-scores/dex"
                },
                {
                    "index": "cha",
                    "name": "CHA",
                    "url": "/api/2024/ability-scores/cha"
                }
            ],
            "starting_equipment_options": [
                {
                    "desc": "(a) Leather Armor, 2 Daggers, Musical Instrument of your choice, Entertainer’s Pack, and 19 GP; or (b) 90 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "leather-armor",
                                            "name": "Leather Armor",
                                            "url": "/api/2024/equipment/leather-armor"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 2,
                                        "of": {
                                            "index": "dagger",
                                            "name": "Dagger",
                                            "url": "/api/2024/equipment/dagger"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "entertainers-pack",
                                            "name": "Entertainer's Pack",
                                            "url": "/api/2024/equipment/entertainers-pack"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 19,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 90,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "class_levels": "/api/2024/classes/bard/levels",
            "multi_classing": {
                "prerequisites": [
                    {
                        "ability_score": {
                            "index": "cha",
                            "name": "CHA",
                            "url": "/api/2024/ability-scores/cha"
                        },
                        "minimum_score": 13
                    }
                ],
                "proficiencies": [
                    {
                        "index": "light-armor",
                        "name": "Light Armor",
                        "url": "/api/2024/proficiencies/light-armor"
                    }
                ],
                "proficiency_choices": [
                    {
                        "desc": "skill",
                        "choose": 1,
                        "type": "proficiencies",
                        "from": {
                            "option_set_type": "options_array",
                            "options": [
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-acrobatics",
                                        "name": "Skill: Acrobatics",
                                        "url": "/api/2024/proficiencies/skill-acrobatics"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-animal-handling",
                                        "name": "Skill: Animal Handling",
                                        "url": "/api/2024/proficiencies/skill-animal-handling"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-arcana",
                                        "name": "Skill: Arcana",
                                        "url": "/api/2024/proficiencies/skill-arcana"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-athletics",
                                        "name": "Skill: Athletics",
                                        "url": "/api/2024/proficiencies/skill-athletics"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-deception",
                                        "name": "Skill: Deception",
                                        "url": "/api/2024/proficiencies/skill-deception"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-history",
                                        "name": "Skill: History",
                                        "url": "/api/2024/proficiencies/skill-history"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-insight",
                                        "name": "Skill: Insight",
                                        "url": "/api/2024/proficiencies/skill-insight"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-intimidation",
                                        "name": "Skill: Intimidation",
                                        "url": "/api/2024/proficiencies/skill-intimidation"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-investigation",
                                        "name": "Skill: Investigation",
                                        "url": "/api/2024/proficiencies/skill-investigation"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-medicine",
                                        "name": "Skill: Medicine",
                                        "url": "/api/2024/proficiencies/skill-medicine"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-nature",
                                        "name": "Skill: Nature",
                                        "url": "/api/2024/proficiencies/skill-nature"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-perception",
                                        "name": "Skill: Perception",
                                        "url": "/api/2024/proficiencies/skill-perception"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-performance",
                                        "name": "Skill: Performance",
                                        "url": "/api/2024/proficiencies/skill-performance"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-persuasion",
                                        "name": "Skill: Persuasion",
                                        "url": "/api/2024/proficiencies/skill-persuasion"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-religion",
                                        "name": "Skill: Religion",
                                        "url": "/api/2024/proficiencies/skill-religion"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-sleight-of-hand",
                                        "name": "Skill: Sleight of Hand",
                                        "url": "/api/2024/proficiencies/skill-sleight-of-hand"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-stealth",
                                        "name": "Skill: Stealth",
                                        "url": "/api/2024/proficiencies/skill-stealth"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-survival",
                                        "name": "Skill: Survival",
                                        "url": "/api/2024/proficiencies/skill-survival"
                                    }
                                }
                            ]
                        }
                    },
                    {
                        "desc": "musical instrument",
                        "choose": 1,
                        "type": "proficiencies",
                        "from": {
                            "option_set_type": "options_array",
                            "options": [
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "bagpipes",
                                        "name": "Bagpipes",
                                        "url": "/api/2024/proficiencies/bagpipes"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "drum",
                                        "name": "Drum",
                                        "url": "/api/2024/proficiencies/drum"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "dulcimer",
                                        "name": "Dulcimer",
                                        "url": "/api/2024/proficiencies/dulcimer"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "flute",
                                        "name": "Flute",
                                        "url": "/api/2024/proficiencies/flute"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "lute",
                                        "name": "Lute",
                                        "url": "/api/2024/proficiencies/lute"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "lyre",
                                        "name": "Lyre",
                                        "url": "/api/2024/proficiencies/lyre"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "horn",
                                        "name": "Horn",
                                        "url": "/api/2024/proficiencies/horn"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "pan-flute",
                                        "name": "Pan flute",
                                        "url": "/api/2024/proficiencies/pan-flute"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "shawm",
                                        "name": "Shawm",
                                        "url": "/api/2024/proficiencies/shawm"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "viol",
                                        "name": "Viol",
                                        "url": "/api/2024/proficiencies/viol"
                                    }
                                }
                            ]
                        }
                    }
                ]
            },
            "subclasses": [
                {
                    "index": "college-of-lore",
                    "name": "College of Lore",
                    "url": "/api/2024/subclasses/college-of-lore"
                }
            ],
            "spellcasting": {
                "level": 1,
                "spellcasting_ability": {
                    "index": "cha",
                    "name": "CHA",
                    "url": "/api/2024/ability-scores/cha"
                },
                "info": [
                    {
                        "name": "Cantrips",
                        "desc": [
                            "You know two cantrips of your choice from the Bard spell list. Dancing Lights and Vicious Mockery are recommended.",
                            "Whenever you gain a Bard level, you can replace one of your cantrips with another cantrip of your choice from the Bard spell list.",
                            "When you reach Bard levels 4 and 10, you learn another cantrip of your choice from the Bard spell list, as shown in the Cantrips column of the Bard Features table."
                        ]
                    },
                    {
                        "name": "Spell Slots",
                        "desc": [
                            "The Bard Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest."
                        ]
                    },
                    {
                        "name": "Prepared Spells of Level 1+",
                        "desc": [
                            "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose four level 1 spells from the Bard spell list. Charm Person, Color Spray, Dissonant Whispers, and Healing Word are recommended.",
                            "The number of spells on your list increases as you gain Bard levels, as shown in the Prepared Spells column of the Bard Features table. Whenever that number increases, choose additional spells from the Bard spell list until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which you have spell slots. For example, if you're a level 3 Bard, your list of prepared spells can include six spells of levels 1 and 2 in any combination.",
                            "If another Bard feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Bard spells for you."
                        ]
                    },
                    {
                        "name": "Changing Your Prepared Spells",
                        "desc": [
                            "Whenever you gain a Bard level, you can replace one spell on your list with another Bard spell for which you have spell slots."
                        ]
                    },
                    {
                        "name": "Spellcasting Ability",
                        "desc": [
                            "Charisma is your spellcasting ability for your Bard spells."
                        ]
                    },
                    {
                        "name": "Spellcasting Focus",
                        "desc": [
                            "You can use a Musical Instrument as a Spellcasting Focus for your Bard spells."
                        ]
                    }
                ]
            },
            "spells": "/api/2024/classes/bard/spells",
            "url": "/api/2024/classes/bard",
            "updated_at": "2026-04-25T18:44:21.214Z"
        },
        {
            "index": "cleric",
            "name": "Cleric",
            "primary_ability": {
                "desc": "Wisdom",
                "ability_scores": [
                    {
                        "index": "wis",
                        "name": "WIS",
                        "url": "/api/2024/ability-scores/wis"
                    }
                ]
            },
            "hit_die": 8,
            "proficiency_choices": [
                {
                    "desc": "Choose 2: History, Insight, Medicine, Persuasion, or Religion",
                    "choose": 2,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-history",
                                    "name": "Skill: History",
                                    "url": "/api/2024/proficiencies/skill-history"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-insight",
                                    "name": "Skill: Insight",
                                    "url": "/api/2024/proficiencies/skill-insight"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-medicine",
                                    "name": "Skill: Medicine",
                                    "url": "/api/2024/proficiencies/skill-medicine"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-persuasion",
                                    "name": "Skill: Persuasion",
                                    "url": "/api/2024/proficiencies/skill-persuasion"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-religion",
                                    "name": "Skill: Religion",
                                    "url": "/api/2024/proficiencies/skill-religion"
                                }
                            }
                        ]
                    }
                }
            ],
            "proficiencies": [
                {
                    "index": "light-armor",
                    "name": "Light Armor",
                    "url": "/api/2024/proficiencies/light-armor"
                },
                {
                    "index": "medium-armor",
                    "name": "Medium Armor",
                    "url": "/api/2024/proficiencies/medium-armor"
                },
                {
                    "index": "shields",
                    "name": "Shields",
                    "url": "/api/2024/proficiencies/shields"
                },
                {
                    "index": "simple-weapons",
                    "name": "Simple Weapons",
                    "url": "/api/2024/proficiencies/simple-weapons"
                },
                {
                    "index": "saving-throw-wis",
                    "name": "Saving Throw: WIS",
                    "url": "/api/2024/proficiencies/saving-throw-wis"
                },
                {
                    "index": "saving-throw-cha",
                    "name": "Saving Throw: CHA",
                    "url": "/api/2024/proficiencies/saving-throw-cha"
                }
            ],
            "saving_throws": [
                {
                    "index": "wis",
                    "name": "WIS",
                    "url": "/api/2024/ability-scores/wis"
                },
                {
                    "index": "cha",
                    "name": "CHA",
                    "url": "/api/2024/ability-scores/cha"
                }
            ],
            "starting_equipment_options": [
                {
                    "desc": "(a) Chain Shirt, Shield, Mace, Holy Symbol, Priest's Pack, and 7 GP; or (b) 110 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "chain-shirt",
                                            "name": "Chain Shirt",
                                            "url": "/api/2024/equipment/chain-shirt"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "shield",
                                            "name": "Shield",
                                            "url": "/api/2024/equipment/shield"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "mace",
                                            "name": "Mace",
                                            "url": "/api/2024/equipment/mace"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "holy-symbols",
                                            "name": "Holy Symbols",
                                            "url": "/api/2024/equipment-categories/holy-symbols"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "priests-pack",
                                            "name": "Priest's Pack",
                                            "url": "/api/2024/equipment/priests-pack"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 7,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 110,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "class_levels": "/api/2024/classes/cleric/levels",
            "multi_classing": {
                "prerequisites": [
                    {
                        "ability_score": {
                            "index": "wis",
                            "name": "WIS",
                            "url": "/api/2024/ability-scores/wis"
                        },
                        "minimum_score": 13
                    }
                ],
                "proficiencies": [
                    {
                        "index": "light-armor",
                        "name": "Light Armor",
                        "url": "/api/2024/proficiencies/light-armor"
                    },
                    {
                        "index": "medium-armor",
                        "name": "Medium Armor",
                        "url": "/api/2024/proficiencies/medium-armor"
                    },
                    {
                        "index": "shields",
                        "name": "Shields",
                        "url": "/api/2024/proficiencies/shields"
                    }
                ],
                "proficiency_choices": []
            },
            "subclasses": [
                {
                    "index": "life-domain",
                    "name": "Life Domain",
                    "url": "/api/2024/subclasses/life-domain"
                }
            ],
            "spellcasting": {
                "level": 1,
                "spellcasting_ability": {
                    "index": "wis",
                    "name": "WIS",
                    "url": "/api/2024/ability-scores/wis"
                },
                "info": [
                    {
                        "name": "Cantrips",
                        "desc": [
                            "You know three cantrips of your choice from the Cleric spell list. Guidance, Sacred Flame, and Thaumaturgy are recommended.",
                            "Whenever you gain a Cleric level, you can replace one of your cantrips with another cantrip of your choice from the Cleric spell list.",
                            "When you reach Cleric levels 4 and 10, you can learn another cantrip of your choice from the Cleric spell list, as shown in the Cantrips column of the Cleric Features table."
                        ]
                    },
                    {
                        "name": "Spell Slots",
                        "desc": [
                            "The Cleric Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest."
                        ]
                    },
                    {
                        "name": "Prepared Spells of Level 1+",
                        "desc": [
                            "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose four level 1 spells from the Cleric spell list. Bless, Cure Wounds, Guiding Bolt, and Shield of Faith are recommended.",
                            "The number of spells on your list increases as you gain Cleric levels, as shown in the Prepared Spells column of the Cleric Features table. Whenever that number increases, choose additional spells from the Cleric spell list until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which oyu have spell slots. For example, if you're a level 3 Cleric, your list of prepared spells can include six spells of levels 1 and 2 in any combination.",
                            "If another Cleric feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Cleric spells for you."
                        ]
                    },
                    {
                        "name": "Changing Your Prepared Spells",
                        "desc": [
                            "Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells there with other Cleric spells for which you have spell slots."
                        ]
                    },
                    {
                        "name": "Spellcasting Ability",
                        "desc": [
                            "Wisdom is your spellcasting ability for your Cleric spells."
                        ]
                    },
                    {
                        "name": "Spellcasting Focus",
                        "desc": [
                            "You can use a Holy Symbol as a Spellcasting Focus for your Cleric spells."
                        ]
                    }
                ]
            },
            "spells": "/api/2024/classes/cleric/spells",
            "url": "/api/2024/classes/cleric",
            "updated_at": "2026-04-25T18:44:21.214Z"
        },
        {
            "index": "druid",
            "name": "Druid",
            "primary_ability": {
                "desc": "Wisdom",
                "ability_scores": [
                    {
                        "index": "wis",
                        "name": "WIS",
                        "url": "/api/2024/ability-scores/wis"
                    }
                ]
            },
            "hit_die": 8,
            "proficiency_choices": [
                {
                    "desc": "Choose 2: Arcana, Animal Handling, Insight, Medicine, Nature, Perception, Religion, or Survival",
                    "choose": 2,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-arcana",
                                    "name": "Skill: Arcana",
                                    "url": "/api/2024/proficiencies/skill-arcana"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-animal-handling",
                                    "name": "Skill: Animal Handling",
                                    "url": "/api/2024/proficiencies/skill-animal-handling"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-insight",
                                    "name": "Skill: Insight",
                                    "url": "/api/2024/proficiencies/skill-insight"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-medicine",
                                    "name": "Skill: Medicine",
                                    "url": "/api/2024/proficiencies/skill-medicine"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-nature",
                                    "name": "Skill: Nature",
                                    "url": "/api/2024/proficiencies/skill-nature"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-perception",
                                    "name": "Skill: Perception",
                                    "url": "/api/2024/proficiencies/skill-perception"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-religion",
                                    "name": "Skill: Religion",
                                    "url": "/api/2024/proficiencies/skill-religion"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-survival",
                                    "name": "Skill: Survival",
                                    "url": "/api/2024/proficiencies/skill-survival"
                                }
                            }
                        ]
                    }
                }
            ],
            "proficiencies": [
                {
                    "index": "light-armor",
                    "name": "Light Armor",
                    "url": "/api/2024/proficiencies/light-armor"
                },
                {
                    "index": "shields",
                    "name": "Shields",
                    "url": "/api/2024/proficiencies/shields"
                },
                {
                    "index": "simple-weapons",
                    "name": "Simple Weapons",
                    "url": "/api/2024/proficiencies/simple-weapons"
                },
                {
                    "index": "herbalism-kit",
                    "name": "Herbalism Kit",
                    "url": "/api/2024/proficiencies/herbalism-kit"
                },
                {
                    "index": "saving-throw-int",
                    "name": "Saving Throw: INT",
                    "url": "/api/2024/proficiencies/saving-throw-int"
                },
                {
                    "index": "saving-throw-wis",
                    "name": "Saving Throw: WIS",
                    "url": "/api/2024/proficiencies/saving-throw-wis"
                }
            ],
            "saving_throws": [
                {
                    "index": "int",
                    "name": "INT",
                    "url": "/api/2024/ability-scores/int"
                },
                {
                    "index": "wis",
                    "name": "WIS",
                    "url": "/api/2024/ability-scores/wis"
                }
            ],
            "starting_equipment_options": [
                {
                    "desc": "(a) Leather Armor, Shield, Sickle, Druidic Focus (Quarterstaff), Explorer's Pack, Herbalism Kit, and 9 GP; or (a) 50 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "leather-armor",
                                            "name": "Leather Armor",
                                            "url": "/api/2024/equipment/leather-armor"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "shield",
                                            "name": "Shield",
                                            "url": "/api/2024/equipment/shield"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "sickle",
                                            "name": "Sickle",
                                            "url": "/api/2024/equipment/sickle"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "quarterstaff",
                                            "name": "Quarterstaff",
                                            "url": "/api/2024/equipment/quarterstaff"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "explorers-pack",
                                            "name": "Explorer's Pack",
                                            "url": "/api/2024/equipment/explorers-pack"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "herbalism-kit",
                                            "name": "Herbalism Kit",
                                            "url": "/api/2024/equipment/herbalism-kit"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 9,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 50,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "class_levels": "/api/2024/classes/druid/levels",
            "multi_classing": {
                "prerequisites": [
                    {
                        "ability_score": {
                            "index": "wis",
                            "name": "WIS",
                            "url": "/api/2024/ability-scores/wis"
                        },
                        "minimum_score": 13
                    }
                ],
                "proficiencies": [
                    {
                        "index": "light-armor",
                        "name": "Light Armor",
                        "url": "/api/2024/proficiencies/light-armor"
                    },
                    {
                        "index": "shields",
                        "name": "Shields",
                        "url": "/api/2024/proficiencies/shields"
                    }
                ],
                "proficiency_choices": []
            },
            "subclasses": [
                {
                    "index": "circle-of-the-land",
                    "name": "Circle of the Land",
                    "url": "/api/2024/subclasses/circle-of-the-land"
                }
            ],
            "spellcasting": {
                "level": 1,
                "spellcasting_ability": {
                    "index": "wis",
                    "name": "WIS",
                    "url": "/api/2024/ability-scores/wis"
                },
                "info": [
                    {
                        "name": "Cantrips",
                        "desc": [
                            "You know two cantrips of your choice from the Druid spell list. Druidcraft and Produce Flame are recommended.",
                            "Whenever you gain a Druid level, you can replace one of your cantrips with another cantrip of your choice from the Druid spell list.",
                            "When you reach Druid levels 4 and 10, you learn another cantrip of your choice from the Druid spell list, as shown in the Cantrips column of the Druid Features table."
                        ]
                    },
                    {
                        "name": "Spell Slots",
                        "desc": [
                            "The Druid Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest."
                        ]
                    },
                    {
                        "name": "Prepared Spells of Level 1+",
                        "desc": [
                            "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose four level 1 spells from the Druid spell list. Animal Friendship, Cure Wounds, Faerie Fire, and Thunderwave are recommended.",
                            "The number of spells on your list increases as you gain Druid levels, as shown in the Prepared Spells column of the Druid Features table. Whenever that number increases, choose additional spells from the Druid spell list until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which you have spell slots. For example, if you're a level 3 Druid, your list of prepared spells can include six spells of levels 1 and 2 in any combination.",
                            "If another Druid feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Druid spells for you."
                        ]
                    },
                    {
                        "name": "Changing Your Prepared Spells",
                        "desc": [
                            "Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells with other Druid spells for which you have spell slots."
                        ]
                    },
                    {
                        "name": "Spellcasting Ability",
                        "desc": [
                            "Wisdom is your spellcasting ability for your Druid spells."
                        ]
                    },
                    {
                        "name": "Spellcasting Focus",
                        "desc": [
                            "You can use a Druidic Focus as a Spellcasting Focus for your Druid spells."
                        ]
                    }
                ]
            },
            "spells": "/api/2024/classes/druid/spells",
            "url": "/api/2024/classes/druid",
            "updated_at": "2026-04-25T18:44:21.214Z"
        },
        {
            "index": "fighter",
            "name": "Fighter",
            "primary_ability": {
                "desc": "Strength or Dexterity",
                "ability_score_options": {
                    "choose": 1,
                    "type": "ability_scores",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "str",
                                    "name": "STR",
                                    "url": "/api/2024/ability-scores/str"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "dex",
                                    "name": "DEX",
                                    "url": "/api/2024/ability-scores/dex"
                                }
                            }
                        ]
                    }
                },
                "ability_scores": []
            },
            "hit_die": 10,
            "proficiency_choices": [
                {
                    "desc": "Choose 2: Acrobatics, Animal Handling, Athletics, History, Insight, Intimidation, Persuasion, Perception, or Survival",
                    "choose": 2,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-acrobatics",
                                    "name": "Skill: Acrobatics",
                                    "url": "/api/2024/proficiencies/skill-acrobatics"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-animal-handling",
                                    "name": "Skill: Animal Handling",
                                    "url": "/api/2024/proficiencies/skill-animal-handling"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-athletics",
                                    "name": "Skill: Athletics",
                                    "url": "/api/2024/proficiencies/skill-athletics"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-history",
                                    "name": "Skill: History",
                                    "url": "/api/2024/proficiencies/skill-history"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-insight",
                                    "name": "Skill: Insight",
                                    "url": "/api/2024/proficiencies/skill-insight"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-intimidation",
                                    "name": "Skill: Intimidation",
                                    "url": "/api/2024/proficiencies/skill-intimidation"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-persuasion",
                                    "name": "Skill: Persuasion",
                                    "url": "/api/2024/proficiencies/skill-persuasion"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-perception",
                                    "name": "Skill: Perception",
                                    "url": "/api/2024/proficiencies/skill-perception"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-survival",
                                    "name": "Skill: Survival",
                                    "url": "/api/2024/proficiencies/skill-survival"
                                }
                            }
                        ]
                    }
                }
            ],
            "proficiencies": [
                {
                    "index": "all-armor",
                    "name": "All armor",
                    "url": "/api/2024/proficiencies/all-armor"
                },
                {
                    "index": "shields",
                    "name": "Shields",
                    "url": "/api/2024/proficiencies/shields"
                },
                {
                    "index": "simple-weapons",
                    "name": "Simple Weapons",
                    "url": "/api/2024/proficiencies/simple-weapons"
                },
                {
                    "index": "martial-weapons",
                    "name": "Martial Weapons",
                    "url": "/api/2024/proficiencies/martial-weapons"
                },
                {
                    "index": "saving-throw-str",
                    "name": "Saving Throw: STR",
                    "url": "/api/2024/proficiencies/saving-throw-str"
                },
                {
                    "index": "saving-throw-con",
                    "name": "Saving Throw: CON",
                    "url": "/api/2024/proficiencies/saving-throw-con"
                }
            ],
            "saving_throws": [
                {
                    "index": "str",
                    "name": "STR",
                    "url": "/api/2024/ability-scores/str"
                },
                {
                    "index": "con",
                    "name": "CON",
                    "url": "/api/2024/ability-scores/con"
                }
            ],
            "starting_equipment_options": [
                {
                    "desc": "(a) Chain Mail, Greatsword, Flail, 8 Javelins, Dungeoneer’s Pack, and 4 GP; (b) Studded Leather Armor, Scimitar, Shortsword, Longbow, 20 Arrows, Quiver, Dungeoneer’s Pack, and 11 GP; or (c) 155 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "chain-mail",
                                            "name": "Chain Mail",
                                            "url": "/api/2024/equipment/chain-mail"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "greatsword",
                                            "name": "Greatsword",
                                            "url": "/api/2024/equipment/greatsword"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "flail",
                                            "name": "Flail",
                                            "url": "/api/2024/equipment/flail"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 8,
                                        "of": {
                                            "index": "javelin",
                                            "name": "Javelin",
                                            "url": "/api/2024/equipment/javelin"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "dungeoneer-pack",
                                            "name": "Dungeoneer's Pack",
                                            "url": "/api/2024/equipment/dungeoneer-pack"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 4,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "studded-leather-armor",
                                            "name": "Studded Leather Armor",
                                            "url": "/api/2024/equipment/studded-leather-armor"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "scimitar",
                                            "name": "Scimitar",
                                            "url": "/api/2024/equipment/scimitar"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "shortsword",
                                            "name": "Shortsword",
                                            "url": "/api/2024/equipment/shortsword"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "longbow",
                                            "name": "Longbow",
                                            "url": "/api/2024/equipment/longbow"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 20,
                                        "of": {
                                            "index": "arrows",
                                            "name": "Arrows",
                                            "url": "/api/2024/equipment/arrows"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "quiver",
                                            "name": "Quiver",
                                            "url": "/api/2024/equipment/quiver"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "dungeoneer-pack",
                                            "name": "Dungeoneer's Pack",
                                            "url": "/api/2024/equipment/dungeoneer-pack"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 11,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 155,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "class_levels": "/api/2024/classes/fighter/levels",
            "multi_classing": {
                "prerequisite_options": {
                    "type": "ability-scores",
                    "choose": 1,
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "score_prerequisite",
                                "ability_score": {
                                    "index": "str",
                                    "name": "STR",
                                    "url": "/api/2024/ability-scores/str"
                                },
                                "minimum_score": 13
                            },
                            {
                                "option_type": "score_prerequisite",
                                "ability_score": {
                                    "index": "dex",
                                    "name": "DEX",
                                    "url": "/api/2024/ability-scores/dex"
                                },
                                "minimum_score": 13
                            }
                        ]
                    }
                },
                "proficiencies": [
                    {
                        "index": "light-armor",
                        "name": "Light Armor",
                        "url": "/api/2024/proficiencies/light-armor"
                    },
                    {
                        "index": "medium-armor",
                        "name": "Medium Armor",
                        "url": "/api/2024/proficiencies/medium-armor"
                    },
                    {
                        "index": "shields",
                        "name": "Shields",
                        "url": "/api/2024/proficiencies/shields"
                    },
                    {
                        "index": "martial-weapons",
                        "name": "Martial Weapons",
                        "url": "/api/2024/proficiencies/martial-weapons"
                    }
                ],
                "prerequisites": [],
                "proficiency_choices": []
            },
            "subclasses": [
                {
                    "index": "champion",
                    "name": "Champion",
                    "url": "/api/2024/subclasses/champion"
                }
            ],
            "url": "/api/2024/classes/fighter",
            "updated_at": "2026-11-18T19:27:20.865Z"
        },
        {
            "index": "monk",
            "name": "Monk",
            "primary_ability": {
                "desc": "Dexterity and Wisdom",
                "ability_scores": [
                    {
                        "index": "dex",
                        "name": "DEX",
                        "url": "/api/2024/ability-scores/dex"
                    },
                    {
                        "index": "wis",
                        "name": "WIS",
                        "url": "/api/2024/ability-scores/wis"
                    }
                ]
            },
            "hit_die": 8,
            "proficiency_choices": [
                {
                    "desc": "Choose 2: Acrobatics, Athletics, History, Insight, Religion, or Stealth",
                    "choose": 2,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-acrobatics",
                                    "name": "Skill: Acrobatics",
                                    "url": "/api/2024/proficiencies/skill-acrobatics"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-athletics",
                                    "name": "Skill: Athletics",
                                    "url": "/api/2024/proficiencies/skill-athletics"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-history",
                                    "name": "Skill: History",
                                    "url": "/api/2024/proficiencies/skill-history"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-insight",
                                    "name": "Skill: Insight",
                                    "url": "/api/2024/proficiencies/skill-insight"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-religion",
                                    "name": "Skill: Religion",
                                    "url": "/api/2024/proficiencies/skill-religion"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-stealth",
                                    "name": "Skill: Stealth",
                                    "url": "/api/2024/proficiencies/skill-stealth"
                                }
                            }
                        ]
                    }
                },
                {
                    "desc": "Choose one type of artisanâ€™s tools or one musical instrument",
                    "type": "proficiencies",
                    "choose": 1,
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "choice",
                                "choice": {
                                    "desc": "artisan's tools",
                                    "type": "proficiencies",
                                    "choose": 1,
                                    "from": {
                                        "option_set_type": "options_array",
                                        "options": [
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "alchemists-supplies",
                                                    "name": "Alchemist's Supplies",
                                                    "url": "/api/2024/proficiencies/alchemists-supplies"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "brewers-supplies",
                                                    "name": "Brewer's Supplies",
                                                    "url": "/api/2024/proficiencies/brewers-supplies"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "tool-calligraphers-supplies",
                                                    "name": "Tool: Calligrapher's Supplies",
                                                    "url": "/api/2024/proficiencies/tool-calligraphers-supplies"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "carpenters-tools",
                                                    "name": "Carpenter's Tools",
                                                    "url": "/api/2024/proficiencies/tool-carpenters-tools"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "cartographers-tools",
                                                    "name": "Cartographer's Tools",
                                                    "url": "/api/2024/proficiencies/tool-cartographers-tools"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "cobblers-tools",
                                                    "name": "Cobbler's Tools",
                                                    "url": "/api/2024/proficiencies/tool-cobblers-tools"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "cooks-utensils",
                                                    "name": "Cook's Utensils",
                                                    "url": "/api/2024/proficiencies/tool-cooks-utensils"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "glassblowers-tools",
                                                    "name": "Glassblower's Tools",
                                                    "url": "/api/2024/proficiencies/tool-glassblowers-tools"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "jewelers-tools",
                                                    "name": "Jeweler's Tools",
                                                    "url": "/api/2024/proficiencies/tool-jewelers-tools"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "leatherworkers-tools",
                                                    "name": "Leatherworker's Tools",
                                                    "url": "/api/2024/proficiencies/tool-leatherworkers-tools"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "masons-tools",
                                                    "name": "Mason's Tools",
                                                    "url": "/api/2024/proficiencies/tool-masons-tools"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "painters-supplies",
                                                    "name": "Painter's Supplies",
                                                    "url": "/api/2024/proficiencies/tool-painters-supplies"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "potters-tools",
                                                    "name": "Potter's Tools",
                                                    "url": "/api/2024/proficiencies/tool-potters-tools"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "smiths-tools",
                                                    "name": "Smith's Tools",
                                                    "url": "/api/2024/proficiencies/tool-smiths-tools"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "tinkers-tools",
                                                    "name": "Tinker's Tools",
                                                    "url": "/api/2024/proficiencies/tool-tinkers-tools"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "weavers-tools",
                                                    "name": "Weaver's Tools",
                                                    "url": "/api/2024/proficiencies/tool-weavers-tools"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "woodcarvers-tools",
                                                    "name": "Woodcarver's Tools",
                                                    "url": "/api/2024/proficiencies/tool-woodcarvers-tools"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "disguise-kit",
                                                    "name": "Disguise Kit",
                                                    "url": "/api/2024/proficiencies/tool-disguise-kit"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "forgery-kit",
                                                    "name": "Forgery Kit",
                                                    "url": "/api/2024/proficiencies/tool-forgery-kit"
                                                }
                                            }
                                        ]
                                    }
                                }
                            },
                            {
                                "option_type": "choice",
                                "choice": {
                                    "desc": "musical instrument",
                                    "type": "proficiencies",
                                    "choose": 1,
                                    "from": {
                                        "option_set_type": "options_array",
                                        "options": [
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "bagpipes",
                                                    "name": "Bagpipes",
                                                    "url": "/api/2024/proficiencies/bagpipes"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "drum",
                                                    "name": "Drum",
                                                    "url": "/api/2024/proficiencies/drum"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "dulcimer",
                                                    "name": "Dulcimer",
                                                    "url": "/api/2024/proficiencies/dulcimer"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "flute",
                                                    "name": "Flute",
                                                    "url": "/api/2024/proficiencies/flute"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "lute",
                                                    "name": "Lute",
                                                    "url": "/api/2024/proficiencies/lute"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "lyre",
                                                    "name": "Lyre",
                                                    "url": "/api/2024/proficiencies/lyre"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "horn",
                                                    "name": "Horn",
                                                    "url": "/api/2024/proficiencies/horn"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "pan-flute",
                                                    "name": "Pan flute",
                                                    "url": "/api/2024/proficiencies/pan-flute"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "shawm",
                                                    "name": "Shawm",
                                                    "url": "/api/2024/proficiencies/shawm"
                                                }
                                            },
                                            {
                                                "option_type": "reference",
                                                "item": {
                                                    "index": "viol",
                                                    "name": "Viol",
                                                    "url": "/api/2024/proficiencies/viol"
                                                }
                                            }
                                        ]
                                    }
                                }
                            }
                        ]
                    }
                }
            ],
            "proficiencies": [
                {
                    "index": "simple-weapons",
                    "name": "Simple Weapons",
                    "url": "/api/2024/proficiencies/simple-weapons"
                },
                {
                    "index": "scimitars",
                    "name": "Scimitars",
                    "url": "/api/2024/proficiencies/scimitars"
                },
                {
                    "index": "shortswords",
                    "name": "Shortswords",
                    "url": "/api/2024/proficiencies/shortswords"
                },
                {
                    "index": "hand-crossbows",
                    "name": "Hand crossbows",
                    "url": "/api/2024/proficiencies/hand-crossbows"
                },
                {
                    "index": "saving-throw-dex",
                    "name": "Saving Throw: DEX",
                    "url": "/api/2024/proficiencies/saving-throw-dex"
                },
                {
                    "index": "saving-throw-str",
                    "name": "Saving Throw: STR",
                    "url": "/api/2024/proficiencies/saving-throw-str"
                }
            ],
            "saving_throws": [
                {
                    "index": "str",
                    "name": "STR",
                    "url": "/api/2024/ability-scores/str"
                },
                {
                    "index": "dex",
                    "name": "DEX",
                    "url": "/api/2024/ability-scores/dex"
                }
            ],
            "starting_equipment_options": [
                {
                    "desc": "(a) Spear, 5 Daggers, Artisan’s Tools or Musical Instrument chosen for the tool proficiency above, Explorer’s Pack, and 11 GP; or (b) 50 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "spear",
                                            "name": "Spear",
                                            "url": "/api/2024/equipment/spear"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 5,
                                        "of": {
                                            "index": "dagger",
                                            "name": "Dagger",
                                            "url": "/api/2024/equipment/dagger"
                                        }
                                    },
                                    {
                                        "option_type": "choice",
                                        "choice": {
                                            "desc": "Artisan’s Tools or Musical Instrument",
                                            "choose": 1,
                                            "type": "equipment",
                                            "from": {
                                                "option_set_type": "options_array",
                                                "options": [
                                                    {
                                                        "option_type": "choice",
                                                        "choice": {
                                                            "desc": "An Artisan's Tool",
                                                            "choose": 1,
                                                            "type": "equipment",
                                                            "from": {
                                                                "option_set_type": "equipment_category",
                                                                "equipment_category": {
                                                                    "index": "artisans-tools",
                                                                    "name": "Artisan's Tools",
                                                                    "url": "/api/2024/equipment-categories/artisans-tools"
                                                                }
                                                            }
                                                        }
                                                    },
                                                    {
                                                        "option_type": "choice",
                                                        "choice": {
                                                            "desc": "A Musical Instrument",
                                                            "choose": 1,
                                                            "type": "equipment",
                                                            "from": {
                                                                "option_set_type": "equipment_category",
                                                                "equipment_category": {
                                                                    "index": "musical-instruments",
                                                                    "name": "Musical Instruments",
                                                                    "url": "/api/2024/equipment-categories/musical-instruments"
                                                                }
                                                            }
                                                        }
                                                    }
                                                ]
                                            }
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "explorers-pack",
                                            "name": "Explorer's Pack",
                                            "url": "/api/2024/equipment/explorers-pack"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 11,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 50,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "class_levels": "/api/2024/classes/monk/levels",
            "multi_classing": {
                "prerequisites": [
                    {
                        "ability_score": {
                            "index": "dex",
                            "name": "DEX",
                            "url": "/api/2024/ability-scores/dex"
                        },
                        "minimum_score": 13
                    },
                    {
                        "ability_score": {
                            "index": "wis",
                            "name": "WIS",
                            "url": "/api/2024/ability-scores/wis"
                        },
                        "minimum_score": 13
                    }
                ],
                "proficiencies": [],
                "proficiency_choices": []
            },
            "subclasses": [
                {
                    "index": "warrior-of-the-open-hand",
                    "name": "Warrior of the Open Hand",
                    "url": "/api/2024/subclasses/warrior-of-the-open-hand"
                }
            ],
            "url": "/api/2024/classes/monk",
            "updated_at": "2026-04-25T18:44:21.215Z"
        },
        {
            "index": "paladin",
            "name": "Paladin",
            "primary_ability": {
                "desc": "Strength and Charisma",
                "ability_scores": [
                    {
                        "index": "str",
                        "name": "STR",
                        "url": "/api/2024/ability-scores/str"
                    },
                    {
                        "index": "cha",
                        "name": "CHA",
                        "url": "/api/2024/ability-scores/cha"
                    }
                ]
            },
            "hit_die": 10,
            "proficiency_choices": [
                {
                    "desc": "Choose 2: Athletics, Insight, Intimidation, Medicine, Persuasion, or Religion",
                    "choose": 2,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-athletics",
                                    "name": "Skill: Athletics",
                                    "url": "/api/2024/proficiencies/skill-athletics"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-insight",
                                    "name": "Skill: Insight",
                                    "url": "/api/2024/proficiencies/skill-insight"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-intimidation",
                                    "name": "Skill: Intimidation",
                                    "url": "/api/2024/proficiencies/skill-intimidation"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-medicine",
                                    "name": "Skill: Medicine",
                                    "url": "/api/2024/proficiencies/skill-medicine"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-persuasion",
                                    "name": "Skill: Persuasion",
                                    "url": "/api/2024/proficiencies/skill-persuasion"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-religion",
                                    "name": "Skill: Religion",
                                    "url": "/api/2024/proficiencies/skill-religion"
                                }
                            }
                        ]
                    }
                }
            ],
            "proficiencies": [
                {
                    "index": "all-armor",
                    "name": "All armor",
                    "url": "/api/2024/proficiencies/all-armor"
                },
                {
                    "index": "shields",
                    "name": "Shields",
                    "url": "/api/2024/proficiencies/shields"
                },
                {
                    "index": "simple-weapons",
                    "name": "Simple Weapons",
                    "url": "/api/2024/proficiencies/simple-weapons"
                },
                {
                    "index": "martial-weapons",
                    "name": "Martial Weapons",
                    "url": "/api/2024/proficiencies/martial-weapons"
                },
                {
                    "index": "saving-throw-wis",
                    "name": "Saving Throw: WIS",
                    "url": "/api/2024/proficiencies/saving-throw-wis"
                },
                {
                    "index": "saving-throw-cha",
                    "name": "Saving Throw: CHA",
                    "url": "/api/2024/proficiencies/saving-throw-cha"
                }
            ],
            "saving_throws": [
                {
                    "index": "wis",
                    "name": "WIS",
                    "url": "/api/2024/ability-scores/wis"
                },
                {
                    "index": "cha",
                    "name": "CHA",
                    "url": "/api/2024/ability-scores/cha"
                }
            ],
            "starting_equipment_options": [
                {
                    "desc": "(a) Chain Mail, Shield, Longsword, 6 Javelins, Holy Symbol, Priest’s Pack, and 9 GP; or (b) 150 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "chain-mail",
                                            "name": "Chain Mail",
                                            "url": "/api/2024/equipment/chain-mail"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "shield",
                                            "name": "Shield",
                                            "url": "/api/2024/equipment/shield"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "longsword",
                                            "name": "Longsword",
                                            "url": "/api/2024/equipment/longsword"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 6,
                                        "of": {
                                            "index": "javelin",
                                            "name": "Javelin",
                                            "url": "/api/2024/equipment/javelin"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "holy-symbols",
                                            "name": "Holy Symbols",
                                            "url": "/api/2024/equipment-categories/holy-symbols"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "priests-pack",
                                            "name": "Priest's Pack",
                                            "url": "/api/2024/equipment/priests-pack"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 9,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 150,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "class_levels": "/api/2024/classes/paladin/levels",
            "multi_classing": {
                "prerequisites": [
                    {
                        "ability_score": {
                            "index": "str",
                            "name": "STR",
                            "url": "/api/2024/ability-scores/str"
                        },
                        "minimum_score": 13
                    },
                    {
                        "ability_score": {
                            "index": "cha",
                            "name": "CHA",
                            "url": "/api/2024/ability-scores/cha"
                        },
                        "minimum_score": 13
                    }
                ],
                "proficiencies": [
                    {
                        "index": "light-armor",
                        "name": "Light Armor",
                        "url": "/api/2024/proficiencies/light-armor"
                    },
                    {
                        "index": "medium-armor",
                        "name": "Medium Armor",
                        "url": "/api/2024/proficiencies/medium-armor"
                    },
                    {
                        "index": "shields",
                        "name": "Shields",
                        "url": "/api/2024/proficiencies/shields"
                    },
                    {
                        "index": "martial-weapons",
                        "name": "Martial Weapons",
                        "url": "/api/2024/proficiencies/martial-weapons"
                    }
                ],
                "proficiency_choices": []
            },
            "subclasses": [
                {
                    "index": "oath-of-devotion",
                    "name": "Oath of Devotion",
                    "url": "/api/2024/subclasses/oath-of-devotion"
                }
            ],
            "spellcasting": {
                "level": 1,
                "spellcasting_ability": {
                    "index": "cha",
                    "name": "CHA",
                    "url": "/api/2024/ability-scores/cha"
                },
                "info": [
                    {
                        "name": "Spell Slots",
                        "desc": [
                            "The Paladin Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest."
                        ]
                    },
                    {
                        "name": "Prepared Spells of Level 1+",
                        "desc": [
                            "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Paladin spells. Heroism and Searing Smite are recommended.",
                            "The number of spells on your list increases as you gain Paladin levels, as shown in the Prepared Spells column of the Paladin Features table. Whenever that number increases, choose additional Paladin spells until the number of spells on your list matches the number in the Paladin Features table. The chosen spells must be of a level for which you have spell slots. For example, if you're a level 5 Paladin, your list of prepared spells can include six Paladin spells of level 1 or 2 in any combination.",
                            "If another Paladin feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Paladin spells for you."
                        ]
                    },
                    {
                        "name": "Changing Your Prepared Spells",
                        "desc": [
                            "Whenever you finish a Long Rest, you can replace one spell on your list with another Paladin spell for which you have spell slots."
                        ]
                    },
                    {
                        "name": "Spellcasting Ability",
                        "desc": [
                            "Charisma is your spellcasting ability for your Paladin spells."
                        ]
                    },
                    {
                        "name": "Spellcasting Focus",
                        "desc": [
                            "You can use a Holy Symbol as a Spellcasting Focus for your Paladin spells."
                        ]
                    }
                ]
            },
            "spells": "/api/2024/classes/paladin/spells",
            "url": "/api/2024/classes/paladin",
            "updated_at": "2026-04-25T18:44:21.215Z"
        },
        {
            "index": "ranger",
            "name": "Ranger",
            "primary_ability": {
                "desc": "Dexterity and Wisdom",
                "ability_scores": [
                    {
                        "index": "dex",
                        "name": "DEX",
                        "url": "/api/2024/ability-scores/dex"
                    },
                    {
                        "index": "wis",
                        "name": "WIS",
                        "url": "/api/2024/ability-scores/wis"
                    }
                ]
            },
            "hit_die": 10,
            "proficiency_choices": [
                {
                    "desc": "Choose 3: Animal Handling, Athletics, Insight, Investigation, Nature, Perception, Stealth, or Survival",
                    "choose": 3,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-animal-handling",
                                    "name": "Skill: Animal Handling",
                                    "url": "/api/2024/proficiencies/skill-animal-handling"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-athletics",
                                    "name": "Skill: Athletics",
                                    "url": "/api/2024/proficiencies/skill-athletics"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-insight",
                                    "name": "Skill: Insight",
                                    "url": "/api/2024/proficiencies/skill-insight"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-investigation",
                                    "name": "Skill: Investigation",
                                    "url": "/api/2024/proficiencies/skill-investigation"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-nature",
                                    "name": "Skill: Nature",
                                    "url": "/api/2024/proficiencies/skill-nature"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-perception",
                                    "name": "Skill: Perception",
                                    "url": "/api/2024/proficiencies/skill-perception"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-stealth",
                                    "name": "Skill: Stealth",
                                    "url": "/api/2024/proficiencies/skill-stealth"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-survival",
                                    "name": "Skill: Survival",
                                    "url": "/api/2024/proficiencies/skill-survival"
                                }
                            }
                        ]
                    }
                }
            ],
            "proficiencies": [
                {
                    "index": "light-armor",
                    "name": "Light Armor",
                    "url": "/api/2024/proficiencies/light-armor"
                },
                {
                    "index": "medium-armor",
                    "name": "Medium Armor",
                    "url": "/api/2024/proficiencies/medium-armor"
                },
                {
                    "index": "shields",
                    "name": "Shields",
                    "url": "/api/2024/proficiencies/shields"
                },
                {
                    "index": "simple-weapons",
                    "name": "Simple Weapons",
                    "url": "/api/2024/proficiencies/simple-weapons"
                },
                {
                    "index": "martial-weapons",
                    "name": "Martial Weapons",
                    "url": "/api/2024/proficiencies/martial-weapons"
                },
                {
                    "index": "saving-throw-dex",
                    "name": "Saving Throw: DEX",
                    "url": "/api/2024/proficiencies/saving-throw-dex"
                },
                {
                    "index": "saving-throw-str",
                    "name": "Saving Throw: STR",
                    "url": "/api/2024/proficiencies/saving-throw-str"
                }
            ],
            "saving_throws": [
                {
                    "index": "str",
                    "name": "STR",
                    "url": "/api/2024/ability-scores/str"
                },
                {
                    "index": "dex",
                    "name": "DEX",
                    "url": "/api/2024/ability-scores/dex"
                }
            ],
            "starting_equipment_options": [
                {
                    "desc": "(a) Studded Leather Armor, Scimitar, Shortsword, Longbow, 20 Arrows, Quiver, Druidic Focus (sprig of mistletoe), Explorer's Pack, and 7 GP; or (b) 150 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "studded-leather-armor",
                                            "name": "Studded Leather Armor",
                                            "url": "/api/2024/equipment/studded-leather-armor"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "scimitar",
                                            "name": "Scimitar",
                                            "url": "/api/2024/equipment/scimitar"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "shortsword",
                                            "name": "Shortsword",
                                            "url": "/api/2024/equipment/shortsword"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "longbow",
                                            "name": "Longbow",
                                            "url": "/api/2024/equipment/longbow"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 20,
                                        "of": {
                                            "index": "arrows",
                                            "name": "Arrows",
                                            "url": "/api/2024/equipment/arrows"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "quiver",
                                            "name": "Quiver",
                                            "url": "/api/2024/equipment/quiver"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "sprig-of-mistletoe",
                                            "name": "Sprig of Mistletoe",
                                            "url": "/api/2024/equipment/sprig-of-mistletoe"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "explorers-pack",
                                            "name": "Explorer's Pack",
                                            "url": "/api/2024/equipment/explorers-pack"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 7,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 150,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "class_levels": "/api/2024/classes/ranger/levels",
            "multi_classing": {
                "prerequisites": [
                    {
                        "ability_score": {
                            "index": "dex",
                            "name": "DEX",
                            "url": "/api/2024/ability-scores/dex"
                        },
                        "minimum_score": 13
                    },
                    {
                        "ability_score": {
                            "index": "wis",
                            "name": "WIS",
                            "url": "/api/2024/ability-scores/wis"
                        },
                        "minimum_score": 13
                    }
                ],
                "proficiencies": [
                    {
                        "index": "light-armor",
                        "name": "Light Armor",
                        "url": "/api/2024/proficiencies/light-armor"
                    },
                    {
                        "index": "medium-armor",
                        "name": "Medium Armor",
                        "url": "/api/2024/proficiencies/medium-armor"
                    },
                    {
                        "index": "shields",
                        "name": "Shields",
                        "url": "/api/2024/proficiencies/shields"
                    },
                    {
                        "index": "martial-weapons",
                        "name": "Martial Weapons",
                        "url": "/api/2024/proficiencies/martial-weapons"
                    }
                ],
                "proficiency_choices": [
                    {
                        "choose": 1,
                        "type": "proficiencies",
                        "from": {
                            "option_set_type": "options_array",
                            "options": [
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-animal-handling",
                                        "name": "Skill: Animal Handling",
                                        "url": "/api/2024/proficiencies/skill-animal-handling"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-athletics",
                                        "name": "Skill: Athletics",
                                        "url": "/api/2024/proficiencies/skill-athletics"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-insight",
                                        "name": "Skill: Insight",
                                        "url": "/api/2024/proficiencies/skill-insight"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-investigation",
                                        "name": "Skill: Investigation",
                                        "url": "/api/2024/proficiencies/skill-investigation"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-nature",
                                        "name": "Skill: Nature",
                                        "url": "/api/2024/proficiencies/skill-nature"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-perception",
                                        "name": "Skill: Perception",
                                        "url": "/api/2024/proficiencies/skill-perception"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-stealth",
                                        "name": "Skill: Stealth",
                                        "url": "/api/2024/proficiencies/skill-stealth"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-survival",
                                        "name": "Skill: Survival",
                                        "url": "/api/2024/proficiencies/skill-survival"
                                    }
                                }
                            ]
                        }
                    }
                ]
            },
            "subclasses": [
                {
                    "index": "hunter",
                    "name": "Hunter",
                    "url": "/api/2024/subclasses/hunter"
                }
            ],
            "spellcasting": {
                "level": 1,
                "spellcasting_ability": {
                    "index": "wis",
                    "name": "WIS",
                    "url": "/api/2024/ability-scores/wis"
                },
                "info": [
                    {
                        "name": "Spell Slots",
                        "desc": [
                            "The Ranger Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest."
                        ]
                    },
                    {
                        "name": "Prepared Spells of Level 1+",
                        "desc": [
                            "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Ranger spells. Cure Wounds and Ensnaring Strike are recommended.",
                            "The number of spells on your list increases as you gain Ranger levels, as shown in the Prepared Spells column of the Ranger Features table. Whenever that number increases, choose additional Ranger spells until the number of spells on your list matches the number in the Ranger Features table. The chosen spells must be of a level for which you have spell slots. For example, if you're a level 5 Ranger, your list of prepared spells can include six Ranger spells of level 1 or 2 in any combination.",
                            "If another Ranger feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Ranger spells for you."
                        ]
                    },
                    {
                        "name": "Changing Your Prepared Spells",
                        "desc": [
                            "Whenever you finish a Long Rest, you can replace one spell on your list with another Ranger spell for which you have spell slots."
                        ]
                    },
                    {
                        "name": "Spellcasting Ability",
                        "desc": [
                            "Wisdom is your spellcasting ability for your Ranger spells."
                        ]
                    },
                    {
                        "name": "Spellcasting Focus",
                        "desc": [
                            "You can use a Druidic Focus as a Spellcasting Focus for your Ranger spells."
                        ]
                    }
                ]
            },
            "spells": "/api/2024/classes/ranger/spells",
            "url": "/api/2024/classes/ranger",
            "updated_at": "2026-04-25T18:44:21.215Z"
        },
        {
            "index": "rogue",
            "name": "Rogue",
            "primary_ability": {
                "desc": "Dexterity",
                "ability_scores": [
                    {
                        "index": "dex",
                        "name": "DEX",
                        "url": "/api/2024/ability-scores/dex"
                    }
                ]
            },
            "hit_die": 8,
            "proficiency_choices": [
                {
                    "desc": "Choose 4: Acrobatics, Athletics, Deception, Insight, Intimidation, Investigation, Perception, Persuasion, Sleight of Hand, or Stealth",
                    "choose": 4,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-acrobatics",
                                    "name": "Skill: Acrobatics",
                                    "url": "/api/2024/proficiencies/skill-acrobatics"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-athletics",
                                    "name": "Skill: Athletics",
                                    "url": "/api/2024/proficiencies/skill-athletics"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-deception",
                                    "name": "Skill: Deception",
                                    "url": "/api/2024/proficiencies/skill-deception"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-insight",
                                    "name": "Skill: Insight",
                                    "url": "/api/2024/proficiencies/skill-insight"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-intimidation",
                                    "name": "Skill: Intimidation",
                                    "url": "/api/2024/proficiencies/skill-intimidation"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-investigation",
                                    "name": "Skill: Investigation",
                                    "url": "/api/2024/proficiencies/skill-investigation"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-perception",
                                    "name": "Skill: Perception",
                                    "url": "/api/2024/proficiencies/skill-perception"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-persuasion",
                                    "name": "Skill: Persuasion",
                                    "url": "/api/2024/proficiencies/skill-persuasion"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-sleight-of-hand",
                                    "name": "Skill: Sleight of Hand",
                                    "url": "/api/2024/proficiencies/skill-sleight-of-hand"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-stealth",
                                    "name": "Skill: Stealth",
                                    "url": "/api/2024/proficiencies/skill-stealth"
                                }
                            }
                        ]
                    }
                }
            ],
            "proficiencies": [
                {
                    "index": "light-armor",
                    "name": "Light Armor",
                    "url": "/api/2024/proficiencies/light-armor"
                },
                {
                    "index": "simple-weapons",
                    "name": "Simple Weapons",
                    "url": "/api/2024/proficiencies/simple-weapons"
                },
                {
                    "index": "rapiers",
                    "name": "Rapiers",
                    "url": "/api/2024/proficiencies/rapiers"
                },
                {
                    "index": "scimitars",
                    "name": "Scimitars",
                    "url": "/api/2024/proficiencies/scimitars"
                },
                {
                    "index": "shortswords",
                    "name": "Shortswords",
                    "url": "/api/2024/proficiencies/shortswords"
                },
                {
                    "index": "whips",
                    "name": "Whips",
                    "url": "/api/2024/proficiencies/whips"
                },
                {
                    "index": "hand-crossbows",
                    "name": "Hand crossbows",
                    "url": "/api/2024/proficiencies/hand-crossbows"
                },
                {
                    "index": "tool-thieves-tools",
                    "name": "Tool: Thieves' Tools",
                    "url": "/api/2024/proficiencies/tool-thieves-tools"
                },
                {
                    "index": "saving-throw-dex",
                    "name": "Saving Throw: DEX",
                    "url": "/api/2024/proficiencies/saving-throw-dex"
                },
                {
                    "index": "saving-throw-int",
                    "name": "Saving Throw: INT",
                    "url": "/api/2024/proficiencies/saving-throw-int"
                }
            ],
            "saving_throws": [
                {
                    "index": "dex",
                    "name": "DEX",
                    "url": "/api/2024/ability-scores/dex"
                },
                {
                    "index": "int",
                    "name": "INT",
                    "url": "/api/2024/ability-scores/int"
                }
            ],
            "starting_equipment_options": [
                {
                    "desc": "(a) Leather Armor, 2 Daggers, Shortsword, Shortbow, 20 Arrows, Quiver, Thieves’ Tools, Burglar’s Pack, and 8 GP; (b) 100 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "leather-armor",
                                            "name": "Leather Armor",
                                            "url": "/api/2024/equipment/leather-armor"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 2,
                                        "of": {
                                            "index": "dagger",
                                            "name": "Dagger",
                                            "url": "/api/2024/equipment/dagger"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "shortsword",
                                            "name": "Shortsword",
                                            "url": "/api/2024/equipment/shortsword"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "shortbow",
                                            "name": "Shortbow",
                                            "url": "/api/2024/equipment/shortbow"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 20,
                                        "of": {
                                            "index": "arrows",
                                            "name": "Arrows",
                                            "url": "/api/2024/equipment/arrows"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "quiver",
                                            "name": "Quiver",
                                            "url": "/api/2024/equipment/quiver"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "thieves-tools",
                                            "name": "Thieves' Tools",
                                            "url": "/api/2024/equipment/thieves-tools"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "burglars-pack",
                                            "name": "Burglar's Pack",
                                            "url": "/api/2024/equipment/burglars-pack"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 8,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 100,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "class_levels": "/api/2024/classes/rogue/levels",
            "multi_classing": {
                "prerequisites": [
                    {
                        "ability_score": {
                            "index": "dex",
                            "name": "DEX",
                            "url": "/api/2024/ability-scores/dex"
                        },
                        "minimum_score": 13
                    }
                ],
                "proficiencies": [
                    {
                        "index": "light-armor",
                        "name": "Light Armor",
                        "url": "/api/2024/proficiencies/light-armor"
                    },
                    {
                        "index": "tool-thieves-tools",
                        "name": "Tool: Thieves' Tools",
                        "url": "/api/2024/proficiencies/tool-thieves-tools"
                    }
                ],
                "proficiency_choices": [
                    {
                        "choose": 1,
                        "type": "proficiencies",
                        "from": {
                            "option_set_type": "options_array",
                            "options": [
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-acrobatics",
                                        "name": "Skill: Acrobatics",
                                        "url": "/api/2024/proficiencies/skill-acrobatics"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-athletics",
                                        "name": "Skill: Athletics",
                                        "url": "/api/2024/proficiencies/skill-athletics"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-deception",
                                        "name": "Skill: Deception",
                                        "url": "/api/2024/proficiencies/skill-deception"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-insight",
                                        "name": "Skill: Insight",
                                        "url": "/api/2024/proficiencies/skill-insight"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-intimidation",
                                        "name": "Skill: Intimidation",
                                        "url": "/api/2024/proficiencies/skill-intimidation"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-investigation",
                                        "name": "Skill: Investigation",
                                        "url": "/api/2024/proficiencies/skill-investigation"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-perception",
                                        "name": "Skill: Perception",
                                        "url": "/api/2024/proficiencies/skill-perception"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-persuasion",
                                        "name": "Skill: Persuasion",
                                        "url": "/api/2024/proficiencies/skill-persuasion"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-sleight-of-hand",
                                        "name": "Skill: Sleight of Hand",
                                        "url": "/api/2024/proficiencies/skill-sleight-of-hand"
                                    }
                                },
                                {
                                    "option_type": "reference",
                                    "item": {
                                        "index": "skill-stealth",
                                        "name": "Skill: Stealth",
                                        "url": "/api/2024/proficiencies/skill-stealth"
                                    }
                                }
                            ]
                        }
                    }
                ]
            },
            "subclasses": [
                {
                    "index": "thief",
                    "name": "Thief",
                    "url": "/api/2024/subclasses/thief"
                }
            ],
            "url": "/api/2024/classes/rogue",
            "updated_at": "2026-11-18T19:27:20.866Z"
        },
        {
            "index": "sorcerer",
            "name": "Sorcerer",
            "primary_ability": {
                "desc": "Charisma",
                "ability_scores": [
                    {
                        "index": "cha",
                        "name": "CHA",
                        "url": "/api/2024/ability-scores/cha"
                    }
                ]
            },
            "hit_die": 6,
            "proficiency_choices": [
                {
                    "desc": "Choose 2: Arcana, Deception, Insight, Intimidation, Persuasion, or Religion",
                    "choose": 2,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-arcana",
                                    "name": "Skill: Arcana",
                                    "url": "/api/2024/proficiencies/skill-arcana"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-deception",
                                    "name": "Skill: Deception",
                                    "url": "/api/2024/proficiencies/skill-deception"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-insight",
                                    "name": "Skill: Insight",
                                    "url": "/api/2024/proficiencies/skill-insight"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-intimidation",
                                    "name": "Skill: Intimidation",
                                    "url": "/api/2024/proficiencies/skill-intimidation"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-persuasion",
                                    "name": "Skill: Persuasion",
                                    "url": "/api/2024/proficiencies/skill-persuasion"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-religion",
                                    "name": "Skill: Religion",
                                    "url": "/api/2024/proficiencies/skill-religion"
                                }
                            }
                        ]
                    }
                }
            ],
            "proficiencies": [
                {
                    "index": "simple-weapons",
                    "name": "Simple Weapons",
                    "url": "/api/2024/proficiencies/simple-weapons"
                },
                {
                    "index": "saving-throw-con",
                    "name": "Saving Throw: CON",
                    "url": "/api/2024/proficiencies/saving-throw-con"
                },
                {
                    "index": "saving-throw-cha",
                    "name": "Saving Throw: CHA",
                    "url": "/api/2024/proficiencies/saving-throw-cha"
                }
            ],
            "saving_throws": [
                {
                    "index": "con",
                    "name": "CON",
                    "url": "/api/2024/ability-scores/con"
                },
                {
                    "index": "cha",
                    "name": "CHA",
                    "url": "/api/2024/ability-scores/cha"
                }
            ],
            "starting_equipment_options": [
                {
                    "desc": "(a) Spear, 2 Daggers, Arcane Focus (crystal), Dungeoneer’s Pack, and 28 GP; or (b) 50 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "spear",
                                            "name": "Spear",
                                            "url": "/api/2024/equipment/spear"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 2,
                                        "of": {
                                            "index": "dagger",
                                            "name": "Dagger",
                                            "url": "/api/2024/equipment/dagger"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "crystal",
                                            "name": "Crystal",
                                            "url": "/api/2024/equipment/crystal"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "dungeoneer-pack",
                                            "name": "Dungeoneer's Pack",
                                            "url": "/api/2024/equipment/dungeoneer-pack"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 28,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 50,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "class_levels": "/api/2024/classes/sorcerer/levels",
            "multi_classing": {
                "prerequisites": [
                    {
                        "ability_score": {
                            "index": "cha",
                            "name": "CHA",
                            "url": "/api/2024/ability-scores/cha"
                        },
                        "minimum_score": 13
                    }
                ],
                "proficiencies": [],
                "proficiency_choices": []
            },
            "subclasses": [
                {
                    "index": "draconic-sorcery",
                    "name": "Draconic Sorcery",
                    "url": "/api/2024/subclasses/draconic-sorcery"
                }
            ],
            "spellcasting": {
                "level": 1,
                "spellcasting_ability": {
                    "index": "cha",
                    "name": "CHA",
                    "url": "/api/2024/ability-scores/cha"
                },
                "info": [
                    {
                        "name": "Cantrips",
                        "desc": [
                            "You know four Sorcerer cantrips of your choice. Light, Prestidigitation, Shocking Grasp, and Sorcerous Burst are recommended. Whenever you gain a Sorcerer level, you can replace one of your cantrips from this feature with another Sorcerer cantrip of your choice.",
                            "When you reach Sorcerer levels 4 and 10, you learn another Sorcerer cantrip of your choice, as shown in the Cantrips column of the Sorcerer Features table."
                        ]
                    },
                    {
                        "name": "Spell Slots",
                        "desc": [
                            "The Sorcerer Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended spell slots when you finish a Long Rest."
                        ]
                    },
                    {
                        "name": "Prepared Spells of Level 1+",
                        "desc": [
                            "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Sorcerer spells. Burning Hands and Detect Magic are recommended.",
                            "The number of spells on your list increases as you gain Sorcerer levels, as shown in the Prepared Spells column of the Sorcerer Features table. Whenever that number increases, choose additional Sorcerer spells until the number of spells on your list matches the number in the Sorcerer Features table. The chosen spells must be of a level for which you have spell slots. For example, if you're a level 3 Sorcerer, your list of prepared spells can include six spells of level 1 or 2 in any combination.",
                            "If another Sorcerer feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Sorcerer spells for you."
                        ]
                    },
                    {
                        "name": "Changing Your Prepared Spells",
                        "desc": [
                            "Whenever you gain a Sorcerer level, you can replace one spell on your list with another Sorcerer spell for which you have spell slots."
                        ]
                    },
                    {
                        "name": "Spellcasting Ability",
                        "desc": [
                            "Charisma is your spellcasting ability for your Sorcerer spells."
                        ]
                    },
                    {
                        "name": "Spellcasting Focus",
                        "desc": [
                            "You can use an Arcane Focus as a Spellcasting Focus for your Sorcerer spells."
                        ]
                    }
                ]
            },
            "spells": "/api/2024/classes/sorcerer/spells",
            "url": "/api/2024/classes/sorcerer",
            "updated_at": "2026-10-15T22:43:05.954Z"
        },
        {
            "index": "warlock",
            "name": "Warlock",
            "primary_ability": {
                "desc": "Charisma",
                "ability_scores": [
                    {
                        "index": "cha",
                        "name": "CHA",
                        "url": "/api/2024/ability-scores/cha"
                    }
                ]
            },
            "hit_die": 8,
            "proficiency_choices": [
                {
                    "desc": "Choose 2: from Arcana, Deception, History, Intimidation, Investigation, Nature, or Religion",
                    "choose": 2,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-arcana",
                                    "name": "Skill: Arcana",
                                    "url": "/api/2024/proficiencies/skill-arcana"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-deception",
                                    "name": "Skill: Deception",
                                    "url": "/api/2024/proficiencies/skill-deception"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-history",
                                    "name": "Skill: History",
                                    "url": "/api/2024/proficiencies/skill-history"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-intimidation",
                                    "name": "Skill: Intimidation",
                                    "url": "/api/2024/proficiencies/skill-intimidation"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-investigation",
                                    "name": "Skill: Investigation",
                                    "url": "/api/2024/proficiencies/skill-investigation"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-nature",
                                    "name": "Skill: Nature",
                                    "url": "/api/2024/proficiencies/skill-nature"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-religion",
                                    "name": "Skill: Religion",
                                    "url": "/api/2024/proficiencies/skill-religion"
                                }
                            }
                        ]
                    }
                }
            ],
            "proficiencies": [
                {
                    "index": "light-armor",
                    "name": "Light Armor",
                    "url": "/api/2024/proficiencies/light-armor"
                },
                {
                    "index": "simple-weapons",
                    "name": "Simple Weapons",
                    "url": "/api/2024/proficiencies/simple-weapons"
                },
                {
                    "index": "saving-throw-wis",
                    "name": "Saving Throw: WIS",
                    "url": "/api/2024/proficiencies/saving-throw-wis"
                },
                {
                    "index": "saving-throw-cha",
                    "name": "Saving Throw: CHA",
                    "url": "/api/2024/proficiencies/saving-throw-cha"
                }
            ],
            "saving_throws": [
                {
                    "index": "wis",
                    "name": "WIS",
                    "url": "/api/2024/ability-scores/wis"
                },
                {
                    "index": "cha",
                    "name": "CHA",
                    "url": "/api/2024/ability-scores/cha"
                }
            ],
            "starting_equipment_options": [
                {
                    "desc": "(a) Leather Armor, Sickle, 2 Daggers, Arcane Focus (orb), Book, Scholar’s Pack, and 15 GP; or (b) 100 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "leather-armor",
                                            "name": "Leather Armor",
                                            "url": "/api/2024/equipment/leather-armor"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "sickle",
                                            "name": "Sickle",
                                            "url": "/api/2024/equipment/sickle"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 2,
                                        "of": {
                                            "index": "dagger",
                                            "name": "Dagger",
                                            "url": "/api/2024/equipment/dagger"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "orb",
                                            "name": "Orb",
                                            "url": "/api/2024/equipment/orb"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "book",
                                            "name": "Book",
                                            "url": "/api/2024/equipment/book"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "scholars-pack",
                                            "name": "Scholar's Pack",
                                            "url": "/api/2024/equipment/scholars-pack"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 15,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 100,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "class_levels": "/api/2024/classes/warlock/levels",
            "multi_classing": {
                "prerequisites": [
                    {
                        "ability_score": {
                            "index": "cha",
                            "name": "CHA",
                            "url": "/api/2024/ability-scores/cha"
                        },
                        "minimum_score": 13
                    }
                ],
                "proficiencies": [
                    {
                        "index": "light-armor",
                        "name": "Light Armor",
                        "url": "/api/2024/proficiencies/light-armor"
                    }
                ],
                "proficiency_choices": []
            },
            "subclasses": [
                {
                    "index": "fiend-patron",
                    "name": "Fiend Patron",
                    "url": "/api/2024/subclasses/fiend-patron"
                }
            ],
            "spellcasting": {
                "level": 1,
                "spellcasting_ability": {
                    "index": "cha",
                    "name": "CHA",
                    "url": "/api/2024/ability-scores/cha"
                },
                "info": [
                    {
                        "name": "Cantrips",
                        "desc": [
                            "You know two Warlock cantrips of your. Eldritch Blast and Prestidigitation are recommended. Whenever you gain a Warlock level, you can replace one of your cantrips from this feature with another Warlock cantrip of your choice.",
                            "When you reach Warlock levels 4 and 10, you learn another Warlock cantrip of your choice, as shown in the Cantrips column of the Warlock Features table."
                        ]
                    },
                    {
                        "name": "Spell Slots",
                        "desc": [
                            "The Warlock table shows how many spell slots you have to cast your Warlock spells of levels 1-5. The table also shows what the level of those slots are, all of which are the same level. You regain all expended Pact Magic spell slots when you finish a Short or Long Rest.",
                            "For example, when you're a level 5 Warlock, you have two level 3 spell slots. To cast the level 1 spell Charm Person, you must spend one of those slots, and you cast it as a level 3 spell."
                        ]
                    },
                    {
                        "name": "Prepared Spells of Level 1+",
                        "desc": [
                            "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Warlock spells. Charm Person and Hex are recommended.",
                            "The number of spells on your list increases as you gain Warlock levels, as shown in the Prepared Spells column of the Warlock Features table. Whenever that number increases, choose additional Warlock spells until the number of spells on your list matches the number on the table. The chosen spells must be of a level no higher than what's shown in the table's Slot Level column for your level. When you reach level 6, for example, you learn a new Warlock spell, which can be of levels 1-3.",
                            "If another Warlock feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Warlock spells for you."
                        ]
                    },
                    {
                        "name": "Changing Your Prepared Spells",
                        "desc": [
                            "Whenever you gain a Warlock level, you can replace one spell on your list with another Warlock spell of an eligible level."
                        ]
                    },
                    {
                        "name": "Spellcasting Ability",
                        "desc": [
                            "Charisma is your spellcasting ability for your Warlock spells."
                        ]
                    },
                    {
                        "name": "Spellcasting Focus",
                        "desc": [
                            "You can use an Arcane Focus as a Spellcasting Focus for your Warlock spells."
                        ]
                    }
                ]
            },
            "spells": "/api/2024/classes/warlock/spells",
            "url": "/api/2024/classes/warlock",
            "updated_at": "2026-04-25T18:44:21.215Z"
        },
        {
            "index": "wizard",
            "name": "Wizard",
            "primary_ability": {
                "desc": "Intelligence",
                "ability_scores": [
                    {
                        "index": "int",
                        "name": "INT",
                        "url": "/api/2024/ability-scores/int"
                    }
                ]
            },
            "hit_die": 6,
            "proficiency_choices": [
                {
                    "desc": "Choose 2: Arcana, History, Insight, Investigation, Medicine, Nature, or Religion",
                    "choose": 2,
                    "type": "proficiencies",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-arcana",
                                    "name": "Skill: Arcana",
                                    "url": "/api/2024/proficiencies/skill-arcana"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-history",
                                    "name": "Skill: History",
                                    "url": "/api/2024/proficiencies/skill-history"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-insight",
                                    "name": "Skill: Insight",
                                    "url": "/api/2024/proficiencies/skill-insight"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-investigation",
                                    "name": "Skill: Investigation",
                                    "url": "/api/2024/proficiencies/skill-investigation"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-medicine",
                                    "name": "Skill: Medicine",
                                    "url": "/api/2024/proficiencies/skill-medicine"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-nature",
                                    "name": "Skill: Nature",
                                    "url": "/api/2024/proficiencies/skill-nature"
                                }
                            },
                            {
                                "option_type": "reference",
                                "item": {
                                    "index": "skill-religion",
                                    "name": "Skill: Religion",
                                    "url": "/api/2024/proficiencies/skill-religion"
                                }
                            }
                        ]
                    }
                }
            ],
            "proficiencies": [
                {
                    "index": "simple-weapons",
                    "name": "Simple Weapons",
                    "url": "/api/2024/proficiencies/simple-weapons"
                },
                {
                    "index": "saving-throw-int",
                    "name": "Saving Throw: INT",
                    "url": "/api/2024/proficiencies/saving-throw-int"
                },
                {
                    "index": "saving-throw-wis",
                    "name": "Saving Throw: WIS",
                    "url": "/api/2024/proficiencies/saving-throw-wis"
                }
            ],
            "saving_throws": [
                {
                    "index": "int",
                    "name": "INT",
                    "url": "/api/2024/ability-scores/int"
                },
                {
                    "index": "wis",
                    "name": "WIS",
                    "url": "/api/2024/ability-scores/wis"
                }
            ],
            "starting_equipment_options": [
                {
                    "desc": "(a) 2 Daggers, Arcane Focus (Quarterstaff), Robe, Spellbook, Scholar’s Pack, and 5 GP; or (b) 55 GP",
                    "choose": 1,
                    "type": "equipment",
                    "from": {
                        "option_set_type": "options_array",
                        "options": [
                            {
                                "option_type": "multiple",
                                "items": [
                                    {
                                        "option_type": "counted_reference",
                                        "count": 2,
                                        "of": {
                                            "index": "dagger",
                                            "name": "Dagger",
                                            "url": "/api/2024/equipment/dagger"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "quarterstaff",
                                            "name": "Quarterstaff",
                                            "url": "/api/2024/equipment/quarterstaff"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "robe",
                                            "name": "Robe",
                                            "url": "/api/2024/equipment/robe"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "spellbook",
                                            "name": "Spellbook",
                                            "url": "/api/2024/equipment/spellbook"
                                        }
                                    },
                                    {
                                        "option_type": "counted_reference",
                                        "count": 1,
                                        "of": {
                                            "index": "scholars-pack",
                                            "name": "Scholar's Pack",
                                            "url": "/api/2024/equipment/scholars-pack"
                                        }
                                    },
                                    {
                                        "option_type": "money",
                                        "count": 5,
                                        "unit": "gp"
                                    }
                                ]
                            },
                            {
                                "option_type": "money",
                                "count": 55,
                                "unit": "gp"
                            }
                        ]
                    }
                }
            ],
            "class_levels": "/api/2024/classes/wizard/levels",
            "multi_classing": {
                "prerequisites": [
                    {
                        "ability_score": {
                            "index": "int",
                            "name": "INT",
                            "url": "/api/2024/ability-scores/int"
                        },
                        "minimum_score": 13
                    }
                ],
                "proficiencies": [],
                "proficiency_choices": []
            },
            "subclasses": [
                {
                    "index": "evoker",
                    "name": "Evoker",
                    "url": "/api/2024/subclasses/evoker"
                }
            ],
            "spellcasting": {
                "level": 1,
                "spellcasting_ability": {
                    "index": "int",
                    "name": "INT",
                    "url": "/api/2024/ability-scores/int"
                },
                "info": [
                    {
                        "name": "Cantrips",
                        "desc": [
                            "You know three Wizard cantrips of your choice. Light, Mage Hand, and Ray of Frost are recommended. Whenever you finish a Long Rest, you can replace one of your cantrips from this feature with another Wizard cantrip of your choice.",
                            "When you reach Wizard levels 4 and 10, you learn another Wizard cantrip of your choice, as shown in the Cantrips column of the Wizard Features table."
                        ]
                    },
                    {
                        "name": "Spell Slots",
                        "desc": [
                            "The Wizard Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest."
                        ]
                    },
                    {
                        "name": "Prepared Spells of Level 1+",
                        "desc": [
                            "You prepare the list of level 1+ spells that are available for you to cast with this feature. To do so, choose two level four spells from your spellbook. The chosen spells must be of a level for which you have spell slots.",
                            "The number of spells on your list increases as you gain Wizard levels, as shown in the Prepared Spells column of the Wizard Features table. Whenever that number increases, choose additional Wizard spells until the number of spells on your list matches the number in the table. The chosen spells must be of a level for which you have spell slots. For example, if you're a level 3 Wizard, your list of prepared spells can include six spells of levels 1 and 2 in any combination, chosen from your spellbook.",
                            "If another Wizard feature gives you spells that you always have prepared, those spells don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Wizard spells for you."
                        ]
                    },
                    {
                        "name": "Changing Your Prepared Spells",
                        "desc": [
                            "Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells there with spells from your spellbook."
                        ]
                    },
                    {
                        "name": "Spellcasting Ability",
                        "desc": [
                            "Intelligence is your spellcasting ability for your Wizard spells."
                        ]
                    },
                    {
                        "name": "Spellcasting Focus",
                        "desc": [
                            "You can use an Arcane Focus as a Spellcasting Focus for your Wizard spells."
                        ]
                    }
                ]
            },
            "spells": "/api/2024/classes/wizard/spells",
            "url": "/api/2024/classes/wizard",
            "updated_at": "2026-11-18T19:27:20.866Z"
        }
    ],
    "species": [
        {
            "index": "dragonborn",
            "url": "/api/2024/species/dragonborn",
            "name": "Dragonborn",
            "type": "Humanoid",
            "size": "Medium",
            "speed": 30,
            "subspecies": [
                {
                    "index": "draconic-ancestor-black",
                    "url": "/api/2024/subspecies/draconic-ancestor-black",
                    "name": "Draconic Ancestor: Black"
                },
                {
                    "index": "draconic-ancestor-blue",
                    "url": "/api/2024/subspecies/draconic-ancestor-blue",
                    "name": "Draconic Ancestor: Blue"
                },
                {
                    "index": "draconic-ancestor-brass",
                    "url": "/api/2024/subspecies/draconic-ancestor-brass",
                    "name": "Draconic Ancestor: Brass"
                },
                {
                    "index": "draconic-ancestor-bronze",
                    "url": "/api/2024/subspecies/draconic-ancestor-bronze",
                    "name": "Draconic Ancestor: Bronze"
                },
                {
                    "index": "draconic-ancestor-copper",
                    "url": "/api/2024/subspecies/draconic-ancestor-copper",
                    "name": "Draconic Ancestor: Copper"
                },
                {
                    "index": "draconic-ancestor-gold",
                    "url": "/api/2024/subspecies/draconic-ancestor-gold",
                    "name": "Draconic Ancestor: Gold"
                },
                {
                    "index": "draconic-ancestor-green",
                    "url": "/api/2024/subspecies/draconic-ancestor-green",
                    "name": "Draconic Ancestor: Green"
                },
                {
                    "index": "draconic-ancestor-red",
                    "url": "/api/2024/subspecies/draconic-ancestor-red",
                    "name": "Draconic Ancestor: Red"
                },
                {
                    "index": "draconic-ancestor-silver",
                    "url": "/api/2024/subspecies/draconic-ancestor-silver",
                    "name": "Draconic Ancestor: Silver"
                },
                {
                    "index": "draconic-ancestor-white",
                    "url": "/api/2024/subspecies/draconic-ancestor-white",
                    "name": "Draconic Ancestor: White"
                }
            ],
            "traits": [
                {
                    "index": "draconic-ancestry",
                    "url": "/api/2024/traits/draconic-ancestry",
                    "name": "Draconic Ancestry"
                },
                {
                    "index": "darkvision-60",
                    "url": "/api/2024/traits/darkvision-60",
                    "name": "Darkvision (60 ft.)"
                },
                {
                    "index": "draconic-flight",
                    "url": "/api/2024/traits/draconic-flight",
                    "name": "Draconic Flight"
                }
            ],
            "updated_at": "2026-11-18T19:27:21.583Z"
        },
        {
            "index": "dwarf",
            "url": "/api/2024/species/dwarf",
            "name": "Dwarf",
            "type": "Humanoid",
            "size": "Medium",
            "speed": 30,
            "traits": [
                {
                    "index": "darkvision-120",
                    "url": "/api/2024/traits/darkvision-120",
                    "name": "Darkvision (120 ft.)"
                },
                {
                    "index": "dwarven-resilience",
                    "url": "/api/2024/traits/dwarven-resilience",
                    "name": "Dwarven Resilience"
                },
                {
                    "index": "dwarven-toughness",
                    "url": "/api/2024/traits/dwarven-toughness",
                    "name": "Dwarven Toughness"
                },
                {
                    "index": "stonecunning",
                    "url": "/api/2024/traits/stonecunning",
                    "name": "Stonecunning"
                }
            ],
            "updated_at": "2026-04-23T07:06:28.509Z",
            "subspecies": []
        },
        {
            "index": "elf",
            "url": "/api/2024/species/elf",
            "name": "Elf",
            "type": "Humanoid",
            "size": "Medium",
            "speed": 30,
            "traits": [
                {
                    "index": "darkvision-60",
                    "url": "/api/2024/traits/darkvision-60",
                    "name": "Darkvision (60 ft.)"
                },
                {
                    "index": "elven-lineage",
                    "url": "/api/2024/traits/elven-lineage",
                    "name": "Elven Lineage"
                },
                {
                    "index": "fey-ancestry",
                    "url": "/api/2024/traits/fey-ancestry",
                    "name": "Fey Ancestry"
                },
                {
                    "index": "keen-senses",
                    "url": "/api/2024/traits/keen-senses",
                    "name": "Keen Senses"
                },
                {
                    "index": "trance",
                    "url": "/api/2024/traits/trance",
                    "name": "Trance"
                }
            ],
            "subspecies": [
                {
                    "index": "elven-lineage-drow",
                    "url": "/api/2024/subspecies/elven-lineage-drow",
                    "name": "Elven Lineage: Drow"
                },
                {
                    "index": "elven-lineage-high-elf",
                    "url": "/api/2024/subspecies/elven-lineage-high-elf",
                    "name": "Elven Lineage: High Elf"
                },
                {
                    "index": "elven-lineage-wood-elf",
                    "url": "/api/2024/subspecies/elven-lineage-wood-elf",
                    "name": "Elven Lineage: Wood Elf"
                }
            ],
            "updated_at": "2026-04-23T07:06:28.509Z"
        },
        {
            "index": "gnome",
            "url": "/api/2024/species/gnome",
            "name": "Gnome",
            "type": "Humanoid",
            "size": "Small",
            "speed": 30,
            "traits": [
                {
                    "index": "darkvision-60",
                    "url": "/api/2024/traits/darkvision-60",
                    "name": "Darkvision (60 ft.)"
                },
                {
                    "index": "gnomish-cunning",
                    "url": "/api/2024/traits/gnomish-cunning",
                    "name": "Gnomish Cunning"
                },
                {
                    "index": "gnomish-lineage",
                    "url": "/api/2024/traits/gnomish-lineage",
                    "name": "Gnomish Lineage"
                }
            ],
            "subspecies": [
                {
                    "index": "gnomish-lineage-forest-gnome",
                    "url": "/api/2024/subspecies/gnomish-lineage-forest-gnome",
                    "name": "Gnomish Lineage: Forest Gnome"
                },
                {
                    "index": "gnomish-lineage-rock-gnome",
                    "url": "/api/2024/subspecies/gnomish-lineage-rock-gnome",
                    "name": "Gnomish Lineage: Rock Gnome"
                }
            ],
            "updated_at": "2026-04-23T07:06:28.509Z"
        },
        {
            "index": "goliath",
            "url": "/api/2024/species/goliath",
            "name": "Goliath",
            "type": "Humanoid",
            "size": "Medium",
            "speed": 35,
            "traits": [
                {
                    "index": "giant-ancestry",
                    "url": "/api/2024/traits/giant-ancestry",
                    "name": "Giant Ancestry"
                },
                {
                    "index": "large-form",
                    "url": "/api/2024/traits/large-form",
                    "name": "Large Form"
                },
                {
                    "index": "powerful-build",
                    "url": "/api/2024/traits/powerful-build",
                    "name": "Powerful Build"
                }
            ],
            "subspecies": [
                {
                    "index": "giant-ancestry-clouds-jaunt",
                    "url": "/api/2024/subspecies/giant-ancestry-clouds-jaunt",
                    "name": "Giant Ancestry: Cloud's Jaunt"
                },
                {
                    "index": "giant-ancestry-fires-burn",
                    "url": "/api/2024/subspecies/giant-ancestry-fires-burn",
                    "name": "Giant Ancestry: Fire's Burn"
                },
                {
                    "index": "giant-ancestry-frosts-chill",
                    "url": "/api/2024/subspecies/giant-ancestry-frosts-chill",
                    "name": "Giant Ancestry: Frost's Chill"
                },
                {
                    "index": "giant-ancestry-hills-tumble",
                    "url": "/api/2024/subspecies/giant-ancestry-hills-tumble",
                    "name": "Giant Ancestry: Hill's Tumble"
                },
                {
                    "index": "giant-ancestry-stones-endurance",
                    "url": "/api/2024/subspecies/giant-ancestry-stones-endurance",
                    "name": "Giant Ancestry: Stone's Endurance"
                },
                {
                    "index": "giant-ancestry-storms-thunder",
                    "url": "/api/2024/subspecies/giant-ancestry-storms-thunder",
                    "name": "Giant Ancestry: Storm's Thunder"
                }
            ],
            "updated_at": "2026-04-23T07:06:28.509Z"
        },
        {
            "index": "halfling",
            "url": "/api/2024/species/halfling",
            "name": "Halfling",
            "type": "Humanoid",
            "size": "Small",
            "speed": 30,
            "traits": [
                {
                    "index": "brave",
                    "url": "/api/2024/traits/brave",
                    "name": "Brave"
                },
                {
                    "index": "halfling-nimbleness",
                    "url": "/api/2024/traits/halfling-nimbleness",
                    "name": "Halfling Nimbleness"
                },
                {
                    "index": "luck",
                    "url": "/api/2024/traits/luck",
                    "name": "Luck"
                },
                {
                    "index": "naturally-stealthy",
                    "url": "/api/2024/traits/naturally-stealthy",
                    "name": "Naturally Stealthy"
                }
            ],
            "updated_at": "2026-04-23T07:06:28.509Z",
            "subspecies": []
        },
        {
            "index": "human",
            "url": "/api/2024/species/human",
            "name": "Human",
            "type": "Humanoid",
            "speed": 30,
            "traits": [
                {
                    "index": "resourceful",
                    "url": "/api/2024/traits/resourceful",
                    "name": "Resourceful"
                },
                {
                    "index": "skillful",
                    "url": "/api/2024/traits/skillful",
                    "name": "Skillful"
                },
                {
                    "index": "versatile",
                    "url": "/api/2024/traits/versatile",
                    "name": "Versatile"
                }
            ],
            "updated_at": "2026-11-28T22:06:17.098Z",
            "size_options": {
                "desc": "Choose a size when you select this species.",
                "choose": 1,
                "type": "size_categories",
                "from": {
                    "option_set_type": "options_array",
                    "options": [
                        {
                            "option_type": "size",
                            "size": "Small"
                        },
                        {
                            "option_type": "size",
                            "size": "Medium"
                        }
                    ]
                }
            },
            "subspecies": []
        },
        {
            "index": "orc",
            "url": "/api/2024/species/orc",
            "name": "Orc",
            "type": "Humanoid",
            "size": "Medium",
            "speed": 30,
            "traits": [
                {
                    "index": "adrenaline-rush",
                    "url": "/api/2024/traits/adrenaline-rush",
                    "name": "Adrenaline Rush"
                },
                {
                    "index": "darkvision-120",
                    "url": "/api/2024/traits/darkvision-120",
                    "name": "Darkvision (120 ft.)"
                },
                {
                    "index": "relentless-endurance",
                    "url": "/api/2024/traits/relentless-endurance",
                    "name": "Relentless Endurance"
                }
            ],
            "updated_at": "2026-04-23T07:06:28.509Z",
            "subspecies": []
        },
        {
            "index": "tiefling",
            "url": "/api/2024/species/tiefling",
            "name": "Tiefling",
            "type": "Humanoid",
            "size_options": {
                "desc": "Choose a size when you select this species.",
                "choose": 1,
                "type": "size_categories",
                "from": {
                    "option_set_type": "options_array",
                    "options": [
                        {
                            "option_type": "size",
                            "size": "Small"
                        },
                        {
                            "option_type": "size",
                            "size": "Medium"
                        }
                    ]
                }
            },
            "speed": 30,
            "traits": [
                {
                    "index": "darkvision-60",
                    "url": "/api/2024/traits/darkvision-60",
                    "name": "Darkvision (60 ft.)"
                },
                {
                    "index": "fiendish-legacy",
                    "url": "/api/2024/traits/fiendish-legacy",
                    "name": "Fiendish Legacy"
                },
                {
                    "index": "otherworldly-presence",
                    "url": "/api/2024/traits/otherworldly-presence",
                    "name": "Otherworldly Presence"
                }
            ],
            "subspecies": [
                {
                    "index": "fiendish-legacy-abyssal",
                    "url": "/api/2024/subspecies/fiendish-legacy-abyssal",
                    "name": "Fiendish Legacy: Abyssal"
                },
                {
                    "index": "fiendish-legacy-chthonic",
                    "url": "/api/2024/subspecies/fiendish-legacy-chthonic",
                    "name": "Fiendish Legacy: Chthonic"
                },
                {
                    "index": "fiendish-legacy-infernal",
                    "url": "/api/2024/subspecies/fiendish-legacy-infernal",
                    "name": "Fiendish Legacy: Infernal"
                }
            ],
            "updated_at": "2026-04-23T07:06:28.509Z"
        }
    ],
    "traits": [
        {
            "index": "adrenaline-rush",
            "url": "/api/2024/traits/adrenaline-rush",
            "name": "Adrenaline Rush",
            "description": "You can take the Dash action as a Bonus Action. When you do so, you gain a number of Temporary Hit Points equal to your Proficiency Bonus.\nYou can use this trait a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Short or Long Rest.",
            "species": [
                {
                    "index": "orc",
                    "url": "/api/2024/species/orc",
                    "name": "Orc"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "brave",
            "url": "/api/2024/traits/brave",
            "name": "Brave",
            "description": "You have Advantage on saving throws you make to avoid or end the Frightened condition.",
            "species": [
                {
                    "index": "halfling",
                    "url": "/api/2024/species/halfling",
                    "name": "Halfling"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "darkvision-120",
            "url": "/api/2024/traits/darkvision-120",
            "name": "Darkvision (120 ft.)",
            "description": "You have Darkvision with a range of 120 feet.",
            "species": [
                {
                    "index": "dwarf",
                    "url": "/api/2024/species/dwarf",
                    "name": "Dwarf"
                },
                {
                    "index": "orc",
                    "url": "/api/2024/species/orc",
                    "name": "Orc"
                }
            ],
            "subspecies": [
                {
                    "index": "elven-lineage-drow",
                    "url": "/api/2024/subspecies/elven-lineage-drow",
                    "name": "Elven Lineage: Drow"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z"
        },
        {
            "index": "darkvision-60",
            "url": "/api/2024/traits/darkvision-60",
            "name": "Darkvision (60 ft.)",
            "description": "You have Darkvision with a range of 60 feet.",
            "species": [
                {
                    "index": "dragonborn",
                    "url": "/api/2024/species/dragonborn",
                    "name": "Dragonborn"
                },
                {
                    "index": "elf",
                    "url": "/api/2024/species/elf",
                    "name": "Elf"
                },
                {
                    "index": "gnome",
                    "url": "/api/2024/species/gnome",
                    "name": "Gnome"
                },
                {
                    "index": "tiefling",
                    "url": "/api/2024/species/tiefling",
                    "name": "Tiefling"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "draconic-ancestry",
            "url": "/api/2024/traits/draconic-ancestry",
            "name": "Draconic Ancestry",
            "description": "Your lineage stems from a dragon progenitor. Choose the kind of dragon from the Draconic Ancestors table. Your choice affects your Breath Weapon and Damage Resistance traits as well as your appearance.\nDraconic Ancestors\nDragon / Damage Type\nBlack / Acid\nBlue / Lightning\nBrass / Fire\nBronze / Lightning\nCopper / Acid\nGreen / Poison\nGold / Fire\nRed / Fire\nSilver / Cold\nWhite / Cold",
            "species": [
                {
                    "index": "dragonborn",
                    "url": "/api/2024/species/dragonborn",
                    "name": "Dragonborn"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "draconic-flight",
            "url": "/api/2024/traits/draconic-flight",
            "name": "Draconic Flight",
            "description": "When you reach character level 5, you can channel draconic magic to give yourself temporary flight. As a Bonus Action, you sprout spectral wings on your back that last for 10 minutes or until you retract the wings (no action required) or have the Incapacitated condition. During that time, you have a Fly Speed equal to your Speed. Your wings appear to be made of the same energy as your Breath Weapon. Once you use this trait, you can't use it again until you finish a Long Rest.",
            "species": [
                {
                    "index": "dragonborn",
                    "url": "/api/2024/species/dragonborn",
                    "name": "Dragonborn"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "dwarven-resilience",
            "url": "/api/2024/traits/dwarven-resilience",
            "name": "Dwarven Resilience",
            "description": "You have Resistance to Poison damage. You also have Advantage on saving throws you make to avoid or end the Poisoned condition.",
            "species": [
                {
                    "index": "dwarf",
                    "url": "/api/2024/species/dwarf",
                    "name": "Dwarf"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "dwarven-toughness",
            "url": "/api/2024/traits/dwarven-toughness",
            "name": "Dwarven Toughness",
            "description": "Your Hit Point maximum increases by 1, and it increases by 1 again whenever you gain a level.",
            "species": [
                {
                    "index": "dwarf",
                    "url": "/api/2024/species/dwarf",
                    "name": "Dwarf"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "elven-lineage",
            "url": "/api/2024/traits/elven-lineage",
            "name": "Elven Lineage",
            "description": "You are part of a lineage that grants you supernatural abilities. Choose a lineage from the Elven Lineages table. You gain the level 1 benefit of that lineage.\nWhen you reach character levels 3 and 5, you learn a higher-level spell, as shown on the table.\nYou always have that spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast the spell using any spell slots you have of the appropriate level.\nElven Lineages\nDrow\nLevel 1. The range of your Darkvision increases to 120 feet. You also know the Dancing Lights cantrip.\nLevel 3. Faerie Fire\nLevel 5. Darkness\nHigh Elf\nLevel 1. You know the Prestidigitation cantrip. Whenever you finish a Long Rest, you can replace that cantrip with a different cantrip from the Wizard spell list.\nLevel 3. Detect Magic\nLevel 5. Misty Step\nWood Elf\nLevel 1. Your Speed increases to 35 feet. You also know the Druidcraft cantrip.\nLevel 3. Longstrider\nLevel 5. Pass without Trace\nIntelligence, Wisdom, or Charisma is your spellcasting ability for the spells you cast with this trait (choose the ability when you select the lineage).",
            "species": [
                {
                    "index": "elf",
                    "url": "/api/2024/species/elf",
                    "name": "Elf"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "fey-ancestry",
            "url": "/api/2024/traits/fey-ancestry",
            "name": "Fey Ancestry",
            "description": "You have Advantage on saving throws you make to avoid or end the Charmed condition.",
            "species": [
                {
                    "index": "elf",
                    "url": "/api/2024/species/elf",
                    "name": "Elf"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "fiendish-legacy",
            "url": "/api/2024/traits/fiendish-legacy",
            "name": "Fiendish Legacy",
            "description": "You are the recipient of a legacy that grants you supernatural abilities. Choose a legacy from the Fiendish Legacies table. You gain the level 1 benefit of the chosen legacy.\nWhen you reach character levels 3 and 5, you learn a higher-level spell, as shown on the table.\nYou always have that spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast the spell using any spell slots you have of the appropriate level.\nIntelligence, Wisdom, or Charisma is your spellcasting ability for the spells you cast with this trait (choose the ability when you select the legacy).\nFiendish Legacies\nAbyssal.\nLevel 1. You have Resistance to Poison damage. You also know the Poison Spray cantrip.\nLevel 3. Ray of Sickness\nLevel 5. Hold Person\nChthonic.\nLevel 1. You have Resistance to Necrotic damage. You also know the Chill Touch cantrip.\nLevel 3. False Life\nLevel 5. Ray of Enfeeblement\nInfernal.\nLevel 1. You have Resistance to Fire damage. You also know the Fire Bolt cantrip.\nLevel 3. Hellish Rebuke\nLevel 5. Darkness",
            "species": [
                {
                    "index": "tiefling",
                    "url": "/api/2024/species/tiefling",
                    "name": "Tiefling"
                }
            ],
            "updated_at": "2026-11-18T19:27:21.692Z",
            "subspecies": []
        },
        {
            "index": "giant-ancestry",
            "url": "/api/2024/traits/giant-ancestry",
            "name": "Giant Ancestry",
            "description": "You are descended from Giants. Choose one of the following benefits—a supernatural boon from your ancestry; you can use the chosen benefit a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest:\nCloud's Jaunt (Cloud Giant). As a Bonus Action, you magically teleport up to 30 feet to an unoccupied space you can see.\nFire's Burn (Fire Giant). When you hit a target with an attack roll and deal damage to it, you can also deal 1d10 Fire damage to that target.\nFrost's Chill (Frost Giant). When you hit a target with an attack roll and deal damage to it, you can also deal 1d6 Cold damage to that target and reduce its Speed by 10 feet until the start of your next turn.\nHill's Tumble (Hill Giant). When you hit a Large or smaller creature with an attack roll and deal damage to it, you can give that target the Prone condition.\nStone's Endurance (Stone Giant). When you take damage, you can take a Reaction to roll 1d12. Add your Constitution modifier to the number rolled and reduce the damage by that total.\nStorm's Thunder (Storm Giant). When you take damage from a creature within 60 feet of you, you can take a Reaction to deal 1d8 Thunder damage to that creature.",
            "species": [
                {
                    "index": "goliath",
                    "url": "/api/2024/species/goliath",
                    "name": "Goliath"
                }
            ],
            "updated_at": "2026-11-18T19:27:21.692Z",
            "subspecies": []
        },
        {
            "index": "gnomish-cunning",
            "url": "/api/2024/traits/gnomish-cunning",
            "name": "Gnomish Cunning",
            "description": "You have Advantage on Intelligence, Wisdom, and Charisma saving throws.",
            "species": [
                {
                    "index": "gnome",
                    "url": "/api/2024/species/gnome",
                    "name": "Gnome"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "gnomish-lineage",
            "url": "/api/2024/traits/gnomish-lineage",
            "name": "Gnomish Lineage",
            "description": "You are part of a lineage that grants you supernatural abilities. Choose one of the following options; whichever one you choose, Intelligence, Wisdom, or Charisma is your spellcasting ability for the spells you cast with this trait (choose the ability when you select the lineage):\nForest Gnome. You know the Minor Illusion cantrip. You also always have the Speak with Animals spell prepared. You can cast it without a spell slot a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest. You can also use any spell slots you have to cast the spell.\nRock Gnome. You know the Mending and Prestidigitation cantrips. In addition, you can spend 10 minutes casting Prestidigitation to create a Tiny clockwork device (AC 5, 1 HP), such as a toy, fire starter, or music box. When you create the device, you determine its function by choosing one effect from Prestidigitation; the device produces that effect whenever you or another creature takes a Bonus Action to activate it with a touch. If the chosen effect has options within it, you choose one of those options for the device when you create it.\nFor example, if you choose the spell's ignite-extinguish effect, you determine whether the device ignites or extinguishes fire; the device doesn't do both. You can have three such devices in existence at a time, and each falls apart 8 hours after its creation or when you dismantle it with a touch as a Utilize action.",
            "species": [
                {
                    "index": "gnome",
                    "url": "/api/2024/species/gnome",
                    "name": "Gnome"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "halfling-nimbleness",
            "url": "/api/2024/traits/halfling-nimbleness",
            "name": "Halfling Nimbleness",
            "description": "You can move through the space of any creature that is a size larger than you, but you can't stop in the same space.",
            "species": [
                {
                    "index": "halfling",
                    "url": "/api/2024/species/halfling",
                    "name": "Halfling"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "keen-senses",
            "url": "/api/2024/traits/keen-senses",
            "name": "Keen Senses",
            "description": "You have proficiency in the Insight, Perception, or Survival skill.",
            "proficiency_choices": {
                "desc": "Choose one of the following skills: Insight, Perception, or Survival.",
                "choose": 1,
                "type": "proficiencies",
                "from": {
                    "option_set_type": "options_array",
                    "options": [
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "insight",
                                "name": "Insight",
                                "url": "/api/2024/skills/insight"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "perception",
                                "name": "Perception",
                                "url": "/api/2024/skills/perception"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "survival",
                                "name": "Survival",
                                "url": "/api/2024/skills/survival"
                            }
                        }
                    ]
                }
            },
            "species": [
                {
                    "index": "elf",
                    "url": "/api/2024/species/elf",
                    "name": "Elf"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "large-form",
            "url": "/api/2024/traits/large-form",
            "name": "Large Form",
            "description": "Starting at character level 5, you can change your size to Large as a Bonus Action if you're in a big enough space. This transformation lasts for 10 minutes or until you end it (no action required). For that duration, you have Advantage on Strength checks, and your Speed increases by 10 feet. Once you use this trait, you can't use it again until you finish a Long Rest.",
            "species": [
                {
                    "index": "goliath",
                    "url": "/api/2024/species/goliath",
                    "name": "Goliath"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "luck",
            "url": "/api/2024/traits/luck",
            "name": "Luck",
            "description": "When you roll a 1 on the d20 of a D20 Test, you can reroll the die, and you must use the new roll.",
            "species": [
                {
                    "index": "halfling",
                    "url": "/api/2024/species/halfling",
                    "name": "Halfling"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "naturally-stealthy",
            "url": "/api/2024/traits/naturally-stealthy",
            "name": "Naturally Stealthy",
            "description": "You can take the Hide action even when you are obscured only by a creature that is at least one size larger than you.",
            "species": [
                {
                    "index": "halfling",
                    "url": "/api/2024/species/halfling",
                    "name": "Halfling"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "otherworldly-presence",
            "url": "/api/2024/traits/otherworldly-presence",
            "name": "Otherworldly Presence",
            "description": "You know the Thaumaturgy cantrip. When you cast it with this trait, the spell uses the same spellcasting ability you use for your Fiendish Legacy trait.",
            "species": [
                {
                    "index": "tiefling",
                    "url": "/api/2024/species/tiefling",
                    "name": "Tiefling"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "powerful-build",
            "url": "/api/2024/traits/powerful-build",
            "name": "Powerful Build",
            "description": "You have Advantage on any ability check you make to end the Grappled condition. You also count as one size larger when determining your carrying capacity.",
            "species": [
                {
                    "index": "goliath",
                    "url": "/api/2024/species/goliath",
                    "name": "Goliath"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "relentless-endurance",
            "url": "/api/2024/traits/relentless-endurance",
            "name": "Relentless Endurance",
            "description": "When you are reduced to 0 Hit Points but not killed outright, you can drop to 1 Hit Point instead. Once you use this trait, you can't do so again until you finish a Long Rest.",
            "species": [
                {
                    "index": "orc",
                    "url": "/api/2024/species/orc",
                    "name": "Orc"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "resourceful",
            "url": "/api/2024/traits/resourceful",
            "name": "Resourceful",
            "description": "You gain Heroic Inspiration whenever you finish a Long Rest.",
            "species": [
                {
                    "index": "human",
                    "url": "/api/2024/species/human",
                    "name": "Human"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "skillful",
            "url": "/api/2024/traits/skillful",
            "name": "Skillful",
            "description": "You gain proficiency in one skill of your choice.",
            "proficiency_choices": {
                "desc": "Choose any skill.",
                "choose": 1,
                "type": "proficiencies",
                "from": {
                    "option_set_type": "options_array",
                    "options": [
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "acrobatics",
                                "name": "Acrobatics",
                                "url": "/api/2024/skills/acrobatics"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "animal-handling",
                                "name": "Animal Handling",
                                "url": "/api/2024/skills/animal-handling"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "arcana",
                                "name": "Arcana",
                                "url": "/api/2024/skills/arcana"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "athletics",
                                "name": "Athletics",
                                "url": "/api/2024/skills/athletics"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "deception",
                                "name": "Deception",
                                "url": "/api/2024/skills/deception"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "history",
                                "name": "History",
                                "url": "/api/2024/skills/history"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "insight",
                                "name": "Insight",
                                "url": "/api/2024/skills/insight"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "intimidation",
                                "name": "Intimidation",
                                "url": "/api/2024/skills/intimidation"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "investigation",
                                "name": "Investigation",
                                "url": "/api/2024/skills/investigation"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "medicine",
                                "name": "Medicine",
                                "url": "/api/2024/skills/medicine"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "nature",
                                "name": "Nature",
                                "url": "/api/2024/skills/nature"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "perception",
                                "name": "Perception",
                                "url": "/api/2024/skills/perception"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "performance",
                                "name": "Performance",
                                "url": "/api/2024/skills/performance"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "persuasion",
                                "name": "Persuasion",
                                "url": "/api/2024/skills/persuasion"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "religion",
                                "name": "Religion",
                                "url": "/api/2024/skills/religion"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "sleight-of-hand",
                                "name": "Sleight of Hand",
                                "url": "/api/2024/skills/sleight-of-hand"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "stealth",
                                "name": "Stealth",
                                "url": "/api/2024/skills/stealth"
                            }
                        },
                        {
                            "option_type": "reference",
                            "item": {
                                "index": "survival",
                                "name": "Survival",
                                "url": "/api/2024/skills/survival"
                            }
                        }
                    ]
                }
            },
            "species": [
                {
                    "index": "human",
                    "url": "/api/2024/species/human",
                    "name": "Human"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "stonecunning",
            "url": "/api/2024/traits/stonecunning",
            "name": "Stonecunning",
            "description": "As a Bonus Action, you gain Tremorsense with a range of 60 feet for 10 minutes. You must be on a stone surface or touching a stone surface to use this Tremorsense. The stone can be natural or worked.\nYou can use this Bonus Action a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
            "species": [
                {
                    "index": "dwarf",
                    "url": "/api/2024/species/dwarf",
                    "name": "Dwarf"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "trance",
            "url": "/api/2024/traits/trance",
            "name": "Trance",
            "description": "You don't need to sleep, and magic can't put you to sleep. You can finish a Long Rest in 4 hours if you spend those hours in a trancelike meditation, during which you retain consciousness.",
            "species": [
                {
                    "index": "elf",
                    "url": "/api/2024/species/elf",
                    "name": "Elf"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        },
        {
            "index": "versatile",
            "url": "/api/2024/traits/versatile",
            "name": "Versatile",
            "description": "You gain an Origin feat of your choice (see \"Feats\"). Skilled is recommended.",
            "species": [
                {
                    "index": "human",
                    "url": "/api/2024/species/human",
                    "name": "Human"
                }
            ],
            "updated_at": "2026-04-23T07:06:29.006Z",
            "subspecies": []
        }
    ]
};
