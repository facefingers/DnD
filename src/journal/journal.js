import { moveToTrash, registerRestore } from '../trash/trash.js';
import { activeCharacterId } from '../characters/characters.js';
import { storage } from '../storage/storage.js';
import { onLocaleChange, t } from '../i18n/i18n.js';

// === ДНЕВНИК ПРИКЛЮЧЕНИЙ ===
// Подключать ПОСЛЕ script.js
(function () {
    let editingJournalId = null;
    let recognition = null;
    let isListening = false;
    // The button in the section's heading shows only the starred entries.
    let onlyMain = false;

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

        const all = getJournal().sort((a, b) =>
            (b.date || '').localeCompare(a.date || '') || b.createdAt - a.createdAt);
        const list = onlyMain ? all.filter(e => e.main) : all;
        $('journal-main-filter')?.setAttribute('aria-pressed', String(onlyMain));

        if (list.length === 0) {
            container.innerHTML = `<div class="empty-state"><p>${t(all.length ? 'journal.mainEmpty' : 'journal.empty')}</p></div>`;
            return;
        }

        container.innerHTML = list.map(e => {
            const preview = e.text.length > 120 ? e.text.slice(0, 120) + '…' : e.text;
            return `
            <div class="action-card journal-entry expandable">
                <div class="action-header" onclick="this.parentElement.classList.toggle('expanded')">
                    <h4>${esc(e.title)}</h4>
                    <span class="spell-level-badge badge-cantrip">${formatDate(e.date)}</span>
                    <button type="button" class="journal-star" aria-pressed="${Boolean(e.main)}" title="${t('journal.star')}" aria-label="${t('journal.star')}" onclick="event.stopPropagation(); toggleJournalMain(${e.id})">${e.main ? '★' : '☆'}</button>
                </div>
                <p class="action-desc journal-preview">${esc(preview)}</p>
                <div class="action-details">
                    <p class="journal-text">${esc(e.text)}</p>
                    <div class="journal-actions">
                        <button class="btn-cancel" onclick="openJournalForm(${e.id})">${t('journal.edit')}</button>
                        <button class="btn-cancel journal-delete" onclick="deleteJournalEntry(${e.id})">${t('journal.delete')}</button>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    function toggleJournalMain(id) {
        const list = getJournal();
        const entry = list.find(e => e.id === id);
        if (!entry) return;
        entry.main = !entry.main;
        saveJournal(list);
        renderJournal();
    }

    function toggleJournalMainFilter() {
        onlyMain = !onlyMain;
        renderJournal();
    }

    // --- Форма ---
    function openJournalForm(id) {
        stopVoice();
        editingJournalId = id || null;
        const entry = id ? getJournal().find(e => e.id === id) : null;

        $('journal-title-input').value = entry ? entry.title : '';
        $('journal-date-input').value = entry ? entry.date : todayISO();
        $('journal-text-input').value = entry ? entry.text : '';
        $('journal-modal').classList.add('active');
        $('journal-text-input').focus();
    }

    function closeJournalForm() {
        stopVoice();
        editingJournalId = null;
        $('journal-modal').classList.remove('active');
    }

    function toggleJournalForm() {
        if (!$('journal-modal').classList.contains('active')) openJournalForm();
        else closeJournalForm();
    }

    function saveJournalEntry() {
        stopVoice();
        const text = $('journal-text-input').value.trim();
        const date = $('journal-date-input').value || todayISO();
        const title = $('journal-title-input').value.trim() || t('journal.defaultTitle', { date: formatDate(date) });

        if (!text) {
            alert(t('journal.textRequired'));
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
        if (!confirm(t('journal.confirmDelete'))) return;
        const entry = getJournal().find(e => e.id === id);
        saveJournal(getJournal().filter(e => e.id !== id));
        renderJournal();
        if (entry) moveToTrash(activeCharacterId, 'journal', entry.title || entry.date || '…', { entry });
    }

    registerRestore('journal', ({ entry }) => {
        saveJournal([...getJournal(), entry]);
        renderJournal();
    });

    // --- Голосовой ввод ---
    function setVoiceUI(listening, hint) {
        const btn = $('journal-voice-btn');
        if (btn) {
            btn.classList.toggle('listening', listening);
            btn.textContent = listening ? t('journal.voice.stop') : t('journal.voice.start');
        }
        const h = $('journal-voice-hint');
        if (h) h.textContent = hint || '';
    }

    function toggleVoice() {
        if (isListening) { stopVoice(); return; }

        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
            alert(t('journal.voice.unsupported'));
            return;
        }

        const ta = $('journal-text-input');
        recognition = new SR();
        recognition.lang = t('journal.voice.lang');
        recognition.continuous = true;
        recognition.interimResults = true;

        recognition.onresult = e => {
            let interim = '';
            for (let i = e.resultIndex; i < e.results.length; i++) {
                const r = e.results[i];
                if (r.isFinal) {
                    const text = r[0].transcript.trim();
                    if (text) ta.value += (ta.value && !/\s$/.test(ta.value) ? ' ' : '') + text;
                } else {
                    interim += r[0].transcript;
                }
            }
            setVoiceUI(true, interim ? '… ' + interim : t('journal.voice.listening'));
        };

        recognition.onerror = e => {
            if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
                alert(t('journal.voice.denied'));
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
            setVoiceUI(true, t('journal.voice.listening'));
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
            onlyMain = false;
            closeJournalForm();
            renderJournal();
        };
    }

    document.addEventListener('DOMContentLoaded', renderJournal);
    // applyLocale() runs right after the Locale changes and resets the voice button's label, so fix it afterwards.
    onLocaleChange(() => {
        if (activeCharacterId) renderJournal();
        if (isListening) queueMicrotask(() => setVoiceUI(true, t('journal.voice.listening')));
    });

    Object.assign(window, {
        renderJournal, openJournalForm, closeJournalForm, toggleJournalForm,
        saveJournalEntry, deleteJournalEntry, toggleVoice,
        toggleJournalMain, toggleJournalMainFilter
    });
})();
