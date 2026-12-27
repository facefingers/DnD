// Reads the active Character off the sheet and opens the print dialog (where "Save as PDF" lives).
import { hitDicePool } from '../level-up/multiclass.js';
import { activeCharacterId, character, getRaceName, switchCharacter } from '../characters/characters.js';
import { storage } from '../storage/storage.js';
import { classData, classRules } from '../data/catalog/active-catalogs.js';
import { renderFeats } from '../feats/sheet-feats.js';
import { getProficiencyBonus } from '../domain/calculations.js';
import { getLocale, t } from '../i18n/i18n.js';
import { localizedItemName, localizedSpell } from '../i18n/stored-text-loader.js';
import { getInventoryWeapons, getWeaponInfo } from '../spells/custom-content.js';
import { getMod, getSaveProficiencies, getSkillBonusState, skillLabel, skills } from '../sheet/sheet.js';
import { skillBonusParts } from '../domain/skill-check.js';
import { cards, pinnedSpells } from './lss-download.js';
import { buildPrintSheet } from './print-sheet.js';

const parse = (text, fallback) => { try { return JSON.parse(text) ?? fallback; } catch (e) { return fallback; } };
const onSheet = (id, fallback) => document.getElementById(id)?.textContent.trim() || fallback;
const signed = value => `${value >= 0 ? '+' : '−'}${Math.abs(value)}`;

function skillLine(skill, proficiencyBonus) {
    const state = getSkillBonusState(skill);
    const { total } = skillBonusParts({ mod: getMod(skill.ability), proficiencyBonus, hasProficiency: state.hasProficiency, hasExpertise: state.hasExpertise, sources: state.activeSources });
    return { name: skillLabel(skill.name), bonus: total, level: state.multiplier > 1 ? 2 : state.multiplier > 0 ? 1 : 0 };
}

// The text of an element as printed: without drag handles, buttons and step numbers.
function plain(element) {
    const copy = element.cloneNode(true);
    copy.querySelectorAll('.sortable-card-handle, button, .combat-step-number').forEach(part => part.remove());
    return copy.textContent.replace(/\s+/g, ' ').trim();
}

// Cards the sheet draws from its markup, as { title, lines }.
const domCards = selector => [...document.querySelectorAll(selector)]
    .filter(card => !card.closest('.pinned-inactive, [hidden]'))
    .map(card => {
        const heading = card.querySelector('h3, h4');
        return {
            title: heading ? plain(heading) : '',
            lines: [...card.querySelectorAll('h4, p, li, .component-row')]
                .filter(line => line !== heading && !line.querySelector('p, li'))
                .map(plain).filter(Boolean)
        };
    })
    .filter(card => card.lines.length);

// The "general information" block: proficiencies and languages under small headings.
function infoCards() {
    const found = [];
    document.querySelectorAll('#notes [data-notes-module="info"] :is(h3, h4, p, li), #notes [data-notes-module="proficiencies"] :is(h2 [data-i18n], p)').forEach(element => {
        if (element.closest('.pinned-inactive, [hidden]')) return;
        if (element.matches('h3, h4, span')) found.push({ title: plain(element), lines: [] });
        else if (found.length) found[found.length - 1].lines.push(plain(element));
    });
    return found.filter(card => card.lines.length);
}

const spellStats = () => ['spell-dc-calc', 'spell-attack-calc']
    .map(id => [...(document.getElementById(id)?.childNodes || [])].map(node => node.textContent.trim()).filter(Boolean).join(' ').replace(/\s+/g, ' '))
    .filter(Boolean);

function journalEntries() {
    const read = key => parse(storage.getItem(`${activeCharacterId}-${key}`), []);
    return [
        ...read('journal').map(entry => ({ title: [entry.date, entry.title].filter(Boolean).join(' · '), lines: String(entry.text || '').split('\n').filter(line => line.trim()) })),
        ...read('events').map(event => ({ title: event.name, lines: [[event.location, t('journal.events.inDays', { days: event.daysLeft })].filter(Boolean).join(' · ')] }))
    ];
}

function attackList() {
    const strength = getMod('str');
    const unarmed = {
        name: t('combat.weapon.unarmed'), proficient: true,
        hit: strength + getProficiencyBonus(character.level), damage: `${t('spells.roll.dice', { dice: 1, sides: 4 })}${strength ? signed(strength) : ''}`
    };
    return [unarmed, ...getInventoryWeapons().map(item => {
        const info = getWeaponInfo(item);
        const dice = info.dice ? `${t('spells.roll.dice', { dice: info.dice, sides: info.sides })}${info.mod ? signed(info.mod) : ''}` : '—';
        return { name: localizedItemName(character, item), proficient: info.proficient, hit: info.hit, damage: [dice, info.dmgType].filter(Boolean).join(' ') };
    })];
}

function spellEntries(data) {
    const own = parse(data.spells, []).map(spell => localizedSpell(character, spell))
        .map(spell => ({ level: Number(spell.level) || 0, name: spell.name, text: spell.description || '' }));
    return [...pinnedSpells(), ...own]
        .sort((a, b) => (a.level || 0) - (b.level || 0))
        .map(spell => ({ title: `${spell.name}${spell.level ? ` (${t('print.level', { level: spell.level })})` : ''}`, lines: String(spell.text || '').split('\n').filter(line => line.trim()) }));
}

