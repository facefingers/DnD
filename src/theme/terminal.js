// Terminal theme behaviour: number keys 1-7 switch tabs, R rolls a d20, A / D toggle advantage / disadvantage.
// Only loaded in the terminal build (see main.js).
import { rollPlainD20, toggleD20Mode } from '../rolls/rolls.js';

const TYPING = /^(INPUT|TEXTAREA|SELECT)$/;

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
    }
});

// Keyboard hint under the header, translated with the page language.
function addHint() {
    if (document.getElementById('terminal-hint')) return;
    const header = document.querySelector('.app > .header');
    if (!header) return;
    const hint = document.createElement('p');
    hint.id = 'terminal-hint';
    const en = document.documentElement.lang === 'en';
    hint.innerHTML = en
        ? '<kbd>1</kbd>-<kbd>7</kbd> tabs, <kbd>R</kbd> roll d20, <kbd>A</kbd> adv, <kbd>D</kbd> dis'
        : '<kbd>1</kbd> до <kbd>7</kbd> вкладки, <kbd>R</kbd> бросок к20, <kbd>A</kbd> преимущество, <kbd>D</kbd> помеха';
    header.after(hint);
}
addHint();
new MutationObserver(addHint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

// Amber on black only: keep the base app's dark class on, even if the saved setting is light.
function forceDark() {
    if (!document.body.classList.contains('dark-theme')) document.body.classList.add('dark-theme');
}
forceDark();
new MutationObserver(forceDark).observe(document.body, { attributes: true, attributeFilter: ['class'] });
