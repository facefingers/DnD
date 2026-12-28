// What the Character's limited features are counted from.
import { character } from '../characters/characters.js';
import { classLevels } from '../level-up/multiclass.js';

const modifier = score => Math.floor(((Number(score) || 10) - 10) / 2);

const featureContext = () => ({
    classes: classLevels(character),
    edition: character.edition || '2014',
    modifiers: { cha: modifier(character.cha) },
    proficiency: 2 + Math.floor(((character.level || 1) - 1) / 4)
});

export { featureContext };