function slotList(data) {
    const slots = parse(data['custom-slots'], {});
    const pinned = [...document.querySelectorAll('.pinned-content:not(.pinned-inactive) input.spell-slot-check')];
    if (pinned.length && !slots[1]) slots[1] = { total: pinned.length, used: pinned.filter(box => box.checked).length };
    return Object.entries(slots).map(([level, slot]) => ({ label: t('print.level', { level }), total: Number(slot.total) || 0, used: Number(slot.used) || 0 }));
}

async function printSheet() {
    await renderFeats();
    const payload = storage.exportCharacter(activeCharacterId);
    if (!payload) return;
    const { data } = payload;
    const edition = character.edition || '2014';
    const race = getRaceName(character.race, edition);
    const subclass = character.subclass?.name || (typeof character.subclass === 'string' ? character.subclass : '');
    const proficiency = getProficiencyBonus(character.level);
    const saves = getSaveProficiencies();
    const money = parse(data.money, character.money || {});
    const inventory = parse(data.inventory, {});

    const html = buildPrintSheet({
        lang: getLocale(),
        name: character.name,
        subtitle: [race, `${classData[character.class]?.name || character.class} ${character.level}`, subclass, character.background],
        fontLinks: [...document.querySelectorAll('link[href*="fonts.googleapis.com/css"]')].map(link => link.outerHTML).join(''),
        labels: {
            save: t('sheet.stats.rowSave'),
            attacks: t('print.attacks'), spells: t('print.spells'), features: t('print.features'),
            personality: t('print.personality'), equipment: t('print.equipment'), notes: t('print.notes'),
            actions: t('print.actions'), proficiencies: t('print.proficiencies'), journal: t('print.journal'), guide: t('print.guide')
        },
        stats: [
            { label: t('sheet.stats.ac'), value: onSheet('ac-display', character.ac) },
            { label: t('sheet.stats.initiative'), value: onSheet('init-display', signed(getMod('dex'))) },
            { label: t('sheet.stats.speed'), value: onSheet('speed-display', 30) },
            { label: t('sheet.hp.title'), value: character.hpMax },
            { label: t('print.hitDie'), value: hitDicePool(character, classRules, t('print.die')) },
            { label: t('sheet.stats.proficiencyBonus'), value: signed(proficiency) },
            { label: t('sheet.stats.passiveShort'), value: onSheet('passive-perception', 10) }
        ],
        abilities: ['str', 'dex', 'con', 'int', 'wis', 'cha'].map(key => ({
            name: t(`creator.abilityName.${key}`),
            score: character[key],
            mod: getMod(key),
            save: getMod(key) + (saves.includes(key) ? proficiency : 0),
            saveProficient: saves.includes(key),
            skills: skills.filter(skill => skill.ability === key).map(skill => skillLine(skill, proficiency))
        })),
        attacks: attackList(),
        slots: slotList(data),
        spells: spellEntries(data),
        spellStats: spellEntries(data).length || slotList(data).length ? spellStats() : [],
        actions: domCards('#combat .pinned-content .action-card'),
        proficiencies: infoCards(),
        journal: journalEntries(),
        guide: domCards('#guide .combat-phase, #guide .pinned-content .action-card'),
        features: cards(['feats', 'racial', 'class', 'source-race', 'source-class', 'source-background', 'learned']),
        personality: cards(['personality', 'info']),
        equipment: Object.values(inventory).flat().map(item => `${localizedItemName(character, item)}${item.count > 1 ? ` ×${item.count}` : ''}${item.detail ? ` — ${item.detail}` : ''}`),
        money: ['mithril', 'platinum', 'gold', 'silver', 'copper'].filter(coin => money[coin]).map(coin => `${money[coin]} ${t(`money.label.${coin}`)}`).join(' · '),
        notes: parse(data.notes, []).map(note => (typeof note === 'string' ? note : note?.text || '')).filter(Boolean)
    });

    printFrame(html, character.name);
}

// A hidden frame keeps the app's own styles out of the printed page. The browser names the PDF
// after the document title, so the app's title is swapped while the dialog is open.
function printFrame(html, title) {
    document.getElementById('print-frame')?.remove();
    const frame = document.createElement('iframe');
    frame.id = 'print-frame';
    frame.setAttribute('aria-hidden', 'true');
    frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
    frame.onload = async () => {
        await frame.contentDocument.fonts?.ready;
        const appTitle = document.title;
        document.title = title;
        frame.contentWindow.addEventListener('afterprint', () => { document.title = appTitle; }, { once: true });
        frame.contentWindow.focus();
        frame.contentWindow.print();
    };
    frame.srcdoc = html;
    document.body.appendChild(frame);
}

// From the list of sheets: the page is read off the screen, so that Character is opened first.
function printCharacter(id) {
    if (id !== activeCharacterId) switchCharacter(id);
    return printSheet();
}

export { printCharacter, printSheet };
