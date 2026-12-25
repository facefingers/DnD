// Reads the active Character off the sheet and downloads it as a Long Story Short file.
import { activeCharacterId, character, switchCharacter } from '../characters/characters.js';
import { storage } from '../storage/storage.js';
import { getPinned } from '../characters/pinned-content.js';
import { classData, classRules, races } from '../data/catalog/active-catalogs.js';
import { rules2024Species } from '../character-creator/character-creator.js';
import { loadSpellDetails } from '../data/catalog/reference.js';
import { renderFeats } from '../feats/sheet-feats.js';
import { getProficiencyBonus } from '../domain/calculations.js';
import { parseHitDie } from '../level-up/hp.js';
import { getSaveProficiencies, getSkillBonusState, getWeaponRollData, getWeaponTypeAndProperties, getWeaponProficiencyStatus, skills } from '../sheet/sheet.js';
import { exportLssCharacter } from './lss-export.js';

const parse = (text, fallback) => { try { return JSON.parse(text) ?? fallback; } catch (e) { return fallback; } };
const clean = element => element.textContent.replace(/\u283F/g, '').replace(/\s+/g, ' ').trim();
const shown = element => !element.closest('.pinned-inactive, [hidden]');

// The cards of the notes tab as { title, lines }: hand-written, learned and feat cards alike.
function cards(modules) {
    return modules.flatMap(id => [...document.querySelectorAll(`#notes [data-notes-module="${id}"] .feature-card`)])
        .filter(shown)
        .map(card => ({
            title: card.querySelector('h3, h4') ? clean(card.querySelector('h3, h4')) : '',
            lines: [...card.querySelectorAll('p, li')].filter(line => !line.closest('.ability-uses') && !line.querySelector('p, li')).map(clean).filter(Boolean)
        }));
}

// The hand-written spell cards of a pinned Character, as { name, text }.
const pinnedSpells = () => [...document.querySelectorAll('.pinned-content .action-card:is(.spell-cantrip, [class*="spell-level"])')]
    .filter(shown)
    .map(card => ({ level: Number(card.className.match(/spell-level-?(\d)/)?.[1]) || 0, name: clean(card.querySelector('h4')), text: [...card.querySelectorAll('.action-details p')].map(clean).join('\n') }));

// SRD spells are linked by slug; a spell of the player's own stays in the notes.
async function spellList(edition, list) {
    const slugs = new Map();
    for (const locale of ['en', 'ru']) {
        try {
            const details = (await loadSpellDetails(edition, locale)).data;
            Object.entries(details).forEach(([slug, spell]) => slugs.set(String(spell.name).toLowerCase(), slug));
        } catch (e) { console.error(e); }
    }
    const found = [];
    const other = [];
    list.forEach(({ name, text }) => {
        const slug = slugs.get(name.toLowerCase());
        if (slug) found.push(slug); else other.push(text ? `${name}: ${text}` : name);
    });
    return { found: [...new Set(found)], other };
}

async function downloadLss() {
    await renderFeats();
    const payload = storage.exportCharacter(activeCharacterId);
    if (!payload) return;
    const { data } = payload;
    const edition = character.edition || '2014';

    const slots = parse(data['custom-slots'], {});
    const pinnedSlots = [...document.querySelectorAll('.pinned-content:not(.pinned-inactive) input.spell-slot-check')];
    if (pinnedSlots.length && !slots[1]) slots[1] = { total: pinnedSlots.length, used: pinnedSlots.filter(box => box.checked).length };

    const own = parse(data.spells, []).map(spell => ({ name: spell.name, text: spell.description || '' }));
    const spells = await spellList(edition, [...pinnedSpells(), ...own]);

    const inventory = parse(data.inventory, {});
    const species = edition === '2024' ? rules2024Species()[character.race] : races[character.race];
    const weapons = (inventory.weapon || []).map(item => {
        const roll = getWeaponRollData(item);
        const dice = String(item.detail || '').match(/(\d+)\s*[кkdд]\s*(\d+)/i);
        return {
            name: item.name,
            dice: dice ? `${dice[1]}к${dice[2]}` : '',
            ability: roll.attackAbility,
            proficient: getWeaponProficiencyStatus(item) !== false,
            damageType: getWeaponTypeAndProperties(item).damageType
        };
    });

    const file = exportLssCharacter({
        character,
        data,
        names: {
            class: classData[character.class]?.name,
            race: species?.name || String(character.race || '').replace(/^./, letter => letter.toUpperCase()),
            background: character.background || '',
            subclass: character.subclass?.name || (typeof character.subclass === 'string' ? character.subclass : '')
        },
        skills: Object.fromEntries(skills.map(skill => {
            const state = getSkillBonusState(skill);
            return [skill.name, state.hasExpertise ? 2 : state.hasProficiency ? 1 : 0];
        })),
        saves: getSaveProficiencies(),
        proficiency: getProficiencyBonus(character.level),
        speed: parse(document.getElementById('speed-display')?.textContent, 30),
        hitDie: parseHitDie(classRules[character.class]?.hitDie) || 8,
        slots,
        weapons,
        features: cards(['feats', 'racial', 'class', 'source-race', 'source-class', 'source-background', 'learned']),
        personality: cards(['personality', 'info']),
        equipment: Object.values(inventory).flat().map(item => ({ lines: [`${item.name}${item.count > 1 ? ` ×${item.count}` : ''}${item.detail ? ` — ${item.detail}` : ''}`] })),
        spellSlugs: spells.found,
        spellLines: spells.other,
        spellAbility: character.spellcastingAbility || (getPinned() ? 'int' : undefined),
        conditions: parse(data.conditions, [])
    });

    const url = URL.createObjectURL(new Blob([file], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeCharacterId}.lss.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// From the list of sheets: the file is read off the screen, so that Character is opened first.
function downloadCharacterLss(id) {
    if (id !== activeCharacterId) switchCharacter(id);
    return downloadLss();
}

export { cards, downloadCharacterLss, downloadLss, pinnedSpells };
