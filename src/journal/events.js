import { moveToTrash, registerRestore } from '../trash/trash.js';
import { showRollResult } from '../rolls/rolls.js';
import { activeCharacterId } from '../characters/characters.js';
import { escHtml } from '../spells/custom-content.js';
import { storage } from '../storage/storage.js';
import { onLocaleChange, t } from '../i18n/i18n.js';

// === ТРЕКЕР СОБЫТИЙ ===
function toggleEventForm() {
    document.getElementById('event-modal').classList.toggle('active');
}


function addEvent() {
    const name = document.getElementById('event-name').value.trim();
    const location = document.getElementById('event-location').value.trim();
    const days = parseInt(document.getElementById('event-days').value);

    if (!name || isNaN(days) || days < 0) {
        showRollResult(t('journal.events.errorTitle'), t('journal.events.errorFill'), '');
        return;
    }

    const events = getEvents();
    const newEvent = {
        id: Date.now(),
        name: name,
        location: location,
        daysLeft: days,
        createdAt: new Date().toISOString()
    };

    events.push(newEvent);
    storage.setItem(`${activeCharacterId}-events`, JSON.stringify(events));

    // Очищаем форму
    document.getElementById('event-name').value = '';
    document.getElementById('event-location').value = '';
    document.getElementById('event-days').value = '';
    toggleEventForm();

    renderEvents();
    if (days === 0) askWhetherHappened(newEvent);
    else showRollResult(t('journal.events.added'), name, location || t('journal.events.inDays', { days }));
}


function getEvents() {
    const saved = storage.getItem(`${activeCharacterId}-events`);
    return saved ? JSON.parse(saved) : [];
}


function renderEvents() {
    const container = document.getElementById('events-container');
    if (!container) return;
    const events = getEvents();

    if (events.length === 0) {
        container.innerHTML = `<div class="empty-state">
            <p>${t('journal.events.empty')}</p>
        </div>`;
        return;
    }

    // Сортируем по количеству дней
    events.sort((a, b) => a.daysLeft - b.daysLeft);

    container.innerHTML = events.map(event => {
        let statusClass = '';
        let statusText = '';

        if (event.daysLeft === 0) {
            statusClass = 'event-today';
            statusText = t('journal.events.today');
        } else if (event.daysLeft <= 3) {
            statusClass = 'event-soon';
            statusText = t('journal.events.inDaysShort', { days: event.daysLeft });
        } else {
            statusClass = 'event-future';
            statusText = t('journal.events.inDaysShort', { days: event.daysLeft });
        }

        return `
            <div class="event-card ${statusClass}">
                <div class="event-header">
                    <div class="event-info">
                        <h4 class="event-name">${typeof escHtml === 'function' ? escHtml(event.name) : event.name}</h4>
                        ${event.location ? `<span class="event-location">${typeof escHtml === 'function' ? escHtml(event.location) : event.location}</span>` : ''}
                    </div>
                    <div class="event-controls">
                        <span class="event-countdown">${statusText}</span>
                        <button class="event-btn" onclick="advanceEventDay(${event.id}, -1)" title="${t('journal.events.subtractDay')}">−</button>
                        <button class="event-btn" onclick="advanceEventDay(${event.id}, 1)" title="${t('journal.events.addDay')}">+</button>
                        <button class="event-btn delete" onclick="deleteEvent(${event.id})" title="${t('journal.events.delete')}">×</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}


function advanceEventDay(eventId, delta) {
    const events = getEvents();
    const event = events.find(e => e.id === eventId);

    if (event) {
        event.daysLeft = Math.max(0, event.daysLeft + delta);
        storage.setItem(`${activeCharacterId}-events`, JSON.stringify(events));
        renderEvents();
        // Counting down at zero asks again, so a "not yet" can be answered later.
        if (delta < 0 && event.daysLeft === 0) askWhetherHappened(event);
    }
}


// The days ran out: the player says whether it happened, and a happened event leaves the tracker.
let askedAbout = null;

function askWhetherHappened(event) {
    const dialog = document.getElementById('event-happened-modal');
    if (!dialog) return;
    askedAbout = { characterId: activeCharacterId, id: event.id };
    document.getElementById('event-happened-name').textContent = event.name;
    dialog.classList.add('active');
}

function closeHappenedDialog() {
    askedAbout = null;
    document.getElementById('event-happened-modal')?.classList.remove('active');
}

function archiveHappenedEvent() {
    const asked = askedAbout;
    closeHappenedDialog();
    if (!asked || asked.characterId !== activeCharacterId) return;
    const events = getEvents();
    const event = events.find(e => e.id === asked.id);
    if (!event) return;
    storage.setItem(`${activeCharacterId}-events`, JSON.stringify(events.filter(e => e !== event)));
    renderEvents();
    moveToTrash(activeCharacterId, 'happened', event.name || '…', { event });
}


function deleteEvent(eventId) {
    if (!confirm(t('journal.events.confirmDelete'))) return;

    const events = getEvents();
    const filtered = events.filter(e => e.id !== eventId);
    storage.setItem(`${activeCharacterId}-events`, JSON.stringify(filtered));
    renderEvents();
    const event = events.find(e => e.id === eventId);
    if (event) moveToTrash(activeCharacterId, 'event', event.title || event.name || '…', { event });
}

const putEventBack = ({ event }) => {
    storage.setItem(`${activeCharacterId}-events`, JSON.stringify([...getEvents(), event]));
    renderEvents();
};
registerRestore('event', putEventBack);
registerRestore('happened', putEventBack);

const onClick = (id, handler) => globalThis.document?.getElementById(id)?.addEventListener('click', handler);
onClick('event-happened-yes', archiveHappenedEvent);
onClick('event-happened-no', closeHappenedDialog);
onClick('event-happened-close', closeHappenedDialog);
globalThis.document?.getElementById('event-happened-modal')?.addEventListener('click', event => {
    if (event.target === event.currentTarget) closeHappenedDialog();
});


export { addEvent, advanceEventDay, deleteEvent, getEvents, renderEvents, toggleEventForm };

onLocaleChange(() => { if (activeCharacterId) renderEvents(); });
