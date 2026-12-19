// Glue between the Character Creator and the creation rules engine (src/rules-engine): loads the rule
// data, runs the engine on what the form currently says, and turns its answer into labels, inventory
// records and the receipt. No DOM here: the Creator passes values in and draws what comes back.
import { loadRuleSetWithCustom as loadRuleSet } from '../custom-rules/custom-rules.js';
import { loadEquipment } from '../data/catalog/reference.js';
import { SKILL_NAMES_RU, resolveCreation } from '../rules-engine/engine.js';
import { escapeHtml } from '../cards/cards.js';
import { getLocale, t } from '../i18n/i18n.js';

const SKILL_ID_BY_SHEET_NAME = Object.fromEntries(Object.entries(SKILL_NAMES_RU).map(([id, name]) => [name, id]));
const skillIdOf = sheetName => SKILL_ID_BY_SHEET_NAME[sheetName] || sheetName;

// What the form says, run through the engine. `input` = { edition, classId, speciesId, subspeciesId,
// backgroundId, abilityScores, classSkills (sheet skill names), equipment, answers }.
async function runCreation(input, locale = getLocale()) {
    const [ruleSet, equipment] = await Promise.all([loadRuleSet(input.edition, locale), loadEquipment(input.edition, locale)]);
    const result = resolveCreation({
        ruleSet,
        equipment: equipment.data,
        selection: {
            level: 1,
            edition: input.edition,
            classId: input.classId,
            speciesId: input.speciesId,
            subspeciesId: input.subspeciesId || null,
            backgroundId: input.backgroundId,
            abilityScores: input.abilityScores,
            classSkills: [...input.classSkills].map(skillIdOf),
            equipment: input.equipment,
            answers: input.answers
        }
    });
    return { result, ruleSet, namesById: new Map(equipment.data.map(item => [item.index, item.name])) };
}

// ---- labels ----

const lookup = (prefix, id, fallback) => {
    const key = `receipt.${prefix}.${id}`;
    const text = t(key);
    return text === key ? (fallback ?? id.replace(/-/g, ' ')) : text;
};
const categoryName = id => lookup('category', id);
const coinName = unit => t(`receipt.coin.${unit}`);

function optionLabel(option, namesById) {
    if (!option) return '';
    if (option.item) return `${option.count > 1 ? `${option.count} × ` : ''}${namesById.get(option.item) || option.item}`;
    if (option.category) return t('receipt.optionChoice', { category: categoryName(option.category) });
    if (option.money) return `${option.money.amount} ${coinName(option.money.unit)}`;
    if (option.bundle) return option.bundle.map(part => optionLabel(part, namesById)).join(', ');
    if (option.choice) {
        if (option.choice.category) return t('receipt.optionChoice', { category: categoryName(option.choice.category) });
        return `(${option.choice.from.map(part => optionLabel(part, namesById)).join(' / ')})`;
    }
    return option.text || '';
}

// A decision of the engine as a form field: { id, label, options: [{ value, label }], value }.
function decisionField(decision, namesById) {
    const [kind, index] = decision.id.split('.');
    const n = Number(index) + 1;
    const label = decision.kind === 'pick'
        ? t(`receipt.choiceLabel.pick.${kind}`, { category: categoryName(decision.category) })
        : t(`receipt.choiceLabel.${kind}`, { n });
    const options = decision.kind === 'pick'
        ? decision.options
        : decision.options.map(({ value, option }, i) => ({ value, label: `${String.fromCharCode(65 + i)}. ${optionLabel(option, namesById)}` }));
    return { id: decision.id, kind: decision.kind, label, options, value: decision.value };
}

// "1к8 рубящий" / "1d8 slashing", the form the inventory already shows for weapons.
function formatDamage(damage) {
    if (!damage) return '';
    const dice = getLocale() === 'ru' ? damage.dice.replace('d', 'к') : damage.dice;
    return `${dice} ${lookup('damage', damage.type)}`;
}

// ---- inventory ----

const emptyInventory = () => ({ weapon: [], armor: [], tool: [], consumable: [], ingredient: [], misc: [] });

// The engine's items as the inventory the sheet stores. Equal items from one source merge.
function inventoryFromResult(result) {
    const inventory = emptyInventory();
    for (const item of result.items) {
        const detail = item.source.kind === 'background' ? t('creator.inventory.fromBackground') : t('creator.inventory.startingGear');
        const bucket = inventory[item.category];
        const existing = item.itemId && bucket.find(entry => entry.itemId === item.itemId && entry.detail === detail);
        if (existing) { existing.count += item.count; continue; }
        const damage = formatDamage(item.damage);
        bucket.push({ itemId: item.itemId, name: item.name, detail: item.category === 'weapon' ? (damage || detail) : detail, description: item.category === 'weapon' ? damage : '', count: item.count, equipped: item.equipped });
    }
    return inventory;
}

// ---- receipt ----

function giveText(give, namesById, sheetSkillLabel, abilityName) {
    switch (give.type) {
        case 'hitDie': return t('receipt.hitDie', { die: give.die });
        case 'save': return t('receipt.save', { name: abilityName(give.id) });
        case 'skill': return t('receipt.skill', { name: sheetSkillLabel(SKILL_NAMES_RU[give.id] || give.id) });
        case 'proficiency': return t('receipt.proficiency', { name: lookup('prof', give.id) });
        case 'speed': return t('receipt.speed', { value: give.value });
        case 'darkvision': return t('receipt.darkvision', { value: give.value });
        case 'language': return t('receipt.language', { name: lookup('lang', give.id) });
        case 'languageChoices': return t('receipt.languageChoices', { count: give.count });
        case 'trait': return t('receipt.trait', { name: give.name });
        case 'tool': return t('receipt.tool', { name: namesById.get(give.id) || lookup('prof', give.id) });
        case 'toolChoice': return t('receipt.toolChoice', { group: categoryName(give.group === 'gaming-set' ? 'gaming-sets' : give.group) });
        case 'feat': return t('receipt.feat', { name: give.name });
        case 'item': return give.count > 1 ? t('receipt.itemCount', { count: give.count, name: give.name }) : t('receipt.item', { name: give.name });
        case 'money': return t('receipt.money', { amount: give.amount, unit: coinName(give.unit) });
        default: return '';
    }
}

// The receipt as HTML: one block per source (class, species, background) listing what it gave.
function receiptHtml(result, { skillLabel, abilityName, namesById }) {
    const blocks = result.receipt.map(entry => {
        const lines = entry.gives.map(give => giveText(give, namesById, skillLabel, abilityName)).filter(Boolean);
        return `<section class="receipt-block"><h4>${escapeHtml(t(`receipt.source.${entry.source.kind}`))}: ${escapeHtml(entry.name)}</h4><ul>${lines.map(line => `<li>${escapeHtml(line)}</li>`).join('')}</ul></section>`;
    }).join('');
    const total = t('receipt.total', { gold: result.wallet.gold, ac: result.armorClass, hp: result.hitPoints });
    return `<div class="receipt">${blocks}<p class="receipt-total">${escapeHtml(total)}</p></div>`;
}

export { decisionField, formatDamage, inventoryFromResult, optionLabel, receiptHtml, runCreation, skillIdOf };
