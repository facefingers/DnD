// The dialog that resolves the choices a level-up owes (character.pendingChoices): subclass, ability score
// improvement or feat, epic boon and spells. The rules are in choices.js; the sheet passes in the data
// and applies the result, so this file needs nothing from the sheet.
//
// ctx = { character, edition, level, pending [{ type, level }], ruleSet, classFeatures, spellRules,
//         classSpells [{ index, name, level }], chosenSpells [{ name, level }], textLocale,
//         onApply(result) }
// result = { resolved: [index of pending], scores|null, feats [{ id, name }], subclass|null, spells [{ index|null, name, level }] }
import { ABILITIES, abilitiesWithRoom, applyAbilityImprovement, FEAT_SOURCES, eligibleFeats, featAbilityChoices, featProblem, fromSources, modifier, spellChoiceState, subclassOptions } from './choices.js';
import { escapeHtml, featCardHtml, featureCardHtml } from '../cards/cards.js';
import { getLocale, t } from '../i18n/i18n.js';

let ctx = null;

const $ = selector => document.querySelector(`#choices-modal ${selector}`);
const $$ = selector => [...document.querySelectorAll(`#choices-modal ${selector}`)];
const options = (items, selected) => items.map(([value, label]) => `<option value="${escapeHtml(value)}"${value === selected ? ' selected' : ''}>${escapeHtml(label)}</option>`).join('');
const abilityLabel = key => t(`creator.abilityName.${key}`);

// ---- sections ----

function asiSection(choice, index) {
    const { character, ruleSet } = ctx;
    const scores = Object.fromEntries(ABILITIES.map(key => [key, character[key]]));
    const feats = eligibleFeats(ruleSet, { category: 'general', level: choice.level, taken: character.feats || [] });
    const abilityOptions = (points, pick = 0) => {
        const items = abilitiesWithRoom(scores, points).map(key => [key, `${abilityLabel(key)} (${scores[key]})`]);
        return options(items, items[pick]?.[0]);
    };
    return `<section class="choice-section" data-index="${index}" data-type="asi">
        <h3>${escapeHtml(t('choices.asi.title', { level: choice.level }))}</h3>
        <p class="detail-card-note">${escapeHtml(t('choices.asi.parity'))}</p>
        <label class="radio-option"><input type="radio" name="asi-mode-${index}" value="two" checked><span>${escapeHtml(t('choices.asi.two'))}</span></label>
        <div class="choice-row" data-for="two"><select class="form-input" data-role="a">${abilityOptions(1)}</select><select class="form-input" data-role="b">${abilityOptions(1, 1)}</select><p class="detail-card-note" data-role="preview" aria-live="polite"></p></div>
        <label class="radio-option"><input type="radio" name="asi-mode-${index}" value="one"><span>${escapeHtml(t('choices.asi.one'))}</span></label>
        <div class="choice-row" data-for="one" hidden><select class="form-input" data-role="a">${abilityOptions(2)}</select><p class="detail-card-note" data-role="preview" aria-live="polite"></p></div>
        <label class="radio-option"><input type="radio" name="asi-mode-${index}" value="feat"><span>${escapeHtml(t('choices.asi.feat'))}</span></label>
        <div class="choice-row" data-for="feat" hidden>
            ${feats.length && (ctx.character.edition || '2014') === '2014' ? `<fieldset class="feat-sources"><legend>${escapeHtml(t('choices.asi.sources'))}</legend>${FEAT_SOURCES.map(source => `<label><input type="checkbox" data-role="feat-source" value="${source}"${chosenSources().includes(source) ? ' checked' : ''}> ${escapeHtml(t(`choices.asi.source.${source}`))}</label>`).join('')}<label class="feat-fit"><input type="checkbox" data-role="feat-fit"${fitOnly() ? ' checked' : ''}> ${escapeHtml(t('choices.asi.fitOnly'))}</label></fieldset>` : ''}
            ${feats.length ? `<select class="form-input" data-role="feat">${options(featOptions(offeredFeats(feats)))}</select><div class="choice-card" data-role="feat-card"></div>` : `<p class="detail-card-note">${escapeHtml(t('choices.asi.noFeats'))}</p>`}
            <input type="text" class="form-input" data-role="custom-feat" placeholder="${escapeHtml(t('choices.asi.customFeat'))}">
            <label class="choice-extra"><span>${escapeHtml(t('choices.asi.featAbility'))}</span><select class="form-input" data-role="feat-ability"><option value="">—</option>${abilityOptions(1)}</select></label>
            <label class="choice-extra"><span>${escapeHtml(t('choices.asi.featHp'))}</span><input type="number" class="form-input" data-role="feat-hp" min="0" max="10" step="1" value="0"></label>
        </div>
        <label class="radio-option"><input type="radio" name="asi-mode-${index}" value="later"><span>${escapeHtml(t('choices.later'))}</span></label>
    </section>`;
}

