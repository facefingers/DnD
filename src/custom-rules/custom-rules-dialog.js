// The "My rules" dialog: lists the player's custom classes, species and feats and adds or removes them.
// Rules for what an entry may contain are in custom-rules.js; this file only draws forms and reads them.
import { ABILITIES, FEAT_CATEGORIES, HIT_DICE, SKILLS, addEntry, loadCustomRules, removeEntry, saveCustomRules } from './custom-rules.js';
import { refreshCustomRules } from '../data/catalog/active-catalogs.js';
import { escapeHtml } from '../cards/cards.js';
import { t } from '../i18n/i18n.js';

const $ = id => document.getElementById(id);
const field = (id, label, control) => `<label class="custom-field" for="${id}"><span>${escapeHtml(label)}</span>${control}</label>`;
const abilityName = key => t(`creator.abilityName.${key}`);
const abilityOptions = (blank) => (blank ? `<option value="">${escapeHtml(t('customRules.none'))}</option>` : '') + ABILITIES.map(key => `<option value="${key}">${escapeHtml(abilityName(key))}</option>`).join('');

function listHtml(kind, entries) {
    if (!entries.length) return `<p class="detail-card-note">${escapeHtml(t('customRules.empty'))}</p>`;
    return `<ul class="custom-list">${entries.map(entry => `<li><span>${escapeHtml(entry.name)}</span><button type="button" class="btn-cancel" data-remove="${kind}:${entry.id}">${escapeHtml(t('customRules.remove'))}</button></li>`).join('')}</ul>`;
}

function formHtml() {
    return {
        feats: `
            ${field('cr-feat-name', t('customRules.name'), '<input class="form-input" id="cr-feat-name" type="text">')}
            ${field('cr-feat-category', t('customRules.feat.category'), `<select class="form-input" id="cr-feat-category">${FEAT_CATEGORIES.map(id => `<option value="${id}">${escapeHtml(t(`customRules.feat.category.${id}`))}</option>`).join('')}</select>`)}
            ${field('cr-feat-level', t('customRules.feat.minLevel'), '<input class="form-input" id="cr-feat-level" type="number" min="1" max="20" inputmode="numeric">')}
            ${field('cr-feat-description', t('customRules.description'), '<textarea class="form-input" id="cr-feat-description" rows="3"></textarea>')}`,
        species: `
            ${field('cr-sp-name', t('customRules.name'), '<input class="form-input" id="cr-sp-name" type="text">')}
            ${field('cr-sp-size', t('customRules.species.size'), `<select class="form-input" id="cr-sp-size"><option value="medium">${escapeHtml(t('customRules.size.medium'))}</option><option value="small">${escapeHtml(t('customRules.size.small'))}</option></select>`)}
            ${field('cr-sp-speed', t('customRules.species.speed'), '<input class="form-input" id="cr-sp-speed" type="number" min="0" value="30" inputmode="numeric">')}
            ${field('cr-sp-dv', t('customRules.species.darkvision'), '<input class="form-input" id="cr-sp-dv" type="number" min="0" inputmode="numeric">')}
            <div class="custom-abilities">${ABILITIES.map(key => field(`cr-sp-${key}`, abilityName(key), `<input class="form-input" id="cr-sp-${key}" type="number" min="-2" max="3" inputmode="numeric" placeholder="0">`)).join('')}</div>
            ${field('cr-sp-languages', t('customRules.species.languages'), '<input class="form-input" id="cr-sp-languages" type="text">')}
            ${field('cr-sp-traits', t('customRules.species.traits'), '<textarea class="form-input" id="cr-sp-traits" rows="3"></textarea>')}`,
        classes: `
            ${field('cr-cl-name', t('customRules.name'), '<input class="form-input" id="cr-cl-name" type="text">')}
            ${field('cr-cl-die', t('customRules.class.hitDie'), `<select class="form-input" id="cr-cl-die">${HIT_DICE.map(die => `<option value="${die}"${die === 8 ? ' selected' : ''}>d${die}</option>`).join('')}</select>`)}
            ${field('cr-cl-save1', t('customRules.class.save1'), `<select class="form-input" id="cr-cl-save1">${abilityOptions(false)}</select>`)}
            ${field('cr-cl-save2', t('customRules.class.save2'), `<select class="form-input" id="cr-cl-save2">${ABILITIES.map((key, i) => `<option value="${key}"${i === 2 ? ' selected' : ''}>${escapeHtml(abilityName(key))}</option>`).join('')}</select>`)}
            ${field('cr-cl-choose', t('customRules.class.skillChoose'), '<input class="form-input" id="cr-cl-choose" type="number" min="0" max="6" value="2" inputmode="numeric">')}
            <fieldset class="custom-skills"><legend>${escapeHtml(t('customRules.class.skills'))}</legend>${SKILLS.map(id => `<label class="settings-option"><input type="checkbox" value="${id}" data-skill><span>${escapeHtml(t(`sheet.skill.${id.replace(/-(\w)/g, (_, c) => c.toUpperCase())}`))}</span></label>`).join('')}</fieldset>
            ${field('cr-cl-cast', t('customRules.class.casting'), `<select class="form-input" id="cr-cl-cast">${abilityOptions(true)}</select>`)}
            ${field('cr-cl-prof', t('customRules.class.proficiencies'), '<textarea class="form-input" id="cr-cl-prof" rows="2"></textarea>')}
            ${field('cr-cl-sub', t('customRules.class.subclasses'), '<textarea class="form-input" id="cr-cl-sub" rows="2"></textarea>')}
            ${field('cr-cl-description', t('customRules.description'), '<textarea class="form-input" id="cr-cl-description" rows="2"></textarea>')}`
    };
}

