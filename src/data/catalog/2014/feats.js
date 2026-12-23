// The 2014 SRD 5.1 (CC BY 4.0) has a single feat: Grappler.
export const FEATS = Object.fromEntries(Object.entries({
    en: ['Grappler', 'Prerequisite: Strength 13 or higher.\nYou have advantage on attack rolls against a creature you are grappling.\nYou can use your action to try to pin a creature grappled by you: make another grapple check. If you succeed, you and the creature are both restrained until the grapple ends.'],
    ru: ['Борец', 'Требование: Сила 13 или выше.\nВы совершаете с преимуществом броски атаки по существу, которое держите в захвате.\nВы можете действием попытаться прижать схваченное существо: совершите ещё одну проверку захвата. При успехе и вы, и существо становитесь опутанными до окончания захвата.']
}).map(([locale, [name, description]]) => [locale, [{ id: 'grappler', name, description, category: 'general', minimumLevel: null, repeatable: false }]]));