function subclassSection(choice, index) {
    const subclasses = subclassOptions(ctx.classFeatures);
    return `<section class="choice-section" data-index="${index}" data-type="subclass">
        <h3>${escapeHtml(t('choices.subclass.title', { level: choice.classLevel ?? choice.level }))}</h3>
        <select class="form-input" data-role="subclass"><option value="">${escapeHtml(t('choices.later'))}</option>${options(subclasses.map(sub => [sub.index, sub.name]))}</select>
        <div class="choice-card" data-role="subclass-card"></div>
        <input type="text" class="form-input" data-role="custom-subclass" placeholder="${escapeHtml(t('choices.subclass.custom'))}">
    </section>`;
}

function boonSection(choice, index) {
    const feats = eligibleFeats(ctx.ruleSet, { category: 'epic-boon', level: choice.level, taken: ctx.character.feats || [] });
    return `<section class="choice-section" data-index="${index}" data-type="epic-boon">
        <h3>${escapeHtml(t('choices.boon.title'))}</h3>
        <select class="form-input" data-role="boon"><option value="">${escapeHtml(t('choices.later'))}</option>${options(feats.map(feat => [feat.id, feat.name]))}</select>
        <div class="choice-card" data-role="boon-card"></div>
        <input type="text" class="form-input" data-role="custom-boon" placeholder="${escapeHtml(t('choices.boon.custom'))}">
    </section>`;
}

function spellsSection(choice, index) {
    return `<section class="choice-section" data-index="${index}" data-type="spells">
        <h3>${escapeHtml(t('choices.spells.title'))}</h3>
        <p class="choice-counter" data-role="counter" aria-live="polite"></p>
        <input type="search" class="form-input" data-role="search" placeholder="${escapeHtml(t('creator.s6.searchPlaceholder'))}">
        <div class="choice-spell-list" data-role="spell-list"></div>
        <textarea class="form-input" rows="2" data-role="custom-spells" placeholder="${escapeHtml(t('choices.spells.custom'))}"></textarea>
    </section>`;
}

const SECTION = { asi: asiSection, subclass: subclassSection, 'epic-boon': boonSection, spells: spellsSection };

// ---- spells list ----

function renderSpellList(section) {
    const { spellRules, classSpells, chosenSpells } = ctx;
    const picked = new Set($$(`[data-index="${section.dataset.index}"] .choice-spell:checked`).map(box => box.value));
    const queued = classSpells.filter(spell => picked.has(spell.index));
    const state = spellChoiceState({ rules: spellRules, classSpells, chosen: [...chosenSpells, ...queued] });
    const query = section.querySelector('[data-role="search"]').value.trim().toLocaleLowerCase();
    const counter = section.querySelector('[data-role="counter"]');
    if (!state) { counter.textContent = t('choices.spells.none'); return; }
    counter.textContent = [
        t('choices.spells.cantrips', state.cantrips),
        (state.kind === 'spellbook' ? t('choices.spells.spellbook', state.spells) : state.kind === 'known' ? t('choices.spells.known', state.spells) : t('choices.spells.prepared', state.spells)),
        t('choices.spells.maxLevel', { level: state.maxSpellLevel })
    ].join(' · ');
    const shown = [...queued, ...state.offered].filter(spell => spell.name.toLocaleLowerCase().includes(query)).sort((a, b) => a.level - b.level || a.name.localeCompare(b.name));
    section.querySelector('[data-role="spell-list"]').innerHTML = shown.map(spell => {
        const checked = picked.has(spell.index);
        return `<label class="choice-spell-row"><input type="checkbox" class="choice-spell" value="${escapeHtml(spell.index)}" data-level="${spell.level}"${checked ? ' checked' : ''}><span>${escapeHtml(spell.name)}</span><small>${spell.level === 0 ? escapeHtml(t('cards.spell.cantrip')) : spell.level}</small></label>`;
    }).join('') || `<p class="detail-card-note">${escapeHtml(t('creator.spells.notFound'))}</p>`;
}

// ---- cards under selects ----

// What the picked raise does to the modifier, which only moves on an even score.
const signed = value => value >= 0 ? `+${value}` : String(value);

function previewLine(ability, points) {
    const from = ctx.character[ability];
    const to = from + points;
    const before = modifier(from);
    const after = modifier(to);
    return t(after > before ? 'choices.asi.modUp' : 'choices.asi.modSame',
        { ability: abilityLabel(ability), from, to, before: signed(before), after: signed(after) });
}

