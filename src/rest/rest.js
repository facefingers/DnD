import { activeCharacterId, getActiveCharacter } from '../characters/characters.js';
import { openTrainingModal, restoreAbilities } from '../learned-abilities/learned-abilities.js';
import { updateCounter } from '../learned-abilities/uses.js';
import { hitDiceAfterLongRest } from './hit-dice.js';
import { restoreCustomSlots } from '../spells/custom-content.js';
import { showRollResult } from '../rolls/rolls.js';
import { syncMobileHUD } from '../sheet/sheet.js';
import { getCharacterInventory } from '../inventory/inventory.js';
import { updateExhaustionDisplay } from '../status/status.js';
import { getEvents, renderEvents } from '../journal/events.js';
import { storage } from '../storage/storage.js';
import { t } from '../i18n/i18n.js';

// === ФУНКЦИИ ОТДЫХА (объявлены в начале для доступности) ===
function shortRest() {
    const character = getActiveCharacter();

    if (!character) {
        alert(t('sheet.rest.noCharacter'));
        return;
    }

    // Восстанавливаем способности
    if (typeof restoreAbilities === 'function') {
        restoreAbilities('short');
    }
    if (typeof restoreCustomSlots === 'function') restoreCustomSlots('short');

    if (typeof showRollResult === 'function') {
        showRollResult(t('sheet.rest.short'), '✓', t(character.class === 'warlock' ? 'sheet.rest.shortDone' : 'sheet.rest.shortDoneAbilities'));
    }
}


function longRest() {
    const character = getActiveCharacter();

    if (!character) {
        alert(t('sheet.rest.noCharacter'));
        return;
    }

    // Восстанавливаем хиты
    storage.setItem(`${activeCharacterId}-hp`, character.hpMax);
    const hpDisplay = document.getElementById('hp-current-display');
    if (hpDisplay) {
        hpDisplay.textContent = character.hpMax;
    }
    syncMobileHUD();

    // Восстанавливаем слоты
    document.querySelectorAll('.spell-slot-check').forEach((slot, index) => {
        slot.checked = false;
        storage.setItem(`${activeCharacterId}-spell-slot-${index}`, 'unchecked');
    });
    document.querySelectorAll('.slot-tracker .feature-uses-row').forEach(updateCounter);

    // Восстанавливаем кости хитов
    const stored = parseInt(storage.getItem(`${activeCharacterId}-hit-dice`), 10);
    storage.setItem(`${activeCharacterId}-hit-dice`,
        hitDiceAfterLongRest(Number.isNaN(stored) ? character.level : stored, character.level, character.edition));

    // Восстанавливаем способности
    if (typeof restoreAbilities === 'function') {
        restoreAbilities('long');
    }
    if (typeof restoreCustomSlots === 'function') restoreCustomSlots('long');

    if (typeof showRollResult === 'function') {
        showRollResult(t('sheet.rest.longTitle'), '✓', t('sheet.rest.longDone'));
    }

    // Показываем модальное окно обучения
    const inventoryKey = `${activeCharacterId}-inventory`;
    const inventory = getCharacterInventory();
    let hasLearnable = false;
    Object.keys(inventory).forEach(type => {
        inventory[type].forEach(item => {
            if (item.learnable && item.progress < item.target) {
                hasLearnable = true;
            }
        });
    });

    if ((hasLearnable || getEvents().length) && typeof openTrainingModal === 'function') {
        setTimeout(() => {
            openTrainingModal({ events: true });
        }, 500);
    }

    // Уменьшаем истощение
    const exhaustion = parseInt(storage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    if (exhaustion > 0) {
        const newExhaustion = exhaustion - 1;
        storage.setItem(`${activeCharacterId}-exhaustion`, newExhaustion);
        if (typeof updateExhaustionDisplay === 'function') {
            updateExhaustionDisplay();
        }
        if (typeof showRollResult === 'function') {
            setTimeout(() => {
                showRollResult(t('sheet.exhaustion.title'), '-1', t('sheet.rest.exhaustionLevel', { from: exhaustion, to: newExhaustion }));
            }, 1500);
        }
    }

    // Уменьшаем дни до событий
    if (typeof getEvents === 'function') {
        const events = getEvents();
        let updatedEvents = false;
        events.forEach(event => {
            if (event.daysLeft > 0) {
                event.daysLeft -= 1;
                updatedEvents = true;
            }
        });

        if (updatedEvents) {
            storage.setItem(`${activeCharacterId}-events`, JSON.stringify(events));
            if (typeof renderEvents === 'function') {
                renderEvents();
            }

            const todayEvents = events.filter(e => e.daysLeft === 0);
            if (todayEvents.length > 0) {
                setTimeout(() => {
                    todayEvents.forEach(event => {
                        if (typeof showRollResult === 'function') {
                            showRollResult(t('sheet.rest.eventToday'), event.name, event.location || '');
                        }
                    });
                }, 2000);
            }
        }
    }
}

export { longRest, shortRest };
