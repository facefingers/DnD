// The description behind a spell's ⓘ in the creator: a window over the wizard.
// With a finger it is a peek: it stays up only while the finger is held down.
import { t } from '../i18n/i18n.js';

let dialog = null;

function close() {
    dialog?.remove();
    dialog = null;
}

async function open(name, load, peek) {
    close();
    const window_ = document.createElement('dialog');
    window_.className = 'spell-info-dialog';
    window_.setAttribute('aria-label', name);
    const x = document.createElement('button');
    x.type = 'button';
    x.className = 'spell-info-close';
    x.textContent = '×';
    x.setAttribute('aria-label', t('cards.close'));
    x.addEventListener('click', close);
    const body = document.createElement('div');
    window_.append(x, body);
    window_.classList.toggle('peek', peek);
    // A click that lands on the dialog itself is a click on the dimmed page around it.
    window_.addEventListener('click', event => { if (event.target === window_) close(); });
    window_.addEventListener('cancel', event => { event.preventDefault(); close(); });
    document.body.append(window_);
    window_.showModal();
    dialog = window_;
    body.innerHTML = await load();
}

export function bindSpellInfo(button, name, load) {
    let finger = false;
    button.addEventListener('pointerdown', event => {
        finger = event.pointerType === 'touch';
        if (!finger) return;
        let y = event.clientY;
        // A long description is read by sliding the finger that holds it open.
        const slide = move => {
            if (move.pointerId !== event.pointerId) return;
            if (dialog) dialog.scrollTop -= move.clientY - y;
            y = move.clientY;
        };
        const release = up => {
            if (up.pointerId !== event.pointerId) return;
            window.removeEventListener('pointermove', slide, true);
            window.removeEventListener('pointerup', release, true);
            window.removeEventListener('pointercancel', release, true);
            close();
        };
        window.addEventListener('pointermove', slide, true);
        window.addEventListener('pointerup', release, true);
        window.addEventListener('pointercancel', release, true);
        open(name, load, true);
    });
    // Holding a finger must not call up the browser's own menu.
    button.addEventListener('contextmenu', event => { if (finger) event.preventDefault(); });
    // Mouse and keyboard: the window stays until closed. A finger has had its peek already.
    button.addEventListener('click', event => {
        if (finger && event.detail !== 0) return;
        open(name, load, false);
    });
}