function updateAsiPreview(section) {
    for (const [mode, points] of [['two', 1], ['one', 2]]) {
        const row = section.querySelector(`[data-for="${mode}"]`);
        const picked = [...row.querySelectorAll('select')].map(select => select.value).filter(Boolean);
        const lines = new Set(picked).size < picked.length ? [t('choices.asi.differ')] : picked.map(ability => previewLine(ability, points));
        row.querySelector('[data-role="preview"]').innerHTML = lines.map(escapeHtml).join('<br>');
    }
}

function updateCards(section) {
    const type = section.dataset.type;
    const locale = getLocale();
    if (type === 'asi') updateAsiPreview(section);
    if (type === 'subclass') {
        const sub = subclassOptions(ctx.classFeatures).find(entry => entry.index === section.querySelector('[data-role="subclass"]').value);
        section.querySelector('[data-role="subclass-card"]').innerHTML = sub ? featureCardHtml({ name: sub.name, description: sub.description }, { locale, textLocale: ctx.textLocale }) : '';
    } else if (type === 'epic-boon' || type === 'asi') {
        const select = section.querySelector(type === 'asi' ? '[data-role="feat"]' : '[data-role="boon"]');
        const card = section.querySelector(type === 'asi' ? '[data-role="feat-card"]' : '[data-role="boon-card"]');
        const feat = select && ctx.ruleSet.feats.find(entry => entry.id === select.value);
        const problem = feat && problemOf(feat);
        const warning = problem ? `<p class="feat-warning">${escapeHtml(t(`choices.asi.problem.${problem}`))}</p>` : '';
        if (card) card.innerHTML = feat ? warning + featCardHtml(feat, { locale }) : '';
        if (type === 'asi') updateFeatExtras(section, feat);
    }
}

// A listed feat fills its own bonuses: only the abilities it can raise are offered, and nothing is typed.
// A feat the player names keeps both fields.
function updateFeatExtras(section, feat) {
    const select = section.querySelector('[data-role="feat-ability"]');
    const custom = section.querySelector('[data-role="custom-feat"]').value.trim();
    const allowed = custom || !feat ? null : featAbilityChoices(ctx.character.edition || '2014', feat.id);
    const offered = ABILITIES.filter(key => !allowed || allowed.includes(key));
    const key = allowed ? offered.join() : 'any';
    if (select.dataset.offered !== key) {
        const previous = select.value;
        select.dataset.offered = key;
        const room = abilitiesWithRoom(ctx.character, 1).filter(ability => offered.includes(ability));
        select.innerHTML = (allowed ? '' : '<option value="">—</option>') + options(room.map(ability => [ability, `${abilityLabel(ability)} (${ctx.character[ability]})`]));
        if (offered.includes(previous)) select.value = previous;
    }
    select.closest('label').hidden = !!allowed && !offered.length;
    section.querySelector('[data-role="feat-hp"]').closest('label').hidden = !!allowed;
}

const problemOf = feat => (ctx.character.edition || '2014') === '2014' ? featProblem(feat.id, ctx.character, { castsSpells: ctx.castsSpells }) : null;
const fitOnly = () => ctx.character.featFitOnly !== false;
const offeredFeats = feats => fromSources(feats, chosenSources()).filter(feat => !fitOnly() || !problemOf(feat));
// With the filter off, the feats that do not suit the Character are marked.
const featOptions = feats => feats.map(feat => [feat.id, problemOf(feat) ? t('choices.asi.unfit', { name: feat.name }) : feat.name]);

const chosenSources = () => ctx.character.featSources || FEAT_SOURCES;

// The list follows the ticked books; the choice is remembered on the Character.
function filterFeats(section) {
    ctx.character.featSources = [...section.querySelectorAll('[data-role="feat-source"]:checked')].map(box => box.value);
    ctx.character.featFitOnly = section.querySelector('[data-role="feat-fit"]').checked;
    const select = section.querySelector('[data-role="feat"]');
    const previous = select.value;
    const level = ctx.pending[section.dataset.index].level;
    const feats = offeredFeats(eligibleFeats(ctx.ruleSet, { category: 'general', level, taken: ctx.character.feats || [] }));
    select.innerHTML = options(featOptions(feats));
    if (feats.some(feat => feat.id === previous)) select.value = previous;
}

function wire(section) {
    section.addEventListener('change', event => {
        if (event.target.matches('input[type="radio"]')) {
            section.querySelectorAll('[data-for]').forEach(row => { row.hidden = row.dataset.for !== event.target.value; });
        }
        if (event.target.matches('[data-role="feat-source"], [data-role="feat-fit"]')) filterFeats(section);
        if (section.dataset.type === 'spells') renderSpellList(section); else updateCards(section);
    });
    section.addEventListener('input', event => {
        if (event.target.matches('[data-role="search"]')) renderSpellList(section);
        if (event.target.matches('[data-role="custom-feat"]')) updateCards(section);
    });
    if (section.dataset.type === 'spells') renderSpellList(section); else updateCards(section);
}

