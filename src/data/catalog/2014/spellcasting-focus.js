// The 2014 SRD keeps the spellcasting focus outside the text of the class's Spellcasting feature, so
// the paragraph is added here, in our own words. Rangers have none in 2014.
const EN_WHAT = 'It replaces material components that have no listed cost and are not consumed.';
const RU_WHAT = 'Она заменяет материальные компоненты, у которых не указана стоимость и которые не расходуются.';
const en = (focus, cls) => `Spellcasting Focus. You can use ${focus} as a spellcasting focus for your ${cls} spells. ${EN_WHAT}`;
const ru = (focus, cls) => `Фокусировка для заклинаний. Вы можете использовать ${focus} как фокусировку для заклинаний ${cls}. ${RU_WHAT}`;

// { [locale]: { [feature index]: paragraph } }
export const SPELLCASTING_FOCUS = {
    en: {
        'spellcasting-bard': en('a musical instrument', 'bard'),
        'spellcasting-cleric': en('a holy symbol', 'cleric'),
        'spellcasting-druid': en('a druidic focus', 'druid'),
        'spellcasting-paladin': en('a holy symbol', 'paladin'),
        'spellcasting-sorcerer': en('an arcane focus', 'sorcerer'),
        'pact-magic': en('an arcane focus', 'warlock'),
        'spellcasting-wizard': en('an arcane focus', 'wizard')
    },
    ru: {
        'spellcasting-bard': ru('музыкальный инструмент', 'барда'),
        'spellcasting-cleric': ru('священный символ', 'жреца'),
        'spellcasting-druid': ru('друидическую фокусировку', 'друида'),
        'spellcasting-paladin': ru('священный символ', 'паладина'),
        'spellcasting-sorcerer': ru('магическую фокусировку', 'чародея'),
        'pact-magic': ru('магическую фокусировку', 'колдуна'),
        'spellcasting-wizard': ru('магическую фокусировку', 'волшебника')
    }
};
