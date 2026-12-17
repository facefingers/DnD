export const CLASS_STRUCTURE = {
    "barbarian": {
        "hitDie": 12,
        "savingThrows": [
            "str",
            "con"
        ],
        "proficiencies": [
            "light-armor",
            "medium-armor",
            "shields",
            "simple-weapons",
            "martial-weapons"
        ],
        "skillChoices": {
            "choose": 2,
            "from": [
                "animal-handling",
                "athletics",
                "intimidation",
                "nature",
                "perception",
                "survival"
            ]
        },
        "startingEquipment": [
            {
                "item": "explorers-pack",
                "count": 1
            },
            {
                "item": "javelin",
                "count": 4
            }
        ],
        "startingEquipmentChoices": [
            {
                "choose": 1,
                "from": [
                    {
                        "item": "greataxe",
                        "count": 1
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "martial-melee-weapons"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "handaxe",
                        "count": 2
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "simple-weapons"
                        }
                    }
                ]
            }
        ]
    },
    "bard": {
        "hitDie": 8,
        "savingThrows": [
            "dex",
            "cha"
        ],
        "proficiencies": [
            "light-armor",
            "simple-weapons",
            "longswords",
            "rapiers",
            "shortswords",
            "hand-crossbows"
        ],
        "skillChoices": {
            "choose": 3,
            "from": [
                "acrobatics",
                "animal-handling",
                "arcana",
                "athletics",
                "deception",
                "history",
                "insight",
                "intimidation",
                "investigation",
                "medicine",
                "nature",
                "perception",
                "performance",
                "persuasion",
                "religion",
                "sleight-of-hand",
                "stealth",
                "survival"
            ]
        },
        "startingEquipment": [
            {
                "item": "leather-armor",
                "count": 1
            },
            {
                "item": "dagger",
                "count": 1
            }
        ],
        "startingEquipmentChoices": [
            {
                "choose": 1,
                "from": [
                    {
                        "item": "rapier",
                        "count": 1
                    },
                    {
                        "item": "longsword",
                        "count": 1
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "simple-weapons"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "diplomats-pack",
                        "count": 1
                    },
                    {
                        "item": "entertainers-pack",
                        "count": 1
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "lute",
                        "count": 1
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "musical-instruments"
                        }
                    }
                ]
            }
        ]
    },
    "cleric": {
        "hitDie": 8,
        "savingThrows": [
            "wis",
            "cha"
        ],
        "proficiencies": [
            "light-armor",
            "medium-armor",
            "shields",
            "simple-weapons"
        ],
        "skillChoices": {
            "choose": 2,
            "from": [
                "history",
                "insight",
                "medicine",
                "persuasion",
                "religion"
            ]
        },
        "startingEquipment": [
            {
                "item": "shield",
                "count": 1
            }
        ],
        "startingEquipmentChoices": [
            {
                "choose": 1,
                "from": [
                    {
                        "item": "mace",
                        "count": 1
                    },
                    {
                        "item": "warhammer",
                        "count": 1
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "scale-mail",
                        "count": 1
                    },
                    {
                        "item": "leather-armor",
                        "count": 1
                    },
                    {
                        "item": "chain-mail",
                        "count": 1
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "bundle": [
                            {
                                "item": "crossbow-light",
                                "count": 1
                            },
                            {
                                "item": "crossbow-bolt",
                                "count": 20
                            }
                        ]
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "simple-weapons"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "priests-pack",
                        "count": 1
                    },
                    {
                        "item": "explorers-pack",
                        "count": 1
                    }
                ]
            },
            {
                "choose": 1,
                "category": "holy-symbols"
            }
        ]
    },
    "druid": {
        "hitDie": 8,
        "savingThrows": [
            "int",
            "wis"
        ],
        "proficiencies": [
            "light-armor",
            "medium-armor",
            "shields",
            "clubs",
            "daggers",
            "javelins",
            "maces",
            "quarterstaffs",
            "sickles",
            "spears",
            "darts",
            "slings",
            "scimitars",
            "herbalism-kit"
        ],
        "skillChoices": {
            "choose": 2,
            "from": [
                "arcana",
                "animal-handling",
                "insight",
                "medicine",
                "nature",
                "perception",
                "religion",
                "survival"
            ]
        },
        "startingEquipment": [
            {
                "item": "leather-armor",
                "count": 1
            },
            {
                "item": "explorers-pack",
                "count": 1
            }
        ],
        "startingEquipmentChoices": [
            {
                "choose": 1,
                "from": [
                    {
                        "item": "shield",
                        "count": 1
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "simple-weapons"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "scimitar",
                        "count": 1
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "simple-melee-weapons"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "category": "druidic-foci"
            }
        ]
    },
    "fighter": {
        "hitDie": 10,
        "savingThrows": [
            "str",
            "con"
        ],
        "proficiencies": [
            "all-armor",
            "shields",
            "simple-weapons",
            "martial-weapons"
        ],
        "skillChoices": {
            "choose": 2,
            "from": [
                "acrobatics",
                "animal-handling",
                "athletics",
                "history",
                "insight",
                "intimidation",
                "perception",
                "survival"
            ]
        },
        "startingEquipment": [],
        "startingEquipmentChoices": [
            {
                "choose": 1,
                "from": [
                    {
                        "item": "chain-mail",
                        "count": 1
                    },
                    {
                        "bundle": [
                            {
                                "item": "leather-armor",
                                "count": 1
                            },
                            {
                                "item": "longbow",
                                "count": 1
                            },
                            {
                                "item": "arrow",
                                "count": 20
                            }
                        ]
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "bundle": [
                            {
                                "choice": {
                                    "choose": 1,
                                    "category": "martial-weapons"
                                }
                            },
                            {
                                "item": "shield",
                                "count": 1
                            }
                        ]
                    },
                    {
                        "choice": {
                            "choose": 2,
                            "category": "martial-weapons"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "bundle": [
                            {
                                "item": "crossbow-light",
                                "count": 1
                            },
                            {
                                "item": "crossbow-bolt",
                                "count": 20
                            }
                        ]
                    },
                    {
                        "item": "handaxe",
                        "count": 2
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "dungeoneers-pack",
                        "count": 1
                    },
                    {
                        "item": "explorers-pack",
                        "count": 1
                    }
                ]
            }
        ]
    },
    "monk": {
        "hitDie": 8,
        "savingThrows": [
            "str",
            "dex"
        ],
        "proficiencies": [
            "simple-weapons",
            "shortswords"
        ],
        "skillChoices": {
            "choose": 2,
            "from": [
                "acrobatics",
                "athletics",
                "history",
                "insight",
                "religion",
                "stealth"
            ]
        },
        "startingEquipment": [
            {
                "item": "dart",
                "count": 10
            }
        ],
        "startingEquipmentChoices": [
            {
                "choose": 1,
                "from": [
                    {
                        "item": "shortsword",
                        "count": 1
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "simple-weapons"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "dungeoneers-pack",
                        "count": 1
                    },
                    {
                        "item": "explorers-pack",
                        "count": 1
                    }
                ]
            }
        ]
    },
    "paladin": {
        "hitDie": 10,
        "savingThrows": [
            "wis",
            "cha"
        ],
        "proficiencies": [
            "all-armor",
            "shields",
            "simple-weapons",
            "martial-weapons"
        ],
        "skillChoices": {
            "choose": 2,
            "from": [
                "athletics",
                "insight",
                "intimidation",
                "medicine",
                "persuasion",
                "religion"
            ]
        },
        "startingEquipment": [
            {
                "item": "chain-mail",
                "count": 1
            }
        ],
        "startingEquipmentChoices": [
            {
                "choose": 1,
                "from": [
                    {
                        "bundle": [
                            {
                                "choice": {
                                    "choose": 1,
                                    "category": "martial-weapons"
                                }
                            },
                            {
                                "item": "shield",
                                "count": 1
                            }
                        ]
                    },
                    {
                        "choice": {
                            "choose": 2,
                            "category": "martial-weapons"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "javelin",
                        "count": 5
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "simple-weapons"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "priests-pack",
                        "count": 1
                    },
                    {
                        "item": "explorers-pack",
                        "count": 1
                    }
                ]
            },
            {
                "choose": 1,
                "category": "holy-symbols"
            }
        ]
    },
    "ranger": {
        "hitDie": 10,
        "savingThrows": [
            "str",
            "dex"
        ],
        "proficiencies": [
            "light-armor",
            "medium-armor",
            "shields",
            "simple-weapons",
            "martial-weapons"
        ],
        "skillChoices": {
            "choose": 3,
            "from": [
                "animal-handling",
                "athletics",
                "insight",
                "investigation",
                "nature",
                "perception",
                "stealth",
                "survival"
            ]
        },
        "startingEquipment": [
            {
                "item": "longbow",
                "count": 1
            },
            {
                "item": "arrow",
                "count": 20
            }
        ],
        "startingEquipmentChoices": [
            {
                "choose": 1,
                "from": [
                    {
                        "item": "scale-mail",
                        "count": 1
                    },
                    {
                        "item": "leather-armor",
                        "count": 1
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "shortsword",
                        "count": 2
                    },
                    {
                        "choice": {
                            "choose": 2,
                            "category": "simple-melee-weapons"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "dungeoneers-pack",
                        "count": 1
                    },
                    {
                        "item": "explorers-pack",
                        "count": 1
                    }
                ]
            }
        ]
    },
    "rogue": {
        "hitDie": 8,
        "savingThrows": [
            "dex",
            "int"
        ],
        "proficiencies": [
            "light-armor",
            "simple-weapons",
            "longswords",
            "rapiers",
            "shortswords",
            "hand-crossbows",
            "thieves-tools"
        ],
        "skillChoices": {
            "choose": 4,
            "from": [
                "acrobatics",
                "athletics",
                "deception",
                "insight",
                "intimidation",
                "investigation",
                "perception",
                "performance",
                "persuasion",
                "sleight-of-hand",
                "stealth"
            ]
        },
        "startingEquipment": [
            {
                "item": "leather-armor",
                "count": 1
            },
            {
                "item": "dagger",
                "count": 2
            },
            {
                "item": "thieves-tools",
                "count": 1
            }
        ],
        "startingEquipmentChoices": [
            {
                "choose": 1,
                "from": [
                    {
                        "item": "rapier",
                        "count": 1
                    },
                    {
                        "item": "shortsword",
                        "count": 1
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "bundle": [
                            {
                                "item": "shortbow",
                                "count": 1
                            },
                            {
                                "item": "arrow",
                                "count": 20
                            }
                        ]
                    },
                    {
                        "item": "shortsword",
                        "count": 1
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "burglars-pack",
                        "count": 1
                    },
                    {
                        "item": "dungeoneers-pack",
                        "count": 1
                    },
                    {
                        "item": "explorers-pack",
                        "count": 1
                    }
                ]
            }
        ]
    },
    "sorcerer": {
        "hitDie": 6,
        "savingThrows": [
            "con",
            "cha"
        ],
        "proficiencies": [
            "daggers",
            "darts",
            "slings",
            "quarterstaffs",
            "crossbows-light"
        ],
        "skillChoices": {
            "choose": 2,
            "from": [
                "arcana",
                "deception",
                "insight",
                "intimidation",
                "persuasion",
                "religion"
            ]
        },
        "startingEquipment": [
            {
                "item": "dagger",
                "count": 2
            }
        ],
        "startingEquipmentChoices": [
            {
                "choose": 1,
                "from": [
                    {
                        "bundle": [
                            {
                                "item": "crossbow-light",
                                "count": 1
                            },
                            {
                                "item": "crossbow-bolt",
                                "count": 20
                            }
                        ]
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "simple-weapons"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "component-pouch",
                        "count": 1
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "arcane-foci"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "dungeoneers-pack",
                        "count": 1
                    },
                    {
                        "item": "explorers-pack",
                        "count": 1
                    }
                ]
            }
        ]
    },
    "warlock": {
        "hitDie": 8,
        "savingThrows": [
            "wis",
            "cha"
        ],
        "proficiencies": [
            "light-armor",
            "simple-weapons"
        ],
        "skillChoices": {
            "choose": 2,
            "from": [
                "arcana",
                "deception",
                "history",
                "intimidation",
                "investigation",
                "nature",
                "religion"
            ]
        },
        "startingEquipment": [
            {
                "item": "dagger",
                "count": 2
            },
            {
                "item": "leather-armor",
                "count": 1
            }
        ],
        "startingEquipmentChoices": [
            {
                "choose": 1,
                "from": [
                    {
                        "bundle": [
                            {
                                "item": "crossbow-light",
                                "count": 1
                            },
                            {
                                "item": "crossbow-bolt",
                                "count": 20
                            }
                        ]
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "simple-weapons"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "component-pouch",
                        "count": 1
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "arcane-foci"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "scholars-pack",
                        "count": 1
                    },
                    {
                        "item": "dungeoneers-pack",
                        "count": 1
                    }
                ]
            },
            {
                "choose": 1,
                "category": "simple-weapons"
            }
        ]
    },
    "wizard": {
        "hitDie": 6,
        "savingThrows": [
            "int",
            "wis"
        ],
        "proficiencies": [
            "daggers",
            "darts",
            "slings",
            "quarterstaffs",
            "crossbows-light"
        ],
        "skillChoices": {
            "choose": 2,
            "from": [
                "arcana",
                "history",
                "insight",
                "investigation",
                "medicine",
                "religion"
            ]
        },
        "startingEquipment": [
            {
                "item": "spellbook",
                "count": 1
            }
        ],
        "startingEquipmentChoices": [
            {
                "choose": 1,
                "from": [
                    {
                        "item": "quarterstaff",
                        "count": 1
                    },
                    {
                        "item": "dagger",
                        "count": 1
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "component-pouch",
                        "count": 1
                    },
                    {
                        "choice": {
                            "choose": 1,
                            "category": "arcane-foci"
                        }
                    }
                ]
            },
            {
                "choose": 1,
                "from": [
                    {
                        "item": "scholars-pack",
                        "count": 1
                    },
                    {
                        "item": "explorers-pack",
                        "count": 1
                    }
                ]
            }
        ]
    }
};
