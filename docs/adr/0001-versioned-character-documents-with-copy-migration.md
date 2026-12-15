# Store each Character as one versioned document, migrated by copying

Characters used to be spread over about 20 loose `localStorage` keys per Character (`${id}-hp`, `${id}-spells`, ...). We now store one JSON document per Character (`dnd:character:<id>`, with a `schemaVersion`) plus one `dnd:app` document for global settings. The migration copies old keys into the new documents and never deletes the old keys (it sets a `migratedAt` marker); a later release removes them. Export/Import JSON ships before the migration, because `localStorage` is the only copy of the owner's real Character.

## Update: the legacy keys are gone

The owner confirmed the versioned documents work for real play, so the migration is removed. The app no longer reads the loose legacy keys (`characters`, `appSettings`, `${id}-hp`, ...), and `migrate`, `recoverFromLegacy` and their tests are deleted. Export files made before the documents still import, because the export format did not change. The old keys stay in the browser until the owner deletes them with the explicit "Delete old storage keys" button in Settings, which asks for confirmation; nothing deletes them silently. Values written for a Character that is still being created use temporary `${id}-...` keys that `saveCharacters` copies into its document; the cleanup does not touch them until the Character has a document.