// ---- reading the answers ----

function readAsi(section) {
    const mode = section.querySelector('input[type="radio"]:checked').value;
    const scores = Object.fromEntries(ABILITIES.map(key => [key, ctx.character[key]]));
    const row = name => section.querySelector(`[data-for="${name}"]`);
    if (mode === 'later') return null;
    if (mode === 'two') {
        const [a, b] = [...row('two').querySelectorAll('select')].map(select => select.value);
        if (a === b) throw new Error(t('choices.asi.differ'));
        return { scores: applyAbilityImprovement(scores, { [a]: 1, [b]: 1 }) };
    }
    if (mode === 'one') return { scores: applyAbilityImprovement(scores, { [row('one').querySelector('select').value]: 2 }) };
    const custom = row('feat').querySelector('[data-role="custom-feat"]').value.trim();
    const select = row('feat').querySelector('[data-role="feat"]');
    if (custom) {
        const ability = row('feat').querySelector('[data-role="feat-ability"]').value;
        const hpPerLevel = Math.max(0, Math.min(10, parseInt(row('feat').querySelector('[data-role="feat-hp"]').value, 10) || 0));
        return { feat: { id: null, name: custom, ...(ability ? { ability } : {}), ...(hpPerLevel ? { hpPerLevel } : {}) } };
    }
    const feat = select && ctx.ruleSet.feats.find(entry => entry.id === select.value);
    if (!feat) return null;
    const ability = featAbilityChoices(ctx.character.edition || '2014', feat.id).length
        ? row('feat').querySelector('[data-role="feat-ability"]').value : '';
    return { feat: { id: feat.id, name: feat.name, ...(ability ? { ability } : {}) } };
}

function readSection(section) {
    const type = section.dataset.type;
    const text = role => section.querySelector(`[data-role="${role}"]`).value.trim();
    if (type === 'asi') return readAsi(section);
    if (type === 'subclass') {
        const sub = subclassOptions(ctx.classFeatures).find(entry => entry.index === text('subclass'));
        if (text('custom-subclass')) return { subclass: { id: null, name: text('custom-subclass') } };
        return sub ? { subclass: { id: sub.index, name: sub.name } } : null;
    }
    if (type === 'epic-boon') {
        if (text('custom-boon')) return { feat: { id: null, name: text('custom-boon') } };
        const feat = ctx.ruleSet.feats.find(entry => entry.id === text('boon'));
        return feat ? { feat: { id: feat.id, name: feat.name } } : null;
    }
    const picked = new Set([...section.querySelectorAll('.choice-spell:checked')].map(box => box.value));
    const spells = ctx.classSpells.filter(spell => picked.has(spell.index)).map(spell => ({ index: spell.index, name: spell.name, level: spell.level }));
    for (const line of text('custom-spells').split(/\r?\n/).map(entry => entry.trim()).filter(Boolean)) {
        const match = line.match(/^(\d)\s*[:—-]\s*(.+)$/);
        spells.push({ index: null, name: match ? match[2].trim() : line, level: match ? Number(match[1]) : 1 });
    }
    return spells.length ? { spells } : null;
}

// ---- open / close / apply ----

function openChoicesDialog(context) {
    ctx = context;
    $('.modal-body').innerHTML = ctx.pending.map((choice, index) => (SECTION[choice.type] || (() => ''))(choice, index)).join('');
    $$('.choice-section').forEach(wire);
    document.getElementById('choices-modal').classList.add('active');
}

function closeChoicesDialog() {
    document.getElementById('choices-modal')?.classList.remove('active');
    ctx = null;
}

function applyChoices() {
    if (!ctx) return;
    const result = { resolved: [], scores: null, feats: [], subclass: null, spells: [] };
    try {
        // Several improvements add up: each one starts from the scores the one before left.
        ctx = { ...ctx, character: { ...ctx.character } };
        for (const section of $$('.choice-section')) {
            const answer = readSection(section);
            if (!answer) continue;
            result.resolved.push(Number(section.dataset.index));
            if (answer.scores) { result.scores = answer.scores; Object.assign(ctx.character, answer.scores); }
            if (answer.feat) result.feats.push(answer.feat);
            if (answer.subclass) result.subclass = answer.subclass;
            if (answer.spells) result.spells.push(...answer.spells);
        }
    } catch (error) { alert(error.message); return; }
    const { onApply } = ctx;
    closeChoicesDialog();
    onApply(result);
}

export { applyChoices, closeChoicesDialog, openChoicesDialog };
