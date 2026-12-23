import { activeCharacterId } from '../characters/characters.js';
import { syncMobileHUD } from '../sheet/sheet.js';
import { storage } from '../storage/storage.js';

function showConditionCount(count) {
    const counter = document.getElementById('conditions-count');
    counter.textContent = count;
    counter.closest('button')?.classList.toggle('has-status', count > 0);
}

// === ВДОХНОВЕНИЕ ===
function toggleInspirationPlayer(event) {
    event.stopPropagation();
    const btn = document.getElementById('inspiration-player');
    const isActive = btn.classList.contains('active');
    btn.classList.toggle('active');
    storage.setItem(`${activeCharacterId}-inspiration-player`, !isActive);
    syncMobileHUD();
    console.log('Вдохновение игрока:', !isActive);
}


function toggleInspirationDM(event) {
    event.stopPropagation();
    const btn = document.getElementById('inspiration-dm');
    const isActive = btn.classList.contains('active');
    btn.classList.toggle('active');
    storage.setItem(`${activeCharacterId}-inspiration-dm`, !isActive);
    syncMobileHUD();
    console.log('Вдохновение мастера:', !isActive);
}


function loadInspiration() {
    const playerInsp = storage.getItem(`${activeCharacterId}-inspiration-player`) === 'true';
    const dmInsp = storage.getItem(`${activeCharacterId}-inspiration-dm`) === 'true';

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


// A click on a level sets it; a click on the current level takes it off.
function pickExhaustion(level) {
    const current = parseInt(storage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    changeExhaustion((level === current ? level - 1 : level) - current);
}


function changeExhaustion(delta) {
    const current = parseInt(storage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    const newValue = Math.max(0, Math.min(6, current + delta));
    storage.setItem(`${activeCharacterId}-exhaustion`, newValue);
    updateExhaustionDisplay();
    updateExhaustionVisual();
}


function updateExhaustionDisplay() {
    const value = parseInt(storage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    const display = document.getElementById('exhaustion-display');
    display.textContent = value;
    display.closest('button')?.classList.toggle('has-status', Number(value) > 0);
    const levelEl = document.getElementById('exhaustion-level');
    if (levelEl) levelEl.textContent = value;
    syncMobileHUD();
}


function updateExhaustionVisual() {
    const level = parseInt(storage.getItem(`${activeCharacterId}-exhaustion`) || '0');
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

    storage.setItem(`${activeCharacterId}-conditions`, JSON.stringify(conditions));
    showConditionCount(conditions.length);
    syncMobileHUD();
}


function loadConditions() {
    const saved = storage.getItem(`${activeCharacterId}-conditions`);
    const conditions = saved ? JSON.parse(saved) : [];

    document.querySelectorAll('.condition-check').forEach(checkbox => {
        checkbox.checked = conditions.includes(checkbox.dataset.condition);
    });

    showConditionCount(conditions.length);
    syncMobileHUD();
}

export { changeExhaustion, closeConditionsModal, closeExhaustionModal, loadConditions, loadInspiration, openConditionsModal, openExhaustionModal, pickExhaustion, toggleInspirationDM, toggleInspirationPlayer, updateConditions, updateExhaustionDisplay };
