// Terminal theme behaviour: number keys 1-7 switch tabs, R rolls a d20, A / D toggle advantage / disadvantage,
// and while roll buttons are on S opens the stat picker.
// Only loaded in the terminal build (see main.js).
import { rollPlainD20, toggleD20Mode } from '../rolls/rolls.js';
import { onLocaleChange, t } from '../i18n/i18n.js';
import { openStatPicker } from './stat-picker.js';
import './bios.js';

const TYPING = /^(INPUT|TEXTAREA|SELECT)$/;
const rollsOn = () => document.body.classList.contains('online-mode');

document.addEventListener('keydown', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
    const target = event.target;
    if (TYPING.test(target.tagName) || target.isContentEditable) return;
    if (document.querySelector('.modal.active, .modal.show, dialog[open]')) return;

    if (/^[1-7]$/.test(event.key)) {
        const tabs = [...document.querySelectorAll('.tabs .tab')].filter(tab => !tab.hidden);
        const tab = tabs[Number(event.key) - 1];
        if (tab) { tab.click(); event.preventDefault(); }
    } else if (event.key === 'r' || event.key === 'R' || event.key === 'к' || event.key === 'К') {
        rollPlainD20();
        event.preventDefault();
    } else if (event.key === 'a' || event.key === 'A' || event.key === 'ф' || event.key === 'Ф') {
        toggleD20Mode('adv');
        event.preventDefault();
    } else if (event.key === 'd' || event.key === 'D' || event.key === 'в' || event.key === 'В') {
        toggleD20Mode('dis');
        event.preventDefault();
    } else if (['s', 'S', 'ы', 'Ы'].includes(event.key) && rollsOn()) {
        openStatPicker();
        event.preventDefault();
    }
});

// Keyboard hint under the header, translated with the page language. The picker is listed only while it works.
const hintHtml = () => t('terminal.hint') + (rollsOn() ? `, ${t('terminal.hint.pick')}` : '');
function redrawHint() {
    const hint = document.getElementById('terminal-hint');
    if (hint && hint.innerHTML !== hintHtml()) hint.innerHTML = hintHtml();
}
function addHint() {
    if (document.getElementById('terminal-hint')) return;
    const header = document.querySelector('.app > .header');
    if (!header) return;
    const hint = document.createElement('p');
    hint.id = 'terminal-hint';
    hint.innerHTML = hintHtml();
    header.after(hint);
}
addHint();
new MutationObserver(addHint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

// The hint is built once, so redraw it when the Locale changes.
onLocaleChange(redrawHint);
new MutationObserver(redrawHint).observe(document.body, { attributes: true, attributeFilter: ['class'] });
