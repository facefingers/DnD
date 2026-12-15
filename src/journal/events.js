import { showRollResult } from '../rolls/rolls.js';
import { activeCharacterId } from '../characters/characters.js';
import { escHtml } from '../spells/custom-content.js';
import { storage } from '../storage/storage.js';

// === ТРЕКЕР СОБЫТИЙ ===
function toggleEventForm() {
    const form = document.getElementById('event-form');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
}


function addEvent() {
    const name = document.getElementById('event-name').value.trim();
    const location = document.getElementById('event-location').value.trim();
    const days = parseInt(document.getElementById('event-days').value);

    if (!name || isNaN(days) || days < 0) {
        showRollResult('Ошибка', 'Заполните название и количество дней', '');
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
    showRollResult('Событие добавлено', name, location || `Через ${days} дней`);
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
            <p>Нет событий. Нажмите "+ Событие" чтобы добавить.</p>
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
            statusText = 'Сегодня!';
        } else if (event.daysLeft <= 3) {
            statusClass = 'event-soon';
            statusText = `Через ${event.daysLeft} дн.`;
        } else {
            statusClass = 'event-future';
            statusText = `Через ${event.daysLeft} дн.`;
        }

        return `
            <div class="event-card ${statusClass}">
                <div class="event-header">
                    <div class="event-info">
                        <h4 class="event-name">${typeof escHtml === 'function' ? escHtml(event.name) : event.name}</h4>
                        ${event.location ? `<span class="event-location">📍 ${typeof escHtml === 'function' ? escHtml(event.location) : event.location}</span>` : ''}
                    </div>
                    <div class="event-controls">
                        <span class="event-countdown">${statusText}</span>
                        <button class="event-btn" onclick="advanceEventDay(${event.id}, -1)" title="Вычесть день">−</button>
                        <button class="event-btn" onclick="advanceEventDay(${event.id}, 1)" title="Добавить день">+</button>
                        <button class="event-btn delete" onclick="deleteEvent(${event.id})" title="Удалить">×</button>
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
    }
}


function deleteEvent(eventId) {
    if (!confirm('Удалить это событие?')) return;

    const events = getEvents();
    const filtered = events.filter(e => e.id !== eventId);
    storage.setItem(`${activeCharacterId}-events`, JSON.stringify(filtered));
    renderEvents();
}


// Разовое восстановление событий и дневника из старых ключей, если после миграции их дописывала старая версия.
function recoverLegacyJournal() {
    const report = storage.recoverFromLegacy(['events', 'journal']);
    const added = report.reduce((sum, r) => sum + (r.added || 0), 0);
    const corrupt = report.filter(r => r.skipped).length;
    alert(`Восстановлено записей: ${added}.` + (corrupt ? ` Повреждённых значений пропущено: ${corrupt}.` : ''));
    if (added) location.reload();
}

export { addEvent, advanceEventDay, deleteEvent, getEvents, renderEvents, toggleEventForm, recoverLegacyJournal };
