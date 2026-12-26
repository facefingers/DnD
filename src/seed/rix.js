// Seed Character: Рикс (Крик Солнца). Created on first run only (see seeds.js).
// His own text stays in Russian in every Locale. Pinned content is the hand-written
// HTML (attacks, spells, feats, notes) that belongs to him alone; the engine injects it
// at the slots marked <!--pinned:slot--> in index.html.

export const RIX_SEED = {
    character: {
        id: 'rix-tabaxi',
        name: 'Рикс (Крик Солнца)',
        race: 'tabaxi',
        class: 'rogue',
        level: 3,
        str: 10,
        dex: 16,
        con: 10,
        int: 12,
        wis: 13,
        cha: 15,
        hpMax: 13,
        ac: 14,
        skillProficiencies: ['Акробатика', 'Атлетика', 'Внимательность', 'Обман', 'Проницательность', 'Скрытность', 'Убеждение'],
        expertiseSkills: ['Внимательность', 'Убеждение'],
        money: {
            platinum: 0,
            gold: 0,
            silver: 0,
            copper: 0
        }
    },

    // Used when the Character has no stored inventory yet.
    inventory: {
        weapon: [
            { name: 'Кинжал', detail: '1к4 колющий', count: 1, equipped: true },
            { name: 'Короткий меч', detail: '1к6 колющий', count: 1, equipped: true },
            { name: 'Кошачьи когти', detail: '1к4 рубящий', count: 1, equipped: true },
            {
                name: 'Веревка с металлическим наболдашником',
                detail: '1к8 дробящий',
                count: 1,
                equipped: false,
                learnable: true,
                target: 100,
                dice: '1d4',
                ability: 'str',
                progress: 0
            }
        ],
        armor: [
            { name: 'Кожаная броня', detail: '10 фунтов, КБ 11 + Ловкость', count: 1, equipped: true }
        ],
        tool: [
            { name: 'Воровские инструменты', detail: '1 фунт', count: 1, equipped: false },
            { name: 'Набор игральных костей', detail: '0.5 фунта', count: 1, equipped: false }
        ],
        consumable: [
            { name: 'Рацион', detail: '', count: 6, equipped: false },
            { name: 'Факел', detail: '', count: 10, equipped: false },
            { name: 'Ягодки Боблина', detail: '+1 хп', count: 1, equipped: false }
        ],
        ingredient: [
            { name: 'Луковые шелушки', detail: '', count: 1, equipped: false },
            { name: 'Брикетик жира', detail: '', count: 1, equipped: false },
            { name: 'Клочки овечьей шерсти', detail: '', count: 1, equipped: false },
            { name: 'Порошки разных цветов', detail: '', count: 10, equipped: false },
            { name: 'Лепестки роз', detail: '', count: 10, equipped: false },
            { name: 'Сверчок', detail: '', count: 10, equipped: false }
        ],
        misc: [
            { name: 'Золотой перстень за 11 монет', detail: '', count: 1, equipped: false },
            { name: 'Неплохая шляпа в честь Иврана', detail: '', count: 1, equipped: false },
            { name: 'Пеньковая веревка', detail: '30/60/20 фт', count: 3, equipped: false },
            { name: 'Карта морских путей контрабандистов', detail: '', count: 1, equipped: false },
            { name: 'Бумажная птичка', detail: '', count: 1, equipped: false },
            { name: 'Мел', detail: '', count: 1, equipped: false }
        ]
    },

    pinned: {
        spellcastingAbility: 'int',
        slots: {
            'combat-actions': `                <div>
                <div class="sortable-card-group" data-sortable-group="combat-actions">
                <h2 class="section-title" data-i18n="combat.classActions.title">Действия в бою</h2>

                <div class="action-card">
                    <div class="action-header">
                        <h4><span data-i18n="sheet.pinned.sneak.name">Скрытая атака</span> <span class="level-badge" id="sneak-level">3 ур</span></h4>
                        <button class="roll-btn-inline" onclick="rollSneakAttack()" aria-label="Бросок скрытой атаки" data-i18n-aria-label="combat.sneak.rollAria"><span class="flat-icon ui-glyph ui-icon-die" aria-hidden="true"></span></button>
                    </div>
                    <p class="action-desc" id="sneak-calc"></p>
                    <p class="action-desc" data-i18n="sheet.pinned.sneak.rule">Раз в ход при преимуществе на атаку ИЛИ если рядом с целью (в 5 фт) союзник, который не недееспособен (без помехи на атаку).</p>
                </div>

                <div class="action-card">
                    <div class="action-header">
                        <h4 data-i18n="combat.cunningAction.title">Хитрое действие</h4>
                    </div>
                    <p class="action-desc" data-i18n-html="sheet.pinned.cunning.bonus"><strong>Бонусное действие:</strong> Рывок, Отход или Засада (Скрыться).</p>
                    <p class="action-desc" data-i18n="sheet.pinned.cunning.disengage">Отход: до конца хода ваше передвижение не провоцирует атаки по возможности.</p>
                </div>

                <div class="action-card">
                    <div class="action-header">
                        <h4 data-i18n="sheet.pinned.feline.name">Кошачье проворство</h4>
                    </div>
                    <p class="action-desc" data-i18n-html="sheet.pinned.feline.use"><strong>Использование:</strong> 1 раз между отдыхами</p>
                    <p class="action-desc"><span data-i18n="sheet.pinned.feline.double">Удваивает скорость</span> (<span data-stat="speed">30</span> → <span data-stat="speed-double">60</span> <span data-i18n="sheet.pinned.feline.after">фт) до конца хода. Восстанавливается после 0 футов движения в один из ваших ходов.</span></p>
                </div>
                </div>
                </div>`,

            'combat-bonus-actions': `                                <li data-i18n-html="sheet.pinned.bonus.cunning"><strong>Хитрое действие</strong> (Плут) — Рывок, Отход или Засада</li>
                                <li data-i18n-html="sheet.pinned.bonus.hand"><strong>Улучшенная волшебная рука</strong> — управление рукой</li>`,

            'combat-advantage-note': `                        <p class="combat-desc-small"><em data-i18n="sheet.pinned.sneak.note">Преимущество нужно для Скрытой атаки!</em></p>`,

            'spells': `                <div>
                <h3 class="subsection-title" data-i18n="spells.cantrips.unlimited">Заговоры (неограниченно)</h3>

                <div class="action-card spell-cantrip expandable">
                    <div class="action-header" onclick="this.parentElement.classList.toggle('expanded')">
                        <h4 data-i18n="spells.pinned.mageHand.name">Улучшенная волшебная рука</h4>
                        <span class="spell-level-badge badge-cantrip" data-i18n="spells.pinned.badge.cantrip">Заговор</span>
                    </div>
                    <div class="action-details">
                    <p><strong data-i18n="spells.pinned.mageHand.meta">Действие/Бонусное • 30 фт • 1 мин</strong></p>
                    <p><strong data-i18n="spells.custom.components">Компоненты:</strong> <span data-i18n="spells.pinned.mageHand.components">В, С</span></p>
                    <p data-i18n-html="spells.pinned.mageHand.text">Создаёте невидимую призрачную руку на расстоянии 30 фт. <strong>Особенность плута:</strong> можно использовать воровские инструменты, красть предметы, открывать замки и обезвреживать ловушки дистанционно. Можно управлять как бонусное действие. Обычная версия создаёт только видимую руку без этих возможностей.</p>
                    </div>
                </div>

                <div class="action-card spell-cantrip expandable">
                    <div class="action-header" onclick="this.parentElement.classList.toggle('expanded')">
                        <h4 data-i18n="spells.pinned.minorIllusion.name">Малая иллюзия</h4>
                        <span class="spell-level-badge badge-cantrip" data-i18n="spells.pinned.badge.cantrip">Заговор</span>
                    </div>
                    <div class="action-details">
                    <p><strong data-i18n="spells.pinned.minorIllusion.meta">Действие • 30 фт • 1 мин</strong></p>
                    <p><strong data-i18n="spells.custom.components">Компоненты:</strong> <span data-i18n="spells.pinned.minorIllusion.components">С, М (кусочек овечьей шерсти)</span></p>
                    <p><span data-i18n="spells.pinned.minorIllusion.textBeforeDc">Создаёте звук или неподвижное изображение предмета в кубе 5 фт. <strong>Звук:</strong> может быть громким как крик или тихим как шёпот, продолжается всю длительность. <strong>Изображение:</strong> чисто визуальное, не может излучать свет/звук/запах. Физическое взаимодействие раскрывает иллюзию. Проверка Интеллекта (Расследование) СЛ </span><span id="spell-dc-inline">11</span><span data-i18n="spells.pinned.minorIllusion.textAfterDc"> разоблачает иллюзию.</span></p>
                    </div>
                </div>

                <div class="action-card spell-cantrip expandable">
                    <div class="action-header" onclick="this.parentElement.classList.toggle('expanded')">
                        <h4 data-i18n="spells.pinned.prestidigitation.name">Фокусы</h4>
                        <span class="spell-level-badge badge-cantrip" data-i18n="spells.pinned.badge.cantrip">Заговор</span>
                    </div>
                    <div class="action-details">
                    <p><strong data-i18n="spells.pinned.prestidigitation.meta">Действие • 10 фт • до 1 ч</strong></p>
                    <p><strong data-i18n="spells.custom.components">Компоненты:</strong> <span data-i18n="spells.pinned.prestidigitation.components">В, С</span></p>
                    <p data-i18n-html="spells.pinned.prestidigitation.text">Создаёте безобидный магический эффект (один за раз): <strong>•</strong> сенсорный эффект (искры, ветер, музыка); <strong>•</strong> зажечь/погасить свечу/факел; <strong>•</strong> очистить/испачкать предмет (1 куб. фут); <strong>•</strong> согреть/охладить/ароматизировать еду (1 куб. фут); <strong>•</strong> создать цвет, метку или символ на поверхности (до 1 часа); <strong>•</strong> создать безвредную иллюзию размером с руку (до 1 раунда). Можно поддерживать до 3 эффектов одновременно.</p>
                    </div>
                </div>

                <h3 class="subsection-title" data-i18n="spells.pinned.level1.title">Заклинания 1 уровня</h3>

                <div class="spell-slots">
                    <strong><span data-i18n="spells.pinned.slots">Ячейки</span> (<span data-i18n="spells.pinned.slots.total">всего</span> <span id="spell-slots-total">2</span>):</strong>
                    <div class="slot-tracker"></div>
                </div>

                <div class="action-card spell-level-1 expandable">
                    <div class="action-header" onclick="this.parentElement.classList.toggle('expanded')">
                        <h4 data-i18n="spells.pinned.sleep.name">Усыпление</h4>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span class="spell-level-badge badge-spell-1" data-i18n="spells.pinned.badge.level1">1 ур</span>
                            <button class="roll-btn-inline" onclick="event.stopPropagation(); rollSpell(this.closest('.action-card').querySelector('h4').textContent, 5, 8)"><span class="flat-icon ui-glyph ui-icon-die" aria-hidden="true"></span> <span data-i18n="spells.pinned.die.5d8">5к8</span></button>
                        </div>
                    </div>
                    <div class="action-details">
                        <p><strong data-i18n="spells.pinned.sleep.meta">Действие • 90 фт • 1 мин</strong></p>
                        <p><strong data-i18n="spells.custom.components">Компоненты:</strong> <span data-i18n="spells.pinned.sleep.components">В, С, М (щепотка песка, лепестки роз или сверчок)</span></p>
                        <p data-i18n-html="spells.pinned.sleep.text">Бросьте 5к8. Существа в радиусе 20 фт от точки засыпают, начиная с тех, у кого меньше всего текущих хитов. Вычитайте хиты каждого существа из суммы, пока хиты не закончатся. <strong>Не действует на:</strong> существ с 0 хитами, нежить, конструктов и существ с иммунитетом к очарованию. Существо просыпается при получении урона или если его потрясут действием. <strong>На более высоких уровнях:</strong> +2к8 за каждый уровень ячейки выше 1-го.</p>
                    </div>
                </div>

                <div class="action-card spell-level-1 expandable">
                    <div class="action-header" onclick="this.parentElement.classList.toggle('expanded')">
                        <h4 data-i18n="spells.pinned.disguiseSelf.name">Маскировка</h4>
                        <span class="spell-level-badge badge-spell-1" data-i18n="spells.pinned.badge.level1">1 ур</span>
                    </div>
                    <div class="action-details">
                        <p><strong data-i18n="spells.pinned.disguiseSelf.meta">Действие • на себя • 1 ч</strong></p>
                        <p><strong data-i18n="spells.custom.components">Компоненты:</strong> <span data-i18n="spells.pinned.disguiseSelf.components">В, С</span></p>
                        <p><span data-i18n="spells.pinned.disguiseSelf.textBeforeDc">Вы меняете свой внешний вид, включая одежду, доспехи, оружие и снаряжение. Можете казаться на 1 фут выше или ниже, худее, толще или средним. Тип тела остаётся прежним (двуногое существо с двумя руками). <strong>Иллюзия:</strong> это чисто визуальный эффект — при физическом осмотре правда раскрывается. Если существо действием совершит проверку Интеллекта (Расследование) СЛ </span><span id="spell-dc-inline2">11</span><span data-i18n="spells.pinned.disguiseSelf.textAfterDc"> и преуспеет, оно поймёт, что вы замаскированы.</span></p>
                    </div>
                </div>

                <div class="action-card spell-level-1 expandable">
                    <div class="action-header" onclick="this.parentElement.classList.toggle('expanded')">
                        <h4 data-i18n="spells.pinned.colorSpray.name">Сверкающие брызги</h4>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span class="spell-level-badge badge-spell-1" data-i18n="spells.pinned.badge.level1">1 ур</span>
                            <button class="roll-btn-inline" onclick="event.stopPropagation(); rollSpell(this.closest('.action-card').querySelector('h4').textContent, 6, 10)"><span class="flat-icon ui-glyph ui-icon-die" aria-hidden="true"></span> <span data-i18n="spells.pinned.die.6d10">6к10</span></button>
                        </div>
                    </div>
                    <div class="action-details">
                        <p><strong data-i18n="spells.pinned.colorSpray.meta">Действие • конус 15 фт • момент</strong></p>
                        <p><strong data-i18n="spells.custom.components">Компоненты:</strong> <span data-i18n="spells.pinned.colorSpray.components">В, С, М (щепотка красного, желтого и синего песка)</span></p>
                        <p data-i18n-html="spells.pinned.colorSpray.text">Ослепляющие цвета вспыхивают из вашей руки конусом 15 футов. Бросьте 6к10. Каждое существо в области, чьи текущие хиты ≤ результату, становится <strong>ослеплённым</strong> до конца вашего следующего хода. Игнорирует существ с 0 хитов. Вычитайте хиты ослеплённых существ из общей суммы, обрабатывая по порядку возрастания хитов. <strong>На более высоких уровнях:</strong> +2к10 за каждый уровень ячейки выше 1-го.</p>
                    </div>
                </div>
            </div>`,

            'notes-racial': `                <div class="notes-module" data-notes-module="racial">
                <h2 class="section-title title-racial"><span class="notes-module-drag-handle" draggable="true" data-notes-module-drag="racial" title="Перетащите блок" data-i18n-title="learned.notes.dragTitle">⠿</span><span data-i18n="sheet.pinned.notes.racial">Расовые черты (Табакси)</span></h2>

                <div class="feature-card feature-racial">
                    <h4 data-i18n="sheet.pinned.darkvision.name">Тёмное зрение (60 фт)</h4>
                    <p data-i18n="sheet.pinned.darkvision.text">В темноте видите как при тусклом освещении (оттенки серого).</p>
                </div>

                <div class="feature-card feature-racial">
                    <h4 data-i18n="sheet.pinned.claws.name">Кошачьи когти</h4>
                    <p data-i18n="sheet.pinned.claws.text">Безоружная атака 1к4 + Сила рубящим. Скорость лазания 20 фт.</p>
                </div>

                <div class="feature-card feature-racial">
                    <h4 data-i18n="sheet.pinned.feline.name">Кошачье проворство</h4>
                    <p data-i18n="sheet.pinned.feline.note">Удвоение скорости в бою (1 раз). Восстановление после 0 фт движения.</p>
                </div>

                </div>`,

            'notes-class': `                <div class="notes-module" data-notes-module="class">
                <h2 class="section-title title-class"><span class="notes-module-drag-handle" draggable="true" data-notes-module-drag="class" title="Перетащите блок" data-i18n-title="learned.notes.dragTitle">⠿</span><span data-i18n="sheet.pinned.notes.class">Классовые черты (Разбойник)</span></h2>

                <div class="feature-card feature-class">
                    <h4 data-i18n="sheet.pinned.expertise.name">Компетентность (Экспертиза)</h4>
                    <p><span data-i18n="sheet.pinned.expertise.text">Удвоенный бонус мастерства для:</span> <span data-stat="expertise">Внимательность, Убеждение</span></p>
                </div>

                <div class="feature-card feature-class">
                    <h4 data-i18n="sheet.pinned.sneak.title">Скрытая атака</h4>
                    <p data-i18n="sheet.pinned.sneak.short">Дополнительный урон раз в ход при определённых условиях. Растёт с уровнем.</p>
                </div>

                <div class="feature-card feature-class">
                    <h4 data-i18n="combat.cunningAction.title">Хитрое действие</h4>
                    <p data-i18n="sheet.pinned.cunning.short">Бонусное действие: Рывок, Отход, Засада.</p>
                </div>

                <div class="feature-card feature-class">
                    <h4 data-i18n="sheet.pinned.cant.name">Воровской жаргон</h4>
                    <p data-i18n="sheet.pinned.cant.text">Секретный язык воров. Зашифрованные сообщения, специальные символы.</p>
                </div>

                <div class="feature-card feature-class">
                    <h4 data-i18n="sheet.pinned.trickster.name">Мистический плут</h4>
                    <p data-i18n="sheet.pinned.trickster.text">Заклинания от Интеллекта. Улучшенная волшебная рука.</p>
                </div>
                </div>`,

            'notes-personality': `                <div class="notes-module" data-notes-module="personality">
                <h2 class="section-title title-personality"><span class="notes-module-drag-handle" draggable="true" data-notes-module-drag="personality" title="Перетащите блок" data-i18n-title="learned.notes.dragTitle">⠿</span><span data-i18n="sheet.pinned.notes.personality">Личность</span></h2>

                <div class="feature-card feature-personality">
                    <h4 data-i18n="sheet.pinned.traits.name">Черты</h4>
                    <p data-i18n="sheet.pinned.traits.text">Осторожен и уважителен в делах, находясь в заброшенных землях.</p>
                </div>

                <div class="feature-card feature-personality">
                    <h4 data-i18n="sheet.pinned.ideals.name">Идеалы</h4>
                    <p data-i18n="sheet.pinned.ideals.text">Свобода - величайшее сокровище. Никто не отберёт её снова.</p>
                </div>

                <div class="feature-card feature-personality">
                    <h4 data-i18n="sheet.pinned.bonds.name">Привязанности</h4>
                    <p data-i18n="sheet.pinned.bonds.text">Притворяюсь, что не понимаю местный язык, чтобы избежать нежелательных взаимодействий.</p>
                </div>

                </div>`,

            'notes-info': `                <div class="notes-module" data-notes-module="info">
                <h2 class="section-title title-info"><span class="notes-module-drag-handle" draggable="true" data-notes-module-drag="info" title="Перетащите блок" data-i18n-title="learned.notes.dragTitle">⠿</span><span data-i18n="sheet.pinned.notes.info">Общая информация</span></h2>
                <div class="note-card note-info">
                    <h4><span data-i18n="combat.proficiency.heading">Владение оружием</span> <span class="proficiency-state-indicator" title="Есть владение" aria-label="Есть владение" data-i18n-title="sheet.proficiency.has" data-i18n-aria-label="sheet.proficiency.has"></span></h4>
                    <p data-i18n="sheet.pinned.weapons.text">Простое оружие, ручные арбалеты, длинный меч, рапира и короткий меч.</p>
                </div>

                <div class="note-card note-info">
                    <h4 data-i18n="sheet.pinned.languages.name">Языки</h4>
                    <p data-i18n="sheet.pinned.languages.text">Общий, Эльфийский, Сильван</p>
                </div>
            </div>`
        }
    }
};
