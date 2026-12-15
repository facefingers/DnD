# Store each Character as one versioned document, migrated by copying

Characters used to be spread over about 20 loose `localStorage` keys per Character (`${id}-hp`, `${id}-spells`, ...). We now store one JSON document per Character (`dnd:character:<id>`, with a `schemaVersion`) plus one `dnd:app` document for global settings. The migration copies old keys into the new documents and never deletes the old keys (it sets a `migratedAt` marker); a later release removes them. Export/Import JSON ships before the migration, because `localStorage` is the only copy of the owner's real Character.