const SECTIONS = [['classes', 'customRules.classes'], ['species', 'customRules.species'], ['feats', 'customRules.feats']];

function render() {
    const custom = loadCustomRules();
    const forms = formHtml();
    $('custom-rules-body').innerHTML = SECTIONS.map(([kind, title]) => `
        <details class="custom-section" data-kind="${kind}">
            <summary><h3>${escapeHtml(t(title))} (${custom[kind].length})</h3></summary>
            ${listHtml(kind, custom[kind])}
            <div class="custom-form">${forms[kind]}<button type="button" class="btn-save" data-add="${kind}">${escapeHtml(t('customRules.add'))}</button></div>
        </details>`).join('');
}

const value = id => $(id).value;

function readForm(kind) {
    if (kind === 'feats') return { name: value('cr-feat-name'), category: value('cr-feat-category'), minimumLevel: value('cr-feat-level'), description: value('cr-feat-description') };
    if (kind === 'species') {
        return {
            name: value('cr-sp-name'), size: value('cr-sp-size'), speed: value('cr-sp-speed'), darkvision: value('cr-sp-dv'),
            abilityBonus: Object.fromEntries(ABILITIES.map(key => [key, value(`cr-sp-${key}`)])), languages: value('cr-sp-languages'), traits: value('cr-sp-traits')
        };
    }
    return {
        name: value('cr-cl-name'), hitDie: value('cr-cl-die'), savingThrows: [value('cr-cl-save1'), value('cr-cl-save2')],
        skillChoose: value('cr-cl-choose'), skillFrom: [...document.querySelectorAll('#custom-rules-body [data-skill]:checked')].map(box => box.value),
        spellcastingAbility: value('cr-cl-cast'), proficiencies: value('cr-cl-prof'), subclasses: value('cr-cl-sub'), description: value('cr-cl-description')
    };
}

function onClick(event) {
    const add = event.target.closest('[data-add]');
    const remove = event.target.closest('[data-remove]');
    if (!add && !remove) return;
    const open = [...document.querySelectorAll('#custom-rules-body details[open]')].map(d => d.dataset.kind);
    let custom = loadCustomRules();
    try {
        if (add) custom = addEntry(custom, add.dataset.add, readForm(add.dataset.add));
        else { const [kind, ...id] = remove.dataset.remove.split(':'); custom = removeEntry(custom, kind, id.join(':')); }
    } catch (error) { alert(t('customRules.needName')); return; }
    saveCustomRules(custom);
    refreshCustomRules();
    render();
    document.querySelectorAll('#custom-rules-body details').forEach(d => { d.open = open.includes(d.dataset.kind); });
}

function openCustomRulesDialog() {
    render();
    $('custom-rules-body').onclick = onClick;
    $('custom-rules-modal').classList.add('active');
}

const closeCustomRulesDialog = () => $('custom-rules-modal')?.classList.remove('active');

export { closeCustomRulesDialog, openCustomRulesDialog };
