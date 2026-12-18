// Text the app saved for a Character in the language it was created in (item names, ability names and
// descriptions, their sources) shown in the player's current language (issue #57).
//
// The saved text is never rewritten. The catalogs exist in every Locale, so each catalog string belongs to a group
// ("the name of equipment item dagger", "the description of feature rogue-sneak-attack") holding one text per Locale.
// A stored string that equals a member of a group is translated to the group's text in the target Locale; any other
// string (typed or edited by the player) is returned as it is. Pure: the loader builds the groups from the catalogs.
import { t } from './i18n.js';

const escapeRegExp = text => text.replace(/[.*+?^${}()[\]\\|]/g, '\\$&');

// sources: { [locale]: { equipment [{ index, name }], features { id: { name, description[] } },
//            races { id: { name, features [{ name, description }], subraces { id: { name, features } } } },
//            backgrounds { id: { name, feature { name, description } } }, classes { id: { name } },
//            traits [{ index, name, description }] } }
function buildTextIndex(sources) {
    const locales = Object.keys(sources);
    const groups = []; // [{ [locale]: text }]
    const byText = new Map(); // text -> group (first one wins)
    // Older versions saved the same text with other line breaks or spacing, so a second lookup ignores whitespace.
    const squash = text => text.replace(/\s+/g, ' ').trim();
    const bySquashed = new Map();

    function add(key, textsByLocale) {
        if (!locales.every(locale => typeof textsByLocale[locale] === 'string' && textsByLocale[locale])) return;
        const group = { ...textsByLocale };
        groups.push(group);
        for (const text of Object.values(textsByLocale)) {
            if (!byText.has(text)) byText.set(text, group);
            if (!bySquashed.has(squash(text))) bySquashed.set(squash(text), group);
        }
    }
    const each = (pick, fn) => {
        const first = sources[locales[0]];
        for (const key of Object.keys(pick(first) || {})) fn(key, locale => pick(sources[locale])?.[key]);
    };
    const texts = (get) => Object.fromEntries(locales.map(locale => [locale, get(locale)]));

    // equipment
    const names = Object.fromEntries(locales.map(locale => [locale, new Map((sources[locale].equipment || []).map(item => [item.index, item.name]))]));
    for (const index of names[locales[0]].keys()) add(`item:${index}`, texts(locale => names[locale].get(index)));

    // class features: name, and description as it is saved (paragraphs joined by a line break)
    each(s => s.features, (id, at) => {
        add(`feature:${id}:name`, texts(locale => at(locale)?.name));
        add(`feature:${id}:desc`, texts(locale => (at(locale)?.description || []).join('\n')));
    });
    each(s => s.classes, (id, at) => add(`class:${id}`, texts(locale => at(locale)?.name)));
    each(s => s.backgrounds, (id, at) => {
        add(`background:${id}`, texts(locale => at(locale)?.name));
        add(`background:${id}:feature:name`, texts(locale => at(locale)?.feature?.name));
        add(`background:${id}:feature:desc`, texts(locale => at(locale)?.feature?.description));
    });
    const addFeatures = (key, at) => {
        const count = Math.max(...locales.map(locale => at(locale)?.length || 0));
        for (let i = 0; i < count; i++) {
            add(`${key}:${i}:name`, texts(locale => at(locale)?.[i]?.name));
            add(`${key}:${i}:desc`, texts(locale => at(locale)?.[i]?.description));
        }
    };
    each(s => s.races, (id, at) => {
        add(`race:${id}`, texts(locale => at(locale)?.name));
        addFeatures(`race:${id}`, locale => at(locale)?.features);
        for (const subId of Object.keys(at(locales[0])?.subraces || {})) {
            add(`race:${id}:${subId}`, texts(locale => at(locale)?.subraces?.[subId]?.name));
            addFeatures(`race:${id}:${subId}`, locale => at(locale)?.subraces?.[subId]?.features);
        }
    });
    // plain names: 2024 species, backgrounds and classes, damage words, fixed phrases the app saved
    each(s => s.names, (key, at) => add(`name:${key}`, texts(at)));
    // spells (full details of one edition): the fields a saved spell copies from the details
    each(s => s.spells, (index, at) => {
        const field = (name, get) => add(`spell:${index}:${name}`, texts(locale => get(at(locale))));
        field('name', d => d?.name); field('time', d => d?.castingTime); field('range', d => d?.range);
        field('duration', d => d?.duration); field('material', d => d?.material);
        field('desc', d => (d?.description || []).join('\n'));
        field('descHigher', d => [...(d?.description || []), ...(d?.higherLevel || [])].join('\n'));
    });
    // 2024 species traits
    const traitMaps = Object.fromEntries(locales.map(locale => [locale, new Map((sources[locale].traits || []).map(trait => [trait.index, trait]))]));
    // 2024 feats: a background's feat is saved as a learned ability with the feat's name and text
    const featMaps = Object.fromEntries(locales.map(locale => [locale, new Map((sources[locale].feats || []).map(feat => [feat.index, feat]))]));
    for (const index of featMaps[locales[0]].keys()) {
        add(`feat:${index}:name`, texts(locale => featMaps[locale].get(index)?.name));
        add(`feat:${index}:desc`, texts(locale => featMaps[locale].get(index)?.description));
    }
    for (const index of traitMaps[locales[0]].keys()) {
        add(`trait:${index}:name`, texts(locale => traitMaps[locale].get(index)?.name));
        add(`trait:${index}:desc`, texts(locale => traitMaps[locale].get(index)?.description));
    }

    const translate = (text, target) => {
        const group = typeof text === 'string' ? byText.get(text) || bySquashed.get(squash(text)) : null;
        return group && group[target] ? group[target] : text;
    };

    // "Human (racial trait)", "Rogue, level 3": the saved template filled in the old Locale. Rebuilt in the target Locale.
    const SOURCE_KEYS = ['creator.ability.sourceRace', 'creator.ability.sourceSubrace', 'creator.ability.sourceBackground', 'levelUp.source'];
    const sourcePatterns = SOURCE_KEYS.flatMap(key => locales.map(locale => {
        const sample = t(key, { name: '@@NAME@@', level: '@@LEVEL@@' }, locale);
        const order = [...sample.matchAll(/@@(NAME|LEVEL)@@/g)].map(match => match[1].toLowerCase());
        const pattern = new RegExp('^' + escapeRegExp(sample).replace(/@@NAME@@/, '(.+)').replace(/@@LEVEL@@/, '(\\d+)') + '$');
        return { key, pattern, order };
    }));
    const source = (text, target) => {
        if (typeof text !== 'string') return text;
        for (const { key, pattern, order } of sourcePatterns) {
            const match = pattern.exec(text);
            if (!match) continue;
            const params = {};
            order.forEach((name, i) => { params[name] = match[i + 1]; });
            if (params.name !== undefined) params.name = translate(params.name, target);
            return t(key, params, target);
        }
        return text;
    };

    // An item name is translated only when it is one of that item's own catalog names (not something the player typed).
    // Items saved by older versions have no id: the name finds the item.
    const idByName = new Map();
    for (const locale of locales) for (const [id, name] of names[locale]) if (!idByName.has(name)) idByName.set(name, id);
    const item = (savedId, storedName, target) => {
        const itemId = savedId || idByName.get(storedName);
        const own = locales.some(locale => names[locale].get(itemId) === storedName);
        return own && names[target]?.get(itemId) ? names[target].get(itemId) : storedName;
    };

    // "1к4 колющий" / "1d4 piercing": the dice letter follows the Locale, the damage word comes from the catalog words.
    // Also the shapes older versions saved: "Урон: 1к4 колющий" and "<detail>. Укажите точные свойства оружия."
    const WRAPPED = ['creator.inventory.weaponDetail'];
    const wrappers = WRAPPED.flatMap(key => locales.map(locale => {
        const sample = t(key, { detail: '@@D@@' }, locale);
        return { key, pattern: new RegExp('^' + escapeRegExp(sample).replace(/@@D@@/, '(.+?)') + '$') };
    }));
    const detail = (text, target) => {
        if (typeof text !== 'string') return text;
        for (const { key, pattern } of wrappers) {
            const wrapped = pattern.exec(text.trim());
            if (wrapped) return t(key, { detail: detail(wrapped[1], target) }, target);
        }
        const match = /^(?:(Урон|Damage):\s*)?(\d+)[dк](\d+)\s+(.+)$/.exec(text.trim());
        if (!match) return translate(text, target);
        const label = match[1] ? (target === 'ru' ? 'Урон: ' : 'Damage: ') : '';
        return `${label}${match[2]}${target === 'ru' ? 'к' : 'd'}${match[3]} ${translate(match[4], target)}`;
    };

    // A saved spell in the target Locale: each field is translated only when it equals the catalog text of that spell.
    const spell = (saved, target) => {
        const result = { ...saved };
        for (const field of ['name', 'time', 'range', 'duration', 'material', 'description']) result[field] = translate(saved[field], target);
        return result;
    };

    return { translate, source, item, spell, detail };
}

export { buildTextIndex };
