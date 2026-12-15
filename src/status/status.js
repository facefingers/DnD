import { activeCharacterId } from '../characters/characters.js';
import { syncMobileHUD } from '../sheet/sheet.js';

// === ВДОХНОВЕНИЕ ===
function toggleInspirationPlayer(event) {
    event.stopPropagation();
    const btn = document.getElementById('inspiration-player');
    const isActive = btn.classList.contains('active');
    btn.classList.toggle('active');
    localStorage.setItem(`${activeCharacterId}-inspiration-player`, !isActive);
    syncMobileHUD();
    console.log('Вдохновение игрока:', !isActive);
}


function toggleInspirationDM(event) {
    event.stopPropagation();
    const btn = document.getElementById('inspiration-dm');
    const isActive = btn.classList.contains('active');
    btn.classList.toggle('active');
    localStorage.setItem(`${activeCharacterId}-inspiration-dm`, !isActive);
    syncMobileHUD();
    console.log('Вдохновение мастера:', !isActive);
}


function loadInspiration() {
    const playerInsp = localStorage.getItem(`${activeCharacterId}-inspiration-player`) === 'true';
    const dmInsp = localStorage.getItem(`${activeCharacterId}-inspiration-dm`) === 'true';

    document.getElementById('inspiration-player')?.classList.toggle('active', playerInsp);
    document.getElementById('inspiration-dm')?.classList.toggle('active', dmInsp);
    syncMobileHUD();
}


// === ИСТОЩЕНИЕ ===
function openExhaustionModal() {
    document.getElementById('exhaustion-modal').classList.add('active');
    updateExhaustionVisual();
}


function closeExhaustionModal() {
    document.getElementById('exhaustion-modal').classList.remove('active');
}


function changeExhaustion(delta) {
    const current = parseInt(localStorage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    const newValue = Math.max(0, Math.min(6, current + delta));
    localStorage.setItem(`${activeCharacterId}-exhaustion`, newValue);
    updateExhaustionDisplay();
    updateExhaustionVisual();
}


function updateExhaustionDisplay() {
    const value = parseInt(localStorage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    document.getElementById('exhaustion-display').textContent = value;
    const levelEl = document.getElementById('exhaustion-level');
    if (levelEl) levelEl.textContent = value;
    syncMobileHUD();
}


function updateExhaustionVisual() {
    const level = parseInt(localStorage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    document.querySelectorAll('.exhaustion-item').forEach((item, index) => {
        if (index < level) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}


// === СОСТОЯНИЯ ===
function openConditionsModal() {
    document.getElementById('conditions-modal').classList.add('active');
    loadConditions();
}


function closeConditionsModal() {
    document.getElementById('conditions-modal').classList.remove('active');
}


function updateConditions() {
    const conditions = [];
    document.querySelectorAll('.condition-check:checked').forEach(checkbox => {
        conditions.push(checkbox.dataset.condition);
    });

    localStorage.setItem(`${activeCharacterId}-conditions`, JSON.stringify(conditions));
    document.getElementById('conditions-count').textContent = conditions.length;
    syncMobileHUD();
}


function loadConditions() {
    const saved = localStorage.getItem(`${activeCharacterId}-conditions`);
    const conditions = saved ? JSON.parse(saved) : [];

    document.querySelectorAll('.condition-check').forEach(checkbox => {
        checkbox.checked = conditions.includes(checkbox.dataset.condition);
    });

    document.getElementById('conditions-count').textContent = conditions.length;
    syncMobileHUD();
}

export { changeExhaustion, closeConditionsModal, closeExhaustionModal, loadConditions, loadInspiration, openConditionsModal, openExhaustionModal, toggleInspirationDM, toggleInspirationPlayer, updateConditions, updateExhaustionDisplay };
