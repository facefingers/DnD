// The single place where module code is exposed on `window`, for the inline
// onclick/onchange handlers in index.html and in generated HTML strings.
// Shrinks as handlers are converted to event listeners.
import { applyRolledStats, calculatePointBuy, changeWizardEdition, closeCharacterCreator, closeReceipt, createNewCharacter, openCharacterCreator, renderStartingSpellOptions, rollStats, setStatsMode, setWizardManualCombatStats, toggleClassSkill, toggleStartingEquipment, updateBackgroundInfo, updateSubraceOptions, updateWizardCombatStats, wizardNextStep, wizardPrevStep } from './character-creator/character-creator.js';
import { exportCharacter, handleCharacterImportFile, triggerCharacterImport } from './characters/character-transfer.js';
import { downloadCharacterLss, downloadLss } from './export/lss-download.js';
import { printCharacter, printSheet } from './export/print-download.js';
import { closeCharacterList, deleteCharacter, openCharacterList } from './characters/characters.js';
import { addInventoryItem, changeItemCount, deleteItem, editItem, toggleAddItemForm, toggleLearnableFields, toggleWeaponFields } from './inventory/inventory.js';
import { addEvent, advanceEventDay, deleteEvent, toggleEventForm } from './journal/events.js';
import { closeConvertModal, closeTrainingModal, openTrainingModal, convertToAbility, deleteAbility, renderTrainingModal, saveAbility, saveProgress, trainAll, trainItem, useAbility } from './learned-abilities/learned-abilities.js';
import { adjustMoneyModal, closeMoneyModal, editMoney, openMoneyModal, saveMoneyModal, switchMoneyMode, updateMoneyPreview } from './money/money.js';
import { longRest, shortRest } from './rest/rest.js';
import { rollPlainD20, rollSneakAttack, toggleD20Mode } from './rolls/rolls.js';
import { toggleRollPanel } from './rolls/roll-panel.js';
import { closeSettingsModal, deleteLegacyStorage, openSettingsModal, toggleOnlineMode, toggleTheme, updateAppSetting, updateTabVisibility, updateTerminalColor, updateTerminalBackground, resetTerminalColors } from './settings/settings.js';
import { applyChoices, closeChoicesDialog } from './level-up/choices-dialog.js';
import { closeCustomRulesDialog, openCustomRulesDialog } from './custom-rules/custom-rules-dialog.js';
import { closeLevelUpDialog, confirmLevelUp, rollLevelUpDie, setLevelUpClass, setLevelUpMethod, setLevelUpRoll } from './level-up/level-up.js';
import { addSkillBonusSource, changeHitDice, closeHPModal, closeSkillBonusModal, changeHP, changeTempHP, closeStatsModal, setTempHP, levelUp, openHPModal, openSkillBonusModal, openStatsModal, openStatsFromGrid, saveCharacterStats, toggleSkillsFilter, toggleSkillsGrouping } from './sheet/sheet.js';
import { closeSlotsForm, closeSpellForm, deleteEditedSpell, deleteSpell, onSlotToggle, openSlotsForm, openSpellForm, rollCustomSpell, rollInventoryAttack, rollInventoryDamage, rollUnarmedAttack, rollUnarmedDamage, saveSlotsForm, saveSpell, toggleSpellForm } from './spells/custom-content.js';
import { rollSpell } from './spells/spells.js';
import { changeExhaustion, closeConditionsModal, closeExhaustionModal, openConditionsModal, openExhaustionModal, pickExhaustion, toggleInspirationDM, toggleInspirationPlayer, updateConditions } from './status/status.js';

Object.assign(window, {
  shortRest,
  longRest,
  adjustMoneyModal,
  closeMoneyModal,
  editMoney,
  openMoneyModal,
  switchMoneyMode,
  saveMoneyModal,
  updateMoneyPreview,
  addEvent,
  addInventoryItem,
  addSkillBonusSource,
  advanceEventDay,
  applyRolledStats,
  calculatePointBuy,
  changeExhaustion,
  pickExhaustion,
  changeHitDice,
  changeItemCount,
  changeWizardEdition,
  closeCharacterCreator,
  closeReceipt,
  closeCharacterList,
  closeConditionsModal,
  closeConvertModal,
  closeExhaustionModal,
  closeHPModal,
  closeSettingsModal,
  closeSkillBonusModal,
  closeStatsModal,
  closeTrainingModal,
  convertToAbility,
  createNewCharacter,
  changeHP,
  changeTempHP,
  setTempHP,
  deleteAbility,
  deleteCharacter,
  deleteEvent,
  deleteItem,
  editItem,
  levelUp,
  closeLevelUpDialog,
  setLevelUpClass,
  applyChoices,
  closeCustomRulesDialog,
  openCustomRulesDialog,
  closeChoicesDialog,
  confirmLevelUp,
  rollLevelUpDie,
  setLevelUpMethod,
  setLevelUpRoll,
  openCharacterCreator,
  openCharacterList,
  openConditionsModal,
  openExhaustionModal,
  openHPModal,
  openSettingsModal,
  openSkillBonusModal,
  openStatsModal,
  openStatsFromGrid,
  renderStartingSpellOptions,
  renderTrainingModal,
  rollSneakAttack,
  rollPlainD20,
  toggleD20Mode,
  rollSpell,
  rollStats,
  saveAbility,
  saveCharacterStats,
  saveProgress,
  openTrainingModal,
  setStatsMode,
  toggleAddItemForm,
  toggleClassSkill,
  toggleEventForm,
  toggleInspirationDM,
  toggleInspirationPlayer,
  toggleRollPanel,
  toggleLearnableFields,
  toggleWeaponFields,
  toggleOnlineMode,
  toggleSkillsFilter,
  toggleSkillsGrouping,
  toggleStartingEquipment,
  toggleTheme,
  updateTerminalColor,
  updateTerminalBackground,
  resetTerminalColors,
  trainAll,
  trainItem,
  updateAppSetting,
  updateBackgroundInfo,
  updateConditions,
  updateSubraceOptions,
  updateTabVisibility,
  updateWizardCombatStats,
  useAbility,
  setWizardManualCombatStats,
  wizardNextStep,
  wizardPrevStep,

  closeSpellForm,
  deleteSpell,
  onSlotToggle,
  openSpellForm,
  rollCustomSpell,
  rollInventoryAttack,
  rollInventoryDamage,
  rollUnarmedAttack,
  rollUnarmedDamage,
  saveSpell,
  toggleSpellForm, openSlotsForm, closeSlotsForm, saveSlotsForm, deleteEditedSpell,
  

  exportCharacter,
  downloadCharacterLss,
  downloadLss,
  printCharacter,
  printSheet,
  handleCharacterImportFile,
  triggerCharacterImport,
});
