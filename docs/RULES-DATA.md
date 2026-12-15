# Каталоги правил

`src/data/catalog/<редакция>/<локаль>/` содержит каталоги, загружаемые по требованию через `loadCatalog(edition, locale)` (ADR-0003). `2024/ru/rules-2024.js` содержит русские данные 2024 SRD из [5e-database API](https://www.dnd5eapi.co/) (классы, виды, предыстории, черты и особенности). `spells.js` в каждой папке содержит списки заклинаний SRD 2014/2024 с русскими названиями по классам. Исходный SRD 5.2.1 опубликован Wizards of the Coast по лицензии [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/); текст лицензии и атрибуция доступны в [официальном SRD](https://media.dndbeyond.com/compendium-images/srd/5.2/SRD_CC_v5.2.1.pdf).

Каталог 2014 года использует локальные данные `2014/ru/class-data.js` и `2014/ru/race-data.js`. Редакция сохраняется в каждом новом персонаже отдельно.
