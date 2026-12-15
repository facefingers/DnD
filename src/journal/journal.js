import { activeCharacterId } from '../characters/characters.js';
import { storage } from '../storage/storage.js';

// === ДНЕВНИК ПРИКЛЮЧЕНИЙ ===
// Подключать ПОСЛЕ script.js
(function () {
    let editingJournalId = null;
    let recognition = null;
    let isListening = false;

    const $ = id => document.getElementById(id);
    const storageKey = () => `${activeCharacterId}-journal`;

    function getJournal() {
        try { return JSON.parse(storage.getItem(storageKey())) || []; }
        catch (e) { return []; }
    }

    function saveJournal(list) {
        storage.setItem(storageKey(), JSON.stringify(list));
    }

    function esc(s) {
        return String(s).replace(/[&<>"']/g, c => (
            { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
        ));
    }

    function todayISO() {
        const d = new Date();
        d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
        return d.toISOString().slice(0, 10);
    }

    function formatDate(iso) {
        if (!iso) return '';
        const [y, m, d] = iso.split('-');
        return `${d}.${m}.${y}`;
    }

    // --- Отрисовка ---
    function renderJournal() {
        const container = $('journal-container');
        if (!container) return;

        const list = getJournal().sort((a, b) =>
            (b.date || '').localeCompare(a.date || '') || b.createdAt - a.createdAt);

        if (list.length === 0) {
            container.innerHTML = `<div class="empty-state"><p>Пока пусто. Нажмите "+ Запись", чтобы записать, что случилось на сессии.</p></div>`;
            return;
        }

        container.innerHTML = list.map(e => {
            const preview = e.text.length > 120 ? e.text.slice(0, 120) + '…' : e.text;
            return `
            <div class="action-card journal-entry expandable">
                <div class="action-header" onclick="this.parentElement.classList.toggle('expanded')">
                    <h4>📖 ${esc(e.title)}</h4>
                    <span class="spell-level-badge badge-cantrip">${formatDate(e.date)}</span>
                </div>
                <p class="action-desc journal-preview">${esc(preview)}</p>
                <div class="action-details">
                    <p class="journal-text">${esc(e.text)}</p>
                    <div class="journal-actions">
                        <button class="btn-cancel" onclick="openJournalForm(${e.id})">✎ Изменить</button>
                        <button class="btn-cancel journal-delete" onclick="deleteJournalEntry(${e.id})">× Удалить</button>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    // --- Форма ---
    function openJournalForm(id) {
        stopVoice();
        editingJournalId = id || null;
        const entry = id ? getJournal().find(e => e.id === id) : null;

        $('journal-title-input').value = entry ? entry.title : '';
        $('journal-date-input').value = entry ? entry.date : todayISO();
        $('journal-text-input').value = entry ? entry.text : '';
        $('journal-form').style.display = 'block';
        $('journal-text-input').focus();
        $('journal-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function closeJournalForm() {
        stopVoice();
        editingJournalId = null;
        $('journal-form').style.display = 'none';
    }

    function toggleJournalForm() {
        if ($('journal-form').style.display === 'none') openJournalForm();
        else closeJournalForm();
    }

    function saveJournalEntry() {
        stopVoice();
        const text = $('journal-text-input').value.trim();
        const date = $('journal-date-input').value || todayISO();
        const title = $('journal-title-input').value.trim() || `Сессия от ${formatDate(date)}`;

        if (!text) {
            alert('Напишите или надиктуйте текст записи');
            return;
        }

        const list = getJournal();
        if (editingJournalId) {
            const entry = list.find(e => e.id === editingJournalId);
            if (entry) Object.assign(entry, { title, date, text });
        } else {
            list.push({ id: Date.now(), title, date, text, createdAt: Date.now() });
        }

        saveJournal(list);
        closeJournalForm();
        renderJournal();
    }

    function deleteJournalEntry(id) {
        if (!confirm('Удалить запись?')) return;
        saveJournal(getJournal().filter(e => e.id !== id));
        renderJournal();
    }

    // --- Голосовой ввод ---
    function setVoiceUI(listening, hint) {
        const btn = $('journal-voice-btn');
        if (btn) {
            btn.classList.toggle('listening', listening);
            btn.textContent = listening ? '⏹ Остановить' : '🎤 Надиктовать';
        }
        const h = $('journal-voice-hint');
        if (h) h.textContent = hint || '';
    }

    function toggleVoice() {
        if (isListening) { stopVoice(); return; }

        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
            alert('Ваш браузер не поддерживает голосовой ввод. Откройте страницу в Chrome/Edge/Safari или используйте значок микрофона на клавиатуре телефона.');
            return;
        }

        const ta = $('journal-text-input');
        recognition = new SR();
        recognition.lang = 'ru-RU';
        recognition.continuous = true;
        recognition.interimResults = true;

        recognition.onresult = e => {
            let interim = '';
            for (let i = e.resultIndex; i < e.results.length; i++) {
                const r = e.results[i];
                if (r.isFinal) {
                    const t = r[0].transcript.trim();
                    if (t) ta.value += (ta.value && !/\s$/.test(ta.value) ? ' ' : '') + t;
                } else {
                    interim += r[0].transcript;
                }
            }
            setVoiceUI(true, interim ? '… ' + interim : '🎤 Слушаю…');
        };

        recognition.onerror = e => {
            if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
                alert('Нет доступа к микрофону. Разрешите его в настройках браузера.');
                stopVoice();
            }
        };

        // Браузер сам останавливает распознавание после паузы — перезапускаем
        recognition.onend = () => {
            if (isListening) {
                try { recognition.start(); } catch (err) { stopVoice(); }
            }
        };

        try {
            recognition.start();
            isListening = true;
            setVoiceUI(true, '🎤 Слушаю…');
        } catch (err) {
            stopVoice();
        }
    }

    function stopVoice() {
        isListening = false;
        if (recognition) {
            try { recognition.stop(); } catch (e) {}
            recognition = null;
        }
        setVoiceUI(false, '');
    }

    // --- Смена персонажа: перерисовать дневник ---
    const originalSwitch = window.switchCharacter;
    if (typeof originalSwitch === 'function') {
        window.switchCharacter = function (charId) {
            originalSwitch(charId);
            closeJournalForm();
            renderJournal();
        };
    }

    document.addEventListener('DOMContentLoaded', renderJournal);

    Object.assign(window, {
        renderJournal, openJournalForm, closeJournalForm, toggleJournalForm,
        saveJournalEntry, deleteJournalEntry, toggleVoice
    });
})();
