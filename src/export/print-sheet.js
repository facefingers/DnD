// The printable Character sheet: a standalone A4 page built from a plain model, so that it
// looks the same whichever look the app is in. Black on white with a red accent.

const escape = value => String(value ?? '').replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
const signed = value => `${value >= 0 ? '+' : '−'}${Math.abs(value)}`;
// Proficiency: none, proficient, expert.
const mark = level => `<i class="mark${level > 1 ? ' expert' : level ? ' on' : ''}"></i>`;

const CSS = `
@page { size: A4; margin: 12mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font: 9.5pt/1.35 "Golos Text", "Segoe UI", system-ui, sans-serif; color: #121311; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
h1, h2, .num { font-family: Oswald, "Arial Narrow", "Segoe UI", sans-serif; font-weight: 500; }
header { border-bottom: 2.5pt solid #121311; padding-bottom: 6pt; }
h1 { font-size: 26pt; line-height: 1.1; text-transform: uppercase; }
header p { color: #50534c; }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(58pt, 1fr)); gap: 4pt; margin: 8pt 0; }
.stats div { border: 1pt solid #121311; padding: 3pt 2pt 4pt; text-align: center; }
.stats .num { display: block; font-size: 17pt; line-height: 1.15; }
.stats small, .ability small { font-size: 7pt; text-transform: uppercase; letter-spacing: .04em; color: #50534c; }
.page { display: grid; grid-template-columns: 58mm 1fr; gap: 6mm; align-items: start; }
.ability { border: 1pt solid #121311; margin-bottom: 5pt; break-inside: avoid; }
.ability-head { display: flex; align-items: baseline; gap: 5pt; padding: 2pt 5pt; border-bottom: 1pt solid #121311; }
.ability-head strong { flex: 1; font-size: 8.5pt; text-transform: uppercase; letter-spacing: .04em; }
.ability-head .num { font-size: 16pt; }
.line { display: flex; align-items: center; gap: 4pt; padding: 1pt 5pt; }
.line span { flex: 1; }
.line + .line { border-top: .5pt dotted #b9bab4; }
.mark { display: inline-block; width: 6pt; height: 6pt; border: .8pt solid #121311; flex: none; }
.mark.on { border-color: #ad2b14; background: #ad2b14; }
.mark.expert { border: 1.2pt solid #ad2b14; background: #ad2b14; box-shadow: inset 0 0 0 .8pt #fff; width: 7pt; height: 7pt; }
h2 { font-size: 12pt; text-transform: uppercase; letter-spacing: .03em; border-bottom: 1.5pt solid #121311; margin: 10pt 0 4pt; break-after: avoid; }
main section:first-child h2 { margin-top: 0; }
table { width: 100%; border-collapse: collapse; }
td { padding: 2.5pt 4pt; border-bottom: .5pt solid #b9bab4; vertical-align: top; }
td:first-child { padding-left: 0; }
td.num { font-size: 12pt; white-space: nowrap; }
.entry { margin-bottom: 5pt; break-inside: avoid; }
.entry h3 { font-size: 9.5pt; }
.slots { display: flex; flex-wrap: wrap; gap: 4pt 14pt; margin-bottom: 4pt; }
.slots i { display: inline-block; width: 9pt; height: 9pt; border: 1pt solid #121311; margin-left: 3pt; vertical-align: -1pt; }
.slots i.used { background: #121311; }
ul { padding-left: 12pt; }
.guide { break-before: page; }
.columns { columns: 2; column-gap: 14pt; }
.columns .entry { break-inside: auto; }
`;

const section = (title, body) => (body ? `<section><h2>${escape(title)}</h2>${body}</section>` : '');
const entries = list => list.map(entry => `<div class="entry">${entry.title ? `<h3>${escape(entry.title)}</h3>` : ''}${entry.lines.map(line => `<p>${escape(line)}</p>`).join('')}</div>`).join('');
const items = list => (list.length ? `<ul>${list.map(item => `<li>${escape(item)}</li>`).join('')}</ul>` : '');

function abilityBox(ability, labels) {
    return `<div class="ability">
<div class="ability-head"><strong>${escape(ability.name)}</strong><small>${escape(ability.score)}</small><span class="num">${signed(ability.mod)}</span></div>
<div class="line">${mark(ability.saveProficient ? 1 : 0)}<span><small>${escape(labels.save)}</small></span><b>${signed(ability.save)}</b></div>
${ability.skills.map(skill => `<div class="line">${mark(skill.level)}<span>${escape(skill.name)}</span><b>${signed(skill.bonus)}</b></div>`).join('')}
</div>`;
}

function buildPrintSheet(model) {
    const { labels } = model;
    const attacks = model.attacks.length
        ? `<table>${model.attacks.map(attack => `<tr><td>${mark(attack.proficient ? 1 : 0)} ${escape(attack.name)}</td><td class="num">${signed(attack.hit)}</td><td>${escape(attack.damage)}</td></tr>`).join('')}</table>`
        : '';
    const slots = model.slots.length
        ? `<div class="slots">${model.slots.map(slot => `<span>${escape(slot.label)}${Array.from({ length: slot.total }, (_, i) => `<i${i < slot.used ? ' class="used"' : ''}></i>`).join('')}</span>`).join('')}</div>`
        : '';
    const stats = model.spellStats.map(line => `<p><b>${escape(line)}</b></p>`).join('');
    const spells = stats + slots + entries(model.spells);
    return `<!doctype html>
<html lang="${escape(model.lang)}"><head><meta charset="utf-8"><title>${escape(model.name)}</title>${model.fontLinks || ''}<style>${CSS}</style></head>
<body>
<header><h1>${escape(model.name)}</h1><p>${model.subtitle.filter(Boolean).map(escape).join(' · ')}</p></header>
<div class="stats">${model.stats.map(stat => `<div><span class="num">${escape(stat.value)}</span><small>${escape(stat.label)}</small></div>`).join('')}</div>
<div class="page">
<aside>${model.abilities.map(ability => abilityBox(ability, labels)).join('')}</aside>
<main>
${section(labels.attacks, attacks)}
${section(labels.actions, entries(model.actions))}
${section(labels.features, entries(model.features))}
${section(labels.spells, spells)}
${section(labels.proficiencies, entries(model.proficiencies))}
${section(labels.equipment, items(model.equipment) + (model.money ? `<p><b>${escape(model.money)}</b></p>` : ''))}
${section(labels.personality, entries(model.personality))}
${section(labels.notes, items(model.notes))}
${section(labels.journal, entries(model.journal))}
</main>
</div>
${model.guide.length ? `<div class="guide">${section(labels.guide, `<div class="columns">${entries(model.guide)}</div>`)}</div>` : ''}
</body></html>`;
}

export { buildPrintSheet };
