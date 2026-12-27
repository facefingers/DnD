// English equivalents of the locally authored 2014 class data (draft, pending owner review).
export const classData = {
    bard: {
        name: "Bard",
        nameEn: "Bard",
        hitDie: "d8",
        primaryStat: "Charisma",
        primaryStatShort: "CHA",
        complexity: "high",
        complexityColor: "#ef4444",
        description: "Support and social skill",
        savingThrows: [
            "Dexterity",
            "Charisma"
        ],
        armorProficiency: [
            "Light armor"
        ],
        weaponProficiency: [
            "Simple weapons",
            "Hand crossbows",
            "Longswords",
            "Rapiers",
            "Shortswords"
        ],
        skillsCount: 3,
        hpAtLevel1: 8
    },
    barbarian: {
        name: "Barbarian",
        nameEn: "Barbarian",
        hitDie: "d12",
        primaryStat: "Strength",
        primaryStatShort: "STR",
        complexity: "medium",
        complexityColor: "#f59e0b",
        description: "Damage and toughness",
        savingThrows: [
            "Strength",
            "Constitution"
        ],
        armorProficiency: [
            "Light armor",
            "Medium armor",
            "Shields"
        ],
        weaponProficiency: [
            "Simple weapons",
            "Martial weapons"
        ],
        skillsCount: 2,
        hpAtLevel1: 12
    },
    fighter: {
        name: "Fighter",
        nameEn: "Fighter",
        hitDie: "d10",
        primaryStat: "Strength or Dexterity",
        primaryStatShort: "STR/DEX",
        complexity: "low",
        complexityColor: "#22c55e",
        description: "Weapons and armour",
        savingThrows: [
            "Strength",
            "Constitution"
        ],
        armorProficiency: [
            "All armor",
            "Shields"
        ],
        weaponProficiency: [
            "Simple weapons",
            "Martial weapons"
        ],
        skillsCount: 2,
        hpAtLevel1: 10
    },
    wizard: {
        name: "Wizard",
        nameEn: "Wizard",
        hitDie: "d6",
        primaryStat: "Intelligence",
        primaryStatShort: "INT",
        complexity: "medium",
        complexityColor: "#f59e0b",
        description: "Many different spells",
        savingThrows: [
            "Intelligence",
            "Wisdom"
        ],
        armorProficiency: [
            "None"
        ],
        weaponProficiency: [
            "Daggers",
            "Darts",
            "Slings",
            "Quarterstaffs",
            "Light crossbows"
        ],
        skillsCount: 2,
        hpAtLevel1: 6
    },
    druid: {
        name: "Druid",
        nameEn: "Druid",
        hitDie: "d8",
        primaryStat: "Wisdom",
        primaryStatShort: "WIS",
        complexity: "high",
        complexityColor: "#ef4444",
        description: "Nature and shapeshifting",
        savingThrows: [
            "Intelligence",
            "Wisdom"
        ],
        armorProficiency: [
            "Light armor",
            "Medium armor",
            "Shields"
        ],
        weaponProficiency: [
            "Clubs",
            "Daggers",
            "Darts",
            "Spears",
            "Maces",
            "Quarterstaffs",
            "Scimitars",
            "Sickles",
            "Slings",
            "Spears"
        ],
        skillsCount: 2,
        hpAtLevel1: 8
    },
    cleric: {
        name: "Cleric",
        nameEn: "Cleric",
        hitDie: "d8",
        primaryStat: "Wisdom",
        primaryStatShort: "WIS",
        complexity: "medium",
        complexityColor: "#f59e0b",
        description: "Healing and protection",
        savingThrows: [
            "Wisdom",
            "Charisma"
        ],
        armorProficiency: [
            "Light armor",
            "Medium armor",
            "Shields"
        ],
        weaponProficiency: [
            "Simple weapons"
        ],
        skillsCount: 2,
        hpAtLevel1: 8
    },
    warlock: {
        name: "Warlock",
        nameEn: "Warlock",
        hitDie: "d8",
        primaryStat: "Charisma",
        primaryStatShort: "CHA",
        complexity: "high",
        complexityColor: "#ef4444",
        description: "Damage and clever tricks",
        savingThrows: [
            "Wisdom",
            "Charisma"
        ],
        armorProficiency: [
            "Light armor"
        ],
        weaponProficiency: [
            "Simple weapons"
        ],
        skillsCount: 2,
        hpAtLevel1: 8
    },
    monk: {
        name: "Monk",
        nameEn: "Monk",
        hitDie: "d8",
        primaryStat: "Dexterity and Wisdom",
        primaryStatShort: "DEX/WIS",
        complexity: "high",
        complexityColor: "#ef4444",
        description: "Speed and strikes",
        savingThrows: [
            "Strength",
            "Dexterity"
        ],
        armorProficiency: [
            "None"
        ],
        weaponProficiency: [
            "Simple weapons",
            "Shortswords"
        ],
        skillsCount: 2,
        hpAtLevel1: 8
    },
    paladin: {
        name: "Paladin",
        nameEn: "Paladin",
        hitDie: "d10",
        primaryStat: "Strength and Charisma",
        primaryStatShort: "STR/CHA",
        complexity: "medium",
        complexityColor: "#f59e0b",
        description: "Defence and a heavy blow",
        savingThrows: [
            "Wisdom",
            "Charisma"
        ],
        armorProficiency: [
            "All armor",
            "Shields"
        ],
        weaponProficiency: [
            "Simple weapons",
            "Martial weapons"
        ],
        skillsCount: 2,
        hpAtLevel1: 10
    },
    rogue: {
        name: "Rogue",
        nameEn: "Rogue",
        hitDie: "d8",
        primaryStat: "Dexterity",
        primaryStatShort: "DEX",
        complexity: "low",
        complexityColor: "#22c55e",
        description: "Stealth and skills",
        savingThrows: [
            "Dexterity",
            "Intelligence"
        ],
        armorProficiency: [
            "Light armor"
        ],
        weaponProficiency: [
            "Simple weapons",
            "Hand crossbows",
            "Longswords",
            "Rapiers",
            "Shortswords"
        ],
        skillsCount: 4,
        hpAtLevel1: 8
    },
    ranger: {
        name: "Ranger",
        nameEn: "Ranger",
        hitDie: "d10",
        primaryStat: "Dexterity and Wisdom",
        primaryStatShort: "DEX/WIS",
        complexity: "medium",
        complexityColor: "#f59e0b",
        description: "Archery and scouting",
        savingThrows: [
            "Strength",
            "Dexterity"
        ],
        armorProficiency: [
            "Light armor",
            "Medium armor",
            "Shields"
        ],
        weaponProficiency: [
            "Simple weapons",
            "Martial weapons"
        ],
        skillsCount: 3,
        hpAtLevel1: 10
    },
    sorcerer: {
        name: "Sorcerer",
        nameEn: "Sorcerer",
        hitDie: "d6",
        primaryStat: "Charisma",
        primaryStatShort: "CHA",
        complexity: "high",
        complexityColor: "#ef4444",
        description: "Inborn magic",
        savingThrows: [
            "Constitution",
            "Charisma"
        ],
        armorProficiency: [
            "None"
        ],
        weaponProficiency: [
            "Daggers",
            "Darts",
            "Slings",
            "Quarterstaffs",
            "Light crossbows"
        ],
        skillsCount: 2,
        hpAtLevel1: 6
    }
};
