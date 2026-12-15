export const RULES_2024 = {
    "backgrounds":  [
                        {
                            "index":  "acolyte",
                            "name":  "Послушник",
                            "ability_scores":  [
                                                   {
                                                       "index":  "int",
                                                       "name":  "ИНТ",
                                                       "url":  "/api/2024/ability-scores/int"
                                                   },
                                                   {
                                                       "index":  "wis",
                                                       "name":  "МУД",
                                                       "url":  "/api/2024/ability-scores/wis"
                                                   },
                                                   {
                                                       "index":  "cha",
                                                       "name":  "ХАР",
                                                       "url":  "/api/2024/ability-scores/cha"
                                                   }
                                               ],
                            "feat":  {
                                         "index":  "magic-initiate",
                                         "name":  "Посвящённый в магию",
                                         "note":  "Жрец",
                                         "url":  "/api/2024/feats/magic-initiate"
                                     },
                            "proficiencies":  [
                                                  {
                                                      "index":  "skill-insight",
                                                      "name":  "Проницательность",
                                                      "url":  "/api/2024/proficiencies/skill-insight"
                                                  },
                                                  {
                                                      "index":  "skill-religion",
                                                      "name":  "Религия",
                                                      "url":  "/api/2024/proficiencies/skill-religion"
                                                  },
                                                  {
                                                      "index":  "tool-calligraphers-supplies",
                                                      "name":  "Инструменты каллиграфа",
                                                      "url":  "/api/2024/proficiencies/tool-calligraphers-supplies"
                                                  }
                                              ],
                            "equipment_options":  [
                                                      {
                                                          "desc":  "Выберите А или Б: (А) Инструменты каллиграфа, Книга (молитвенник), Священный символ, Пергамент (10 листов), Мантия, 8 ЗМ; или (Б) 50 ЗМ",
                                                          "choose":  1,
                                                          "type":  "equipment",
                                                          "from":  {
                                                                       "option_set_type":  "options_array",
                                                                       "options":  [
                                                                                       {
                                                                                           "option_type":  "multiple",
                                                                                           "items":  [
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "calligraphers-supplies",
                                                                                                                        "name":  "Инструменты каллиграфа",
                                                                                                                        "url":  "/api/2024/equipment/calligraphers-supplies"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "book",
                                                                                                                        "name":  "Книга",
                                                                                                                        "note":  "молитвенник",
                                                                                                                        "url":  "/api/2024/equipment/book"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "holy-symbols",
                                                                                                                        "name":  "Священный символ",
                                                                                                                        "url":  "/api/2024/equipment-categories/holy-symbols"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  10,
                                                                                                             "of":  {
                                                                                                                        "index":  "parchment",
                                                                                                                        "name":  "Пергамент",
                                                                                                                        "url":  "/api/2024/equipment/parchment"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "robe",
                                                                                                                        "name":  "Мантия",
                                                                                                                        "url":  "/api/2024/equipment/robe"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "money",
                                                                                                             "count":  8,
                                                                                                             "unit":  "gp"
                                                                                                         }
                                                                                                     ]
                                                                                       },
                                                                                       {
                                                                                           "option_type":  "money",
                                                                                           "count":  50,
                                                                                           "unit":  "gp"
                                                                                       }
                                                                                   ]
                                                                   }
                                                      }
                                                  ],
                            "url":  "/api/2024/backgrounds/acolyte",
                            "updated_at":  "2026-04-23T07:06:25.976Z",
                            "proficiency_choices":  [

                                                    ]
                        },
                        {
                            "index":  "criminal",
                            "name":  "Преступник",
                            "ability_scores":  [
                                                   {
                                                       "index":  "dex",
                                                       "name":  "ЛОВ",
                                                       "url":  "/api/2024/ability-scores/dex"
                                                   },
                                                   {
                                                       "index":  "con",
                                                       "name":  "ТЕЛ",
                                                       "url":  "/api/2024/ability-scores/con"
                                                   },
                                                   {
                                                       "index":  "int",
                                                       "name":  "ИНТ",
                                                       "url":  "/api/2024/ability-scores/int"
                                                   }
                                               ],
                            "feat":  {
                                         "index":  "alert",
                                         "name":  "Бдительный",
                                         "url":  "/api/2024/feats/alert"
                                     },
                            "proficiencies":  [
                                                  {
                                                      "index":  "skill-sleight-of-hand",
                                                      "name":  "Ловкость рук",
                                                      "url":  "/api/2024/proficiencies/skill-sleight-of-hand"
                                                  },
                                                  {
                                                      "index":  "skill-stealth",
                                                      "name":  "Скрытность",
                                                      "url":  "/api/2024/proficiencies/skill-stealth"
                                                  },
                                                  {
                                                      "index":  "tool-thieves-tools",
                                                      "name":  "Воровские инструменты",
                                                      "url":  "/api/2024/proficiencies/tool-thieves-tools"
                                                  }
                                              ],
                            "equipment_options":  [
                                                      {
                                                          "desc":  "Выберите А или Б: (А) 2 Кинжала, Воровские инструменты, Ломик, 2 Кошеля, Дорожная одежда, 16 ЗМ; или (Б) 50 ЗМ",
                                                          "choose":  1,
                                                          "type":  "equipment",
                                                          "from":  {
                                                                       "option_set_type":  "options_array",
                                                                       "options":  [
                                                                                       {
                                                                                           "option_type":  "multiple",
                                                                                           "items":  [
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  2,
                                                                                                             "of":  {
                                                                                                                        "index":  "dagger",
                                                                                                                        "name":  "Кинжал",
                                                                                                                        "url":  "/api/2024/equipment/dagger"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "thieves-tools",
                                                                                                                        "name":  "Воровские инструменты",
                                                                                                                        "url":  "/api/2024/equipment/thieves-tools"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "crowbar",
                                                                                                                        "name":  "Ломик",
                                                                                                                        "url":  "/api/2024/equipment/crowbar"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  2,
                                                                                                             "of":  {
                                                                                                                        "index":  "pouch",
                                                                                                                        "name":  "Кошель",
                                                                                                                        "url":  "/api/2024/equipment/pouch"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "clothes-travelers",
                                                                                                                        "name":  "Дорожная одежда",
                                                                                                                        "url":  "/api/2024/equipment/clothes-travelers"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "money",
                                                                                                             "count":  16,
                                                                                                             "unit":  "gp"
                                                                                                         }
                                                                                                     ]
                                                                                       },
                                                                                       {
                                                                                           "option_type":  "money",
                                                                                           "count":  50,
                                                                                           "unit":  "gp"
                                                                                       }
                                                                                   ]
                                                                   }
                                                      }
                                                  ],
                            "url":  "/api/2024/backgrounds/criminal",
                            "updated_at":  "2026-04-23T07:06:25.976Z",
                            "proficiency_choices":  [

                                                    ]
                        },
                        {
                            "index":  "sage",
                            "name":  "Мудрец",
                            "ability_scores":  [
                                                   {
                                                       "index":  "con",
                                                       "name":  "ТЕЛ",
                                                       "url":  "/api/2024/ability-scores/con"
                                                   },
                                                   {
                                                       "index":  "int",
                                                       "name":  "ИНТ",
                                                       "url":  "/api/2024/ability-scores/int"
                                                   },
                                                   {
                                                       "index":  "wis",
                                                       "name":  "МУД",
                                                       "url":  "/api/2024/ability-scores/wis"
                                                   }
                                               ],
                            "feat":  {
                                         "index":  "magic-initiate",
                                         "name":  "Посвящённый в магию",
                                         "url":  "/api/2024/feats/magic-initiate"
                                     },
                            "proficiencies":  [
                                                  {
                                                      "index":  "skill-arcana",
                                                      "name":  "Магия",
                                                      "url":  "/api/2024/proficiencies/skill-arcana"
                                                  },
                                                  {
                                                      "index":  "skill-history",
                                                      "name":  "История",
                                                      "url":  "/api/2024/proficiencies/skill-history"
                                                  },
                                                  {
                                                      "index":  "tool-calligraphers-supplies",
                                                      "name":  "Инструменты каллиграфа",
                                                      "url":  "/api/2024/proficiencies/tool-calligraphers-supplies"
                                                  }
                                              ],
                            "equipment_options":  [
                                                      {
                                                          "desc":  "Выберите А или Б: (А) Боевой посох, Инструменты каллиграфа, Книга (история), Пергамент (8 листов), Мантия, 8 ЗМ; или (Б) 50 ЗМ",
                                                          "choose":  1,
                                                          "type":  "equipment",
                                                          "from":  {
                                                                       "option_set_type":  "options_array",
                                                                       "options":  [
                                                                                       {
                                                                                           "option_type":  "multiple",
                                                                                           "items":  [
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "quarterstaff",
                                                                                                                        "name":  "Боевой посох",
                                                                                                                        "url":  "/api/2024/equipment/quarterstaff"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "calligraphers-supplies",
                                                                                                                        "name":  "Инструменты каллиграфа",
                                                                                                                        "url":  "/api/2024/equipment/calligraphers-supplies"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "book",
                                                                                                                        "name":  "Книга",
                                                                                                                        "note":  "история",
                                                                                                                        "url":  "/api/2024/equipment/book"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  8,
                                                                                                             "of":  {
                                                                                                                        "index":  "parchment",
                                                                                                                        "name":  "Пергамент",
                                                                                                                        "url":  "/api/2024/equipment/parchment"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "robe",
                                                                                                                        "name":  "Мантия",
                                                                                                                        "url":  "/api/2024/equipment/robe"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "money",
                                                                                                             "count":  8,
                                                                                                             "unit":  "gp"
                                                                                                         }
                                                                                                     ]
                                                                                       },
                                                                                       {
                                                                                           "option_type":  "money",
                                                                                           "count":  50,
                                                                                           "unit":  "gp"
                                                                                       }
                                                                                   ]
                                                                   }
                                                      }
                                                  ],
                            "url":  "/api/2024/backgrounds/sage",
                            "updated_at":  "2026-11-18T19:27:20.811Z",
                            "proficiency_choices":  [

                                                    ]
                        },
                        {
                            "index":  "soldier",
                            "name":  "Солдат",
                            "ability_scores":  [
                                                   {
                                                       "index":  "str",
                                                       "name":  "СИЛ",
                                                       "url":  "/api/2024/ability-scores/str"
                                                   },
                                                   {
                                                       "index":  "dex",
                                                       "name":  "ЛОВ",
                                                       "url":  "/api/2024/ability-scores/dex"
                                                   },
                                                   {
                                                       "index":  "con",
                                                       "name":  "ТЕЛ",
                                                       "url":  "/api/2024/ability-scores/con"
                                                   }
                                               ],
                            "feat":  {
                                         "index":  "savage-attacker",
                                         "name":  "Неистово атакующий",
                                         "url":  "/api/2024/feats/savage-attacker"
                                     },
                            "proficiencies":  [
                                                  {
                                                      "index":  "skill-athletics",
                                                      "name":  "Атлетика",
                                                      "url":  "/api/2024/proficiencies/skill-athletics"
                                                  },
                                                  {
                                                      "index":  "skill-intimidation",
                                                      "name":  "Запугивание",
                                                      "url":  "/api/2024/proficiencies/skill-intimidation"
                                                  }
                                              ],
                            "proficiency_choices":  [
                                                        {
                                                            "desc":  "Выберите один вид Игрового набора (см. «Снаряжение»)",
                                                            "choose":  1,
                                                            "type":  "proficiencies",
                                                            "from":  {
                                                                         "option_set_type":  "options_array",
                                                                         "options":  [
                                                                                         {
                                                                                             "option_type":  "reference",
                                                                                             "item":  {
                                                                                                          "index":  "tool-dice",
                                                                                                          "name":  "Игральные кости",
                                                                                                          "url":  "/api/2024/proficiencies/tool-dice"
                                                                                                      }
                                                                                         },
                                                                                         {
                                                                                             "option_type":  "reference",
                                                                                             "item":  {
                                                                                                          "index":  "tool-dragonchess",
                                                                                                          "name":  "Драконьи шахматы",
                                                                                                          "url":  "/api/2024/proficiencies/tool-dragonchess"
                                                                                                      }
                                                                                         },
                                                                                         {
                                                                                             "option_type":  "reference",
                                                                                             "item":  {
                                                                                                          "index":  "tool-playing-cards",
                                                                                                          "name":  "Игральные карты",
                                                                                                          "url":  "/api/2024/proficiencies/tool-playing-cards"
                                                                                                      }
                                                                                         },
                                                                                         {
                                                                                             "option_type":  "reference",
                                                                                             "item":  {
                                                                                                          "index":  "tool-three-dragon-ante",
                                                                                                          "name":  "Ставка трёх драконов",
                                                                                                          "url":  "/api/2024/proficiencies/tool-three-dragon-ante"
                                                                                                      }
                                                                                         }
                                                                                     ]
                                                                     }
                                                        }
                                                    ],
                            "equipment_options":  [
                                                      {
                                                          "desc":  "Выберите А или Б: (А) Копьё, Короткий лук, 20 Стрел, Игровой набор (выбранный выше), Комплект целителя, Колчан, Дорожная одежда, 14 ЗМ; или (Б) 50 ЗМ",
                                                          "choose":  1,
                                                          "type":  "equipment",
                                                          "from":  {
                                                                       "option_set_type":  "options_array",
                                                                       "options":  [
                                                                                       {
                                                                                           "option_type":  "multiple",
                                                                                           "items":  [
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "spear",
                                                                                                                        "name":  "Копьё",
                                                                                                                        "url":  "/api/2024/equipment/spear"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "shortbow",
                                                                                                                        "name":  "Короткий лук",
                                                                                                                        "url":  "/api/2024/equipment/shortbow"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  20,
                                                                                                             "of":  {
                                                                                                                        "index":  "arrows",
                                                                                                                        "name":  "Стрелы",
                                                                                                                        "url":  "/api/2024/equipment/arrows"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "choice",
                                                                                                             "choice":  {
                                                                                                                            "choose":  1,
                                                                                                                            "type":  "equipment",
                                                                                                                            "from":  {
                                                                                                                                         "option_set_type":  "equipment_category",
                                                                                                                                         "equipment_category":  {
                                                                                                                                                                    "index":  "gaming-sets",
                                                                                                                                                                    "name":  "Игровой набор",
                                                                                                                                                                    "url":  "/api/2024/equipment-categories/gaming-sets"
                                                                                                                                                                }
                                                                                                                                     }
                                                                                                                        }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "healers-kit",
                                                                                                                        "name":  "Комплект целителя",
                                                                                                                        "url":  "/api/2024/equipment/healers-kit"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "quiver",
                                                                                                                        "name":  "Колчан",
                                                                                                                        "url":  "/api/2024/equipment/quiver"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "counted_reference",
                                                                                                             "count":  1,
                                                                                                             "of":  {
                                                                                                                        "index":  "clothes-travelers",
                                                                                                                        "name":  "Дорожная одежда",
                                                                                                                        "url":  "/api/2024/equipment/clothes-travelers"
                                                                                                                    }
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "money",
                                                                                                             "count":  14,
                                                                                                             "unit":  "gp"
                                                                                                         }
                                                                                                     ]
                                                                                       },
                                                                                       {
                                                                                           "option_type":  "money",
                                                                                           "count":  50,
                                                                                           "unit":  "gp"
                                                                                       }
                                                                                   ]
                                                                   }
                                                      }
                                                  ],
                            "url":  "/api/2024/backgrounds/soldier",
                            "updated_at":  "2026-04-23T07:06:25.976Z"
                        }
                    ],
    "feats":  [
                  {
                      "index":  "ability-score-improvement",
                      "name":  "Улучшение характеристик",
                      "type":  "общая",
                      "prerequisites":  {
                                            "minimum_level":  4
                                        },
                      "description":  "Увеличьте одну характеристику по вашему выбору на 2 или увеличьте две характеристики по вашему выбору на 1. Эта черта не может увеличить характеристику выше 20.",
                      "repeatable":  "Вы можете получить эту черту более одного раза.",
                      "url":  "/api/2024/feats/ability-score-improvement",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "alert",
                      "name":  "Бдительный",
                      "description":  "Вы получаете следующие преимущества.\n**Владение Инициативой.** Когда вы совершаете бросок Инициативы, вы можете добавить к этому броску свой Бонус мастерства.\n**Обмен Инициативой.** Сразу после того, как вы совершите бросок Инициативы, вы можете обменяться значениями Инициативы с одним согласным союзником, участвующим в том же бою. Вы не можете совершить этот обмен, если у вас или у этого союзника есть состояние Недееспособный.",
                      "type":  "происхождение",
                      "url":  "/api/2024/feats/alert",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "archery",
                      "name":  "Стрельба",
                      "type":  "боевой стиль",
                      "prerequisites":  {
                                            "feature_named":  "Боевой стиль"
                                        },
                      "description":  "Вы получаете бонус +2 к броскам атаки, совершаемым вами дальнобойным оружием.",
                      "url":  "/api/2024/feats/archery",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "boon-of-combat-prowess",
                      "name":  "Дар боевого мастерства",
                      "type":  "эпический дар",
                      "prerequisites":  {
                                            "minimum_level":  19
                                        },
                      "description":  "Вы получаете следующие преимущества.\n**Увеличение характеристики.** Увеличьте одну характеристику по вашему выбору на 1, максимум до 30.\n**Безупречная меткость.** Когда вы промахиваетесь броском атаки, вы можете вместо этого попасть. Воспользовавшись этим преимуществом, вы не можете воспользоваться им снова до начала вашего следующего хода.",
                      "url":  "/api/2024/feats/boon-of-combat-prowess",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "boon-of-dimensional-travel",
                      "name":  "Дар межпространственных путешествий",
                      "type":  "эпический дар",
                      "prerequisites":  {
                                            "minimum_level":  19
                                        },
                      "description":  "Вы получаете следующие преимущества.\n**Увеличение характеристики.** Увеличьте одну характеристику по вашему выбору на 1, максимум до 30.\n**Мерцающие шаги.** Сразу после того, как вы совершите действие Атака или действие Магия, вы можете телепортироваться на расстояние до 30 футов в свободное пространство, которое вы видите.",
                      "url":  "/api/2024/feats/boon-of-dimensional-travel",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "boon-of-fate",
                      "name":  "Дар судьбы",
                      "type":  "эпический дар",
                      "prerequisites":  {
                                            "minimum_level":  19
                                        },
                      "description":  "Вы получаете следующие преимущества.\n**Увеличение характеристики.** Увеличьте одну характеристику по вашему выбору на 1, максимум до 30.\n**Покровительство судьбы.** Когда вы или другое существо в пределах 60 футов от вас преуспевает или проваливает Тест к20, вы можете бросить 2к4 и прибавить полученный результат как бонус или помеху к броску к20. Воспользовавшись этим преимуществом, вы не можете воспользоваться им снова до тех пор, пока не совершите бросок Инициативы или не завершите Короткий или Длительный отдых.",
                      "url":  "/api/2024/feats/boon-of-fate",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "boon-of-irresistible-offense",
                      "name":  "Дар неодолимого нападения",
                      "type":  "эпический дар",
                      "prerequisites":  {
                                            "minimum_level":  19
                                        },
                      "description":  "Вы получаете следующие преимущества.\n**Увеличение характеристики.** Увеличьте одну характеристику по вашему выбору на 1, максимум до 30.\n**Преодоление защиты.** Наносимый вами урон Дробящий, Колющий и Рубящий всегда игнорирует Сопротивление.\n**Сокрушительный удар.** Когда вы выбрасываете 20 на к20 для броска атаки, вы можете нанести цели дополнительный урон, равный увеличенному этой чертой значению характеристики. Тип дополнительного урона совпадает с типом урона атаки.",
                      "url":  "/api/2024/feats/boon-of-irresistible-offense",
                      "updated_at":  "2026-11-18T19:27:20.982Z"
                  },
                  {
                      "index":  "boon-of-spell-recall",
                      "name":  "Дар восстановления заклинаний",
                      "type":  "эпический дар",
                      "prerequisites":  {
                                            "minimum_level":  19,
                                            "feature_named":  "Заклинательство"
                                        },
                      "description":  "Вы получаете следующие преимущества.\n**Увеличение характеристики.** Увеличьте одну характеристику по вашему выбору на 1, максимум до 30.\n**Свободное накладывание.** Каждый раз, когда вы накладываете заклинание с использованием ячейки заклинаний 1–4 уровня, бросьте 1к4. Если выпавшее число совпадает с уровнем ячейки, ячейка не расходуется.",
                      "url":  "/api/2024/feats/boon-of-spell-recall",
                      "updated_at":  "2026-11-18T19:27:20.982Z"
                  },
                  {
                      "index":  "boon-of-the-night-spirit",
                      "name":  "Дар ночного духа",
                      "type":  "эпический дар",
                      "prerequisites":  {
                                            "minimum_level":  19
                                        },
                      "description":  "Вы получаете следующие преимущества.\n**Увеличение характеристики.** Увеличьте одну характеристику по вашему выбору на 1, максимум до 30.\n**Слияние с тенями.** Находясь в области Тусклого света или Тьмы, вы можете дать себе состояние Невидимый в качестве Бонусного действия. Состояние оканчивается на вас сразу после того, как вы совершите действие, Бонусное действие или Реакцию.\n**Теневая форма.** Находясь в области Тусклого света или Тьмы, вы получаете Сопротивление ко всем видам урона, кроме Психического и Сияющего.",
                      "url":  "/api/2024/feats/boon-of-the-night-spirit",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "boon-of-truesight",
                      "name":  "Дар истинного зрения",
                      "type":  "эпический дар",
                      "prerequisites":  {
                                            "minimum_level":  19
                                        },
                      "description":  "Вы получаете следующие преимущества.\n**Увеличение характеристики.** Увеличьте одну характеристику по вашему выбору на 1, максимум до 30.\n**Истинное зрение.** Вы обладаете Истинным зрением с дальностью 60 футов.",
                      "url":  "/api/2024/feats/boon-of-truesight",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "defense",
                      "name":  "Защита",
                      "type":  "боевой стиль",
                      "prerequisites":  {
                                            "feature_named":  "Боевой стиль"
                                        },
                      "description":  "Пока вы носите лёгкую, среднюю или тяжёлую броню, вы получаете бонус +1 к Классу брони.",
                      "url":  "/api/2024/feats/defense",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "grappler",
                      "name":  "Борец",
                      "type":  "общая",
                      "prerequisites":  {
                                            "minimum_level":  4
                                        },
                      "prerequisite_options":  {
                                                   "desc":  "Сила или Ловкость 13+",
                                                   "type":  "ability-scores",
                                                   "choose":  1,
                                                   "from":  {
                                                                "option_set_type":  "options_array",
                                                                "options":  [
                                                                                {
                                                                                    "option_type":  "score_prerequisite",
                                                                                    "ability_score":  {
                                                                                                          "index":  "str",
                                                                                                          "name":  "СИЛ",
                                                                                                          "url":  "/api/2024/ability-scores/str"
                                                                                                      },
                                                                                    "minimum_score":  13
                                                                                },
                                                                                {
                                                                                    "option_type":  "score_prerequisite",
                                                                                    "ability_score":  {
                                                                                                          "index":  "dex",
                                                                                                          "name":  "ЛОВ",
                                                                                                          "url":  "/api/2024/ability-scores/dex"
                                                                                                      },
                                                                                    "minimum_score":  13
                                                                                }
                                                                            ]
                                                            }
                                               },
                      "description":  "Вы получаете следующие преимущества.\n**Увеличение характеристики.** Увеличьте значение вашей Силы или Ловкости на 1, максимум до 20.\n**Удар и захват.** Когда вы попадаете Безоружным ударом по существу в рамках действия Атака в свой ход, вы можете применить как опцию Урон, так и опцию Схватка. Вы можете применить это преимущество лишь один раз за ход.\n**Преимущество на атаку.** Вы совершаете с Преимуществом броски атаки по существу, которое вы Схватили.\n**Быстрый борец.** Вам не нужно тратить дополнительное перемещение, чтобы переместить существо, которое вы Схватили, если оно вашего размера или меньше.",
                      "url":  "/api/2024/feats/grappler",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "great-weapon-fighting",
                      "name":  "Сражение тяжёлым оружием",
                      "type":  "боевой стиль",
                      "prerequisites":  {
                                            "feature_named":  "Боевой стиль"
                                        },
                      "description":  "Когда вы бросаете урон за совершаемую вами атаку оружием ближнего боя, которое вы держите двумя руками, вы можете считать любую выпавшую 1 или 2 на кости урона за 3. Для получения этого преимущества оружие должно обладать свойством Двуручное или Универсальное.",
                      "url":  "/api/2024/feats/great-weapon-fighting",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "magic-initiate",
                      "name":  "Посвящённый в магию",
                      "description":  "Вы получаете следующие преимущества.\n**Два заговора.** Вы изучаете два заговора по вашему выбору из списка заклинаний Жреца, Друида или Волшебника. Вашей базовой характеристикой заклинаний для заклинаний от этой черты является Интеллект, Мудрость или Харизма (выберите, когда вы получаете эту черту).\n**Заклинание 1-го уровня.** Выберите заклинание 1-го уровня из того же списка, который вы выбрали для заговоров этой черты. Это заклинание у вас всегда подготовлено. Вы можете накладывать его один раз без использования ячейки заклинаний, и вы вновь получаете возможность накладывать его таким образом, когда завершите Длительный отдых. Вы также можете накладывать это заклинание, используя любые имеющиеся у вас ячейки заклинаний.\n**Смена заклинания.** Каждый раз, когда вы получаете новый уровень, вы можете заменить одно из выбранных вами заклинаний этой черты на другое заклинание того же уровня из выбранного списка заклинаний.",
                      "repeatable":  "Вы можете получить эту черту более одного раза, но каждый раз должны выбирать другой список заклинаний.",
                      "type":  "происхождение",
                      "url":  "/api/2024/feats/magic-initiate",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "savage-attacker",
                      "name":  "Неистово атакующий",
                      "description":  "Вы научились наносить особенно разрушительные удары. Один раз за ход, когда вы попадаете по цели оружием, вы можете бросить кости урона этого оружия дважды и использовать по этой цели любой из результатов.",
                      "type":  "происхождение",
                      "url":  "/api/2024/feats/savage-attacker",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "skilled",
                      "name":  "Одарённый",
                      "description":  "Вы получаете владение любыми тремя навыками или инструментами по вашему выбору в любой комбинации.",
                      "repeatable":  "Вы можете получить эту черту более одного раза.",
                      "type":  "происхождение",
                      "url":  "/api/2024/feats/skilled",
                      "updated_at":  "2026-04-23T07:06:27.241Z"
                  },
                  {
                      "index":  "two-weapon-fighting",
                      "name":  "Бой двумя оружиями",
                      "type":  "боевой стиль",
                      "prerequisites":  {
                                            "feature_named":  "Боевой стиль"
                                        },
                      "description":  "Когда вы совершаете дополнительную атаку благодаря использованию оружия со свойством Лёгкое, вы можете прибавить модификатор вашей характеристики к урону этой атаки, если вы ещё не прибавляете его к урону.",
                      "url":  "/api/2024/feats/two-weapon-fighting",
                      "updated_at":  "2026-11-18T19:27:20.982Z"
                  }
              ],
    "classes":  [
                    {
                        "index":  "barbarian",
                        "name":  "Варвар",
                        "primary_ability":  {
                                                "desc":  "Сила",
                                                "ability_scores":  [
                                                                       {
                                                                           "index":  "str",
                                                                           "name":  "СИЛ",
                                                                           "url":  "/api/2024/ability-scores/str"
                                                                       }
                                                                   ]
                                            },
                        "hit_die":  12,
                        "proficiency_choices":  [
                                                    {
                                                        "choose":  2,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-animal-handling",
                                                                                                      "name":  "Уход за животными",
                                                                                                      "url":  "/api/2024/proficiencies/skill-animal-handling"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-athletics",
                                                                                                      "name":  "Атлетика",
                                                                                                      "url":  "/api/2024/proficiencies/skill-athletics"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-intimidation",
                                                                                                      "name":  "Запугивание",
                                                                                                      "url":  "/api/2024/proficiencies/skill-intimidation"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-nature",
                                                                                                      "name":  "Природа",
                                                                                                      "url":  "/api/2024/proficiencies/skill-nature"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-perception",
                                                                                                      "name":  "Восприятие",
                                                                                                      "url":  "/api/2024/proficiencies/skill-perception"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-survival",
                                                                                                      "name":  "Выживание",
                                                                                                      "url":  "/api/2024/proficiencies/skill-survival"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите 2: Уход за животными, Атлетика, Запугивание, Природа, Восприятие или Выживание"
                                                    }
                                                ],
                        "proficiencies":  [
                                              {
                                                  "index":  "light-armor",
                                                  "name":  "Лёгкий доспех",
                                                  "url":  "/api/2024/proficiencies/light-armor"
                                              },
                                              {
                                                  "index":  "medium-armor",
                                                  "name":  "Средний доспех",
                                                  "url":  "/api/2024/proficiencies/medium-armor"
                                              },
                                              {
                                                  "index":  "shields",
                                                  "name":  "Щиты",
                                                  "url":  "/api/2024/proficiencies/shields"
                                              },
                                              {
                                                  "index":  "simple-weapons",
                                                  "name":  "Простое оружие",
                                                  "url":  "/api/2024/proficiencies/simple-weapons"
                                              },
                                              {
                                                  "index":  "martial-weapons",
                                                  "name":  "Воинское оружие",
                                                  "url":  "/api/2024/proficiencies/martial-weapons"
                                              },
                                              {
                                                  "index":  "saving-throw-str",
                                                  "name":  "Спасбросок: СИЛ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-str"
                                              },
                                              {
                                                  "index":  "saving-throw-con",
                                                  "name":  "Спасбросок: ТЕЛ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-con"
                                              }
                                          ],
                        "saving_throws":  [
                                              {
                                                  "index":  "str",
                                                  "name":  "СИЛ",
                                                  "url":  "/api/2024/ability-scores/str"
                                              },
                                              {
                                                  "index":  "con",
                                                  "name":  "ТЕЛ",
                                                  "url":  "/api/2024/ability-scores/con"
                                              }
                                          ],
                        "starting_equipment_options":  [
                                                           {
                                                               "choose":  1,
                                                               "type":  "equipment",
                                                               "from":  {
                                                                            "option_set_type":  "options_array",
                                                                            "options":  [
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "greataxe",
                                                                                                                             "name":  "Секира",
                                                                                                                             "url":  "/api/2024/equipment/greataxe"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  4,
                                                                                                                  "of":  {
                                                                                                                             "index":  "handaxe",
                                                                                                                             "name":  "Одноручный топор",
                                                                                                                             "url":  "/api/2024/equipment/handaxe"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "explorers-pack",
                                                                                                                             "name":  "Набор путешественника",
                                                                                                                             "url":  "/api/2024/equipment/explorers-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  15,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "money",
                                                                                                "count":  75,
                                                                                                "unit":  "зм"
                                                                                            }
                                                                                        ]
                                                                        },
                                                               "desc":  "(А) Секира, 4 Одноручных топора, Набор путешественника и 15 ЗМ; или (Б) 75 ЗМ"
                                                           }
                                                       ],
                        "class_levels":  "/api/2024/classes/barbarian/levels",
                        "multi_classing":  {
                                               "prerequisites":  [
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "str",
                                                                                               "name":  "СИЛ",
                                                                                               "url":  "/api/2024/ability-scores/str"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     }
                                                                 ],
                                               "proficiencies":  [
                                                                     {
                                                                         "index":  "shields",
                                                                         "name":  "Щиты",
                                                                         "url":  "/api/2024/proficiencies/shields"
                                                                     },
                                                                     {
                                                                         "index":  "martial-weapons",
                                                                         "name":  "Воинское оружие",
                                                                         "url":  "/api/2024/proficiencies/martial-weapons"
                                                                     }
                                                                 ]
                                           },
                        "subclasses":  [
                                           {
                                               "index":  "path-of-the-berserker",
                                               "name":  "Путь Берсерка",
                                               "url":  "/api/2024/subclasses/path-of-the-berserker"
                                           }
                                       ],
                        "url":  "/api/2024/classes/barbarian",
                        "updated_at":  "2026-04-25T18:44:21.214Z"
                    },
                    {
                        "index":  "bard",
                        "name":  "Бард",
                        "primary_ability":  {
                                                "desc":  "Харизма",
                                                "ability_scores":  [
                                                                       {
                                                                           "index":  "cha",
                                                                           "name":  "ХАР",
                                                                           "url":  "/api/2024/ability-scores/cha"
                                                                       }
                                                                   ]
                                            },
                        "hit_die":  8,
                        "proficiency_choices":  [
                                                    {
                                                        "choose":  3,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-acrobatics",
                                                                                                      "name":  "Акробатика",
                                                                                                      "url":  "/api/2024/proficiencies/skill-acrobatics"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-animal-handling",
                                                                                                      "name":  "Уход за животными",
                                                                                                      "url":  "/api/2024/proficiencies/skill-animal-handling"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-arcana",
                                                                                                      "name":  "Магия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-arcana"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-athletics",
                                                                                                      "name":  "Атлетика",
                                                                                                      "url":  "/api/2024/proficiencies/skill-athletics"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-deception",
                                                                                                      "name":  "Обман",
                                                                                                      "url":  "/api/2024/proficiencies/skill-deception"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-history",
                                                                                                      "name":  "История",
                                                                                                      "url":  "/api/2024/proficiencies/skill-history"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-insight",
                                                                                                      "name":  "Проницательность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-intimidation",
                                                                                                      "name":  "Запугивание",
                                                                                                      "url":  "/api/2024/proficiencies/skill-intimidation"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-investigation",
                                                                                                      "name":  "Расследование",
                                                                                                      "url":  "/api/2024/proficiencies/skill-investigation"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-medicine",
                                                                                                      "name":  "Медицина",
                                                                                                      "url":  "/api/2024/proficiencies/skill-medicine"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-nature",
                                                                                                      "name":  "Природа",
                                                                                                      "url":  "/api/2024/proficiencies/skill-nature"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-perception",
                                                                                                      "name":  "Восприятие",
                                                                                                      "url":  "/api/2024/proficiencies/skill-perception"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-performance",
                                                                                                      "name":  "Выступление",
                                                                                                      "url":  "/api/2024/proficiencies/skill-performance"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-persuasion",
                                                                                                      "name":  "Убеждение",
                                                                                                      "url":  "/api/2024/proficiencies/skill-persuasion"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-religion",
                                                                                                      "name":  "Религия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-religion"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-sleight-of-hand",
                                                                                                      "name":  "Ловкость рук",
                                                                                                      "url":  "/api/2024/proficiencies/skill-sleight-of-hand"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-stealth",
                                                                                                      "name":  "Скрытность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-stealth"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-survival",
                                                                                                      "name":  "Выживание",
                                                                                                      "url":  "/api/2024/proficiencies/skill-survival"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите любые 3 навыка"
                                                    },
                                                    {
                                                        "choose":  3,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "bagpipes",
                                                                                                      "name":  "Волынка",
                                                                                                      "url":  "/api/2024/proficiencies/bagpipes"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "drum",
                                                                                                      "name":  "Барабан",
                                                                                                      "url":  "/api/2024/proficiencies/drum"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "dulcimer",
                                                                                                      "name":  "Дульцимер",
                                                                                                      "url":  "/api/2024/proficiencies/dulcimer"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "flute",
                                                                                                      "name":  "Флейта",
                                                                                                      "url":  "/api/2024/proficiencies/flute"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "lute",
                                                                                                      "name":  "Лютня",
                                                                                                      "url":  "/api/2024/proficiencies/lute"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "lyre",
                                                                                                      "name":  "Лира",
                                                                                                      "url":  "/api/2024/proficiencies/lyre"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "horn",
                                                                                                      "name":  "Рожок",
                                                                                                      "url":  "/api/2024/proficiencies/horn"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "pan-flute",
                                                                                                      "name":  "Свирель",
                                                                                                      "url":  "/api/2024/proficiencies/pan-flute"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "shawm",
                                                                                                      "name":  "Шалмей",
                                                                                                      "url":  "/api/2024/proficiencies/shawm"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "viol",
                                                                                                      "name":  "Виола",
                                                                                                      "url":  "/api/2024/proficiencies/viol"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Три музыкальных инструмента на ваш выбор"
                                                    }
                                                ],
                        "proficiencies":  [
                                              {
                                                  "index":  "light-armor",
                                                  "name":  "Лёгкий доспех",
                                                  "url":  "/api/2024/proficiencies/light-armor"
                                              },
                                              {
                                                  "index":  "simple-weapons",
                                                  "name":  "Простое оружие",
                                                  "url":  "/api/2024/proficiencies/simple-weapons"
                                              },
                                              {
                                                  "index":  "saving-throw-dex",
                                                  "name":  "Спасбросок: ЛОВ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-dex"
                                              },
                                              {
                                                  "index":  "saving-throw-cha",
                                                  "name":  "Спасбросок: ХАР",
                                                  "url":  "/api/2024/proficiencies/saving-throw-cha"
                                              }
                                          ],
                        "saving_throws":  [
                                              {
                                                  "index":  "dex",
                                                  "name":  "ЛОВ",
                                                  "url":  "/api/2024/ability-scores/dex"
                                              },
                                              {
                                                  "index":  "cha",
                                                  "name":  "ХАР",
                                                  "url":  "/api/2024/ability-scores/cha"
                                              }
                                          ],
                        "starting_equipment_options":  [
                                                           {
                                                               "choose":  1,
                                                               "type":  "equipment",
                                                               "from":  {
                                                                            "option_set_type":  "options_array",
                                                                            "options":  [
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "leather-armor",
                                                                                                                             "name":  "Кожаный доспех",
                                                                                                                             "url":  "/api/2024/equipment/leather-armor"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  2,
                                                                                                                  "of":  {
                                                                                                                             "index":  "dagger",
                                                                                                                             "name":  "Кинжал",
                                                                                                                             "url":  "/api/2024/equipment/dagger"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "entertainers-pack",
                                                                                                                             "name":  "Набор артиста",
                                                                                                                             "url":  "/api/2024/equipment/entertainers-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  19,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "money",
                                                                                                "count":  90,
                                                                                                "unit":  "зм"
                                                                                            }
                                                                                        ]
                                                                        },
                                                               "desc":  "(А) Кожаный доспех, 2 Кинжала, Музыкальный инструмент (на ваш выбор), Набор артиста и 19 ЗМ; или (Б) 90 ЗМ"
                                                           }
                                                       ],
                        "class_levels":  "/api/2024/classes/bard/levels",
                        "multi_classing":  {
                                               "prerequisites":  [
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "cha",
                                                                                               "name":  "ХАР",
                                                                                               "url":  "/api/2024/ability-scores/cha"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     }
                                                                 ],
                                               "proficiencies":  [
                                                                     {
                                                                         "index":  "light-armor",
                                                                         "name":  "Лёгкий доспех",
                                                                         "url":  "/api/2024/proficiencies/light-armor"
                                                                     }
                                                                 ],
                                               "proficiency_choices":  [
                                                                           {
                                                                               "desc":  "Выберите один Навык (см. выше)",
                                                                               "choose":  1,
                                                                               "type":  "proficiencies",
                                                                               "from":  {
                                                                                            "option_set_type":  "options_array",
                                                                                            "options":  [
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-acrobatics",
                                                                                                                             "name":  "Акробатика",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-acrobatics"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-animal-handling",
                                                                                                                             "name":  "Уход за животными",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-animal-handling"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-arcana",
                                                                                                                             "name":  "Магия",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-arcana"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-athletics",
                                                                                                                             "name":  "Атлетика",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-athletics"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-deception",
                                                                                                                             "name":  "Обман",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-deception"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-history",
                                                                                                                             "name":  "История",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-history"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-insight",
                                                                                                                             "name":  "Проницательность",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-intimidation",
                                                                                                                             "name":  "Запугивание",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-intimidation"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-investigation",
                                                                                                                             "name":  "Расследование",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-investigation"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-medicine",
                                                                                                                             "name":  "Медицина",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-medicine"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-nature",
                                                                                                                             "name":  "Природа",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-nature"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-perception",
                                                                                                                             "name":  "Восприятие",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-perception"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-performance",
                                                                                                                             "name":  "Выступление",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-performance"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-persuasion",
                                                                                                                             "name":  "Убеждение",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-persuasion"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-religion",
                                                                                                                             "name":  "Религия",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-religion"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-sleight-of-hand",
                                                                                                                             "name":  "Ловкость рук",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-sleight-of-hand"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-stealth",
                                                                                                                             "name":  "Скрытность",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-stealth"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-survival",
                                                                                                                             "name":  "Выживание",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-survival"
                                                                                                                         }
                                                                                                            }
                                                                                                        ]
                                                                                        }
                                                                           },
                                                                           {
                                                                               "desc":  "Музыкальный инструмент (см. выше)",
                                                                               "choose":  1,
                                                                               "type":  "proficiencies",
                                                                               "from":  {
                                                                                            "option_set_type":  "options_array",
                                                                                            "options":  [
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "bagpipes",
                                                                                                                             "name":  "Волынка",
                                                                                                                             "url":  "/api/2024/proficiencies/bagpipes"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "drum",
                                                                                                                             "name":  "Барабан",
                                                                                                                             "url":  "/api/2024/proficiencies/drum"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "dulcimer",
                                                                                                                             "name":  "Дульцимер",
                                                                                                                             "url":  "/api/2024/proficiencies/dulcimer"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "flute",
                                                                                                                             "name":  "Флейта",
                                                                                                                             "url":  "/api/2024/proficiencies/flute"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "lute",
                                                                                                                             "name":  "Лютня",
                                                                                                                             "url":  "/api/2024/proficiencies/lute"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "lyre",
                                                                                                                             "name":  "Лира",
                                                                                                                             "url":  "/api/2024/proficiencies/lyre"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "horn",
                                                                                                                             "name":  "Рожок",
                                                                                                                             "url":  "/api/2024/proficiencies/horn"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "pan-flute",
                                                                                                                             "name":  "Свирель",
                                                                                                                             "url":  "/api/2024/proficiencies/pan-flute"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "shawm",
                                                                                                                             "name":  "Шалмей",
                                                                                                                             "url":  "/api/2024/proficiencies/shawm"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "viol",
                                                                                                                             "name":  "Виола",
                                                                                                                             "url":  "/api/2024/proficiencies/viol"
                                                                                                                         }
                                                                                                            }
                                                                                                        ]
                                                                                        }
                                                                           }
                                                                       ]
                                           },
                        "subclasses":  [
                                           {
                                               "index":  "college-of-lore",
                                               "name":  "Коллегия Знаний",
                                               "url":  "/api/2024/subclasses/college-of-lore"
                                           }
                                       ],
                        "spellcasting":  {
                                             "level":  1,
                                             "spellcasting_ability":  {
                                                                          "index":  "cha",
                                                                          "name":  "CHA",
                                                                          "url":  "/api/2024/ability-scores/cha"
                                                                      },
                                             "info":  [
                                                          {
                                                              "name":  "Cantrips",
                                                              "desc":  [
                                                                           "You know two cantrips of your choice from the Bard spell list. Dancing Lights and Vicious Mockery are recommended.",
                                                                           "Whenever you gain a Bard level, you can replace one of your cantrips with another cantrip of your choice from the Bard spell list.",
                                                                           "When you reach Bard levels 4 and 10, you learn another cantrip of your choice from the Bard spell list, as shown in the Cantrips column of the Bard Features table."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spell Slots",
                                                              "desc":  [
                                                                           "The Bard Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Prepared Spells of Level 1+",
                                                              "desc":  [
                                                                           "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose four level 1 spells from the Bard spell list. Charm Person, Color Spray, Dissonant Whispers, and Healing Word are recommended.",
                                                                           "The number of spells on your list increases as you gain Bard levels, as shown in the Prepared Spells column of the Bard Features table. Whenever that number increases, choose additional spells from the Bard spell list until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which you have spell slots. For example, if you\u0027re a level 3 Bard, your list of prepared spells can include six spells of levels 1 and 2 in any combination.",
                                                                           "If another Bard feature gives you spells that you always have prepared, those spells don\u0027t count against the number of spells you can prepare with this feature, but those spells otherwise count as Bard spells for you."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Changing Your Prepared Spells",
                                                              "desc":  [
                                                                           "Whenever you gain a Bard level, you can replace one spell on your list with another Bard spell for which you have spell slots."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Ability",
                                                              "desc":  [
                                                                           "Charisma is your spellcasting ability for your Bard spells."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Focus",
                                                              "desc":  [
                                                                           "You can use a Musical Instrument as a Spellcasting Focus for your Bard spells."
                                                                       ]
                                                          }
                                                      ]
                                         },
                        "spells":  "/api/2024/classes/bard/spells",
                        "url":  "/api/2024/classes/bard",
                        "updated_at":  "2026-04-25T18:44:21.214Z"
                    },
                    {
                        "index":  "cleric",
                        "name":  "Жрец",
                        "primary_ability":  {
                                                "desc":  "Мудрость",
                                                "ability_scores":  [
                                                                       {
                                                                           "index":  "wis",
                                                                           "name":  "МУД",
                                                                           "url":  "/api/2024/ability-scores/wis"
                                                                       }
                                                                   ]
                                            },
                        "hit_die":  8,
                        "proficiency_choices":  [
                                                    {
                                                        "choose":  2,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-history",
                                                                                                      "name":  "История",
                                                                                                      "url":  "/api/2024/proficiencies/skill-history"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-insight",
                                                                                                      "name":  "Проницательность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-medicine",
                                                                                                      "name":  "Медицина",
                                                                                                      "url":  "/api/2024/proficiencies/skill-medicine"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-persuasion",
                                                                                                      "name":  "Убеждение",
                                                                                                      "url":  "/api/2024/proficiencies/skill-persuasion"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-religion",
                                                                                                      "name":  "Религия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-religion"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите 2: История, Проницательность, Медицина, Убеждение или Религия"
                                                    }
                                                ],
                        "proficiencies":  [
                                              {
                                                  "index":  "light-armor",
                                                  "name":  "Лёгкий доспех",
                                                  "url":  "/api/2024/proficiencies/light-armor"
                                              },
                                              {
                                                  "index":  "medium-armor",
                                                  "name":  "Средний доспех",
                                                  "url":  "/api/2024/proficiencies/medium-armor"
                                              },
                                              {
                                                  "index":  "shields",
                                                  "name":  "Щиты",
                                                  "url":  "/api/2024/proficiencies/shields"
                                              },
                                              {
                                                  "index":  "simple-weapons",
                                                  "name":  "Простое оружие",
                                                  "url":  "/api/2024/proficiencies/simple-weapons"
                                              },
                                              {
                                                  "index":  "saving-throw-wis",
                                                  "name":  "Спасбросок: МУД",
                                                  "url":  "/api/2024/proficiencies/saving-throw-wis"
                                              },
                                              {
                                                  "index":  "saving-throw-cha",
                                                  "name":  "Спасбросок: ХАР",
                                                  "url":  "/api/2024/proficiencies/saving-throw-cha"
                                              }
                                          ],
                        "saving_throws":  [
                                              {
                                                  "index":  "wis",
                                                  "name":  "МУД",
                                                  "url":  "/api/2024/ability-scores/wis"
                                              },
                                              {
                                                  "index":  "cha",
                                                  "name":  "ХАР",
                                                  "url":  "/api/2024/ability-scores/cha"
                                              }
                                          ],
                        "starting_equipment_options":  [
                                                           {
                                                               "choose":  1,
                                                               "type":  "equipment",
                                                               "from":  {
                                                                            "option_set_type":  "options_array",
                                                                            "options":  [
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "chain-shirt",
                                                                                                                             "name":  "Кольчужная рубаха",
                                                                                                                             "url":  "/api/2024/equipment/chain-shirt"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "shield",
                                                                                                                             "name":  "Щит",
                                                                                                                             "url":  "/api/2024/equipment/shield"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "mace",
                                                                                                                             "name":  "Булава",
                                                                                                                             "url":  "/api/2024/equipment/mace"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "holy-symbols",
                                                                                                                             "name":  "Священные символы",
                                                                                                                             "url":  "/api/2024/equipment-categories/holy-symbols"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "priests-pack",
                                                                                                                             "name":  "Набор священника",
                                                                                                                             "url":  "/api/2024/equipment/priests-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  7,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "money",
                                                                                                "count":  110,
                                                                                                "unit":  "зм"
                                                                                            }
                                                                                        ]
                                                                        },
                                                               "desc":  "(А) Кольчужная рубаха, Щит, Булава, Священный символ, Набор священника и 7 ЗМ; или (Б) 110 ЗМ"
                                                           }
                                                       ],
                        "class_levels":  "/api/2024/classes/cleric/levels",
                        "multi_classing":  {
                                               "prerequisites":  [
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "wis",
                                                                                               "name":  "МУД",
                                                                                               "url":  "/api/2024/ability-scores/wis"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     }
                                                                 ],
                                               "proficiencies":  [
                                                                     {
                                                                         "index":  "light-armor",
                                                                         "name":  "Лёгкий доспех",
                                                                         "url":  "/api/2024/proficiencies/light-armor"
                                                                     },
                                                                     {
                                                                         "index":  "medium-armor",
                                                                         "name":  "Средний доспех",
                                                                         "url":  "/api/2024/proficiencies/medium-armor"
                                                                     },
                                                                     {
                                                                         "index":  "shields",
                                                                         "name":  "Щиты",
                                                                         "url":  "/api/2024/proficiencies/shields"
                                                                     }
                                                                 ]
                                           },
                        "subclasses":  [
                                           {
                                               "index":  "life-domain",
                                               "name":  "Домен Жизни",
                                               "url":  "/api/2024/subclasses/life-domain"
                                           }
                                       ],
                        "spellcasting":  {
                                             "level":  1,
                                             "spellcasting_ability":  {
                                                                          "index":  "wis",
                                                                          "name":  "WIS",
                                                                          "url":  "/api/2024/ability-scores/wis"
                                                                      },
                                             "info":  [
                                                          {
                                                              "name":  "Cantrips",
                                                              "desc":  [
                                                                           "You know three cantrips of your choice from the Cleric spell list. Guidance, Sacred Flame, and Thaumaturgy are recommended.",
                                                                           "Whenever you gain a Cleric level, you can replace one of your cantrips with another cantrip of your choice from the Cleric spell list.",
                                                                           "When you reach Cleric levels 4 and 10, you can learn another cantrip of your choice from the Cleric spell list, as shown in the Cantrips column of the Cleric Features table."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spell Slots",
                                                              "desc":  [
                                                                           "The Cleric Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Prepared Spells of Level 1+",
                                                              "desc":  [
                                                                           "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose four level 1 spells from the Cleric spell list. Bless, Cure Wounds, Guiding Bolt, and Shield of Faith are recommended.",
                                                                           "The number of spells on your list increases as you gain Cleric levels, as shown in the Prepared Spells column of the Cleric Features table. Whenever that number increases, choose additional spells from the Cleric spell list until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which oyu have spell slots. For example, if you\u0027re a level 3 Cleric, your list of prepared spells can include six spells of levels 1 and 2 in any combination.",
                                                                           "If another Cleric feature gives you spells that you always have prepared, those spells don\u0027t count against the number of spells you can prepare with this feature, but those spells otherwise count as Cleric spells for you."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Changing Your Prepared Spells",
                                                              "desc":  [
                                                                           "Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells there with other Cleric spells for which you have spell slots."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Ability",
                                                              "desc":  [
                                                                           "Wisdom is your spellcasting ability for your Cleric spells."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Focus",
                                                              "desc":  [
                                                                           "You can use a Holy Symbol as a Spellcasting Focus for your Cleric spells."
                                                                       ]
                                                          }
                                                      ]
                                         },
                        "spells":  "/api/2024/classes/cleric/spells",
                        "url":  "/api/2024/classes/cleric",
                        "updated_at":  "2026-04-25T18:44:21.214Z"
                    },
                    {
                        "index":  "druid",
                        "name":  "Друид",
                        "primary_ability":  {
                                                "desc":  "Мудрость",
                                                "ability_scores":  [
                                                                       {
                                                                           "index":  "wis",
                                                                           "name":  "МУД",
                                                                           "url":  "/api/2024/ability-scores/wis"
                                                                       }
                                                                   ]
                                            },
                        "hit_die":  8,
                        "proficiency_choices":  [
                                                    {
                                                        "choose":  2,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-arcana",
                                                                                                      "name":  "Магия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-arcana"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-animal-handling",
                                                                                                      "name":  "Уход за животными",
                                                                                                      "url":  "/api/2024/proficiencies/skill-animal-handling"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-insight",
                                                                                                      "name":  "Проницательность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-medicine",
                                                                                                      "name":  "Медицина",
                                                                                                      "url":  "/api/2024/proficiencies/skill-medicine"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-nature",
                                                                                                      "name":  "Природа",
                                                                                                      "url":  "/api/2024/proficiencies/skill-nature"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-perception",
                                                                                                      "name":  "Восприятие",
                                                                                                      "url":  "/api/2024/proficiencies/skill-perception"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-religion",
                                                                                                      "name":  "Религия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-religion"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-survival",
                                                                                                      "name":  "Выживание",
                                                                                                      "url":  "/api/2024/proficiencies/skill-survival"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите 2: Магия, Уход за животными, Проницательность, Медицина, Природа, Восприятие, Религия или Выживание"
                                                    }
                                                ],
                        "proficiencies":  [
                                              {
                                                  "index":  "light-armor",
                                                  "name":  "Лёгкий доспех",
                                                  "url":  "/api/2024/proficiencies/light-armor"
                                              },
                                              {
                                                  "index":  "shields",
                                                  "name":  "Щиты",
                                                  "url":  "/api/2024/proficiencies/shields"
                                              },
                                              {
                                                  "index":  "simple-weapons",
                                                  "name":  "Простое оружие",
                                                  "url":  "/api/2024/proficiencies/simple-weapons"
                                              },
                                              {
                                                  "index":  "herbalism-kit",
                                                  "name":  "Инструменты: Набор травника",
                                                  "url":  "/api/2024/proficiencies/herbalism-kit"
                                              },
                                              {
                                                  "index":  "saving-throw-int",
                                                  "name":  "Спасбросок: ИНТ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-int"
                                              },
                                              {
                                                  "index":  "saving-throw-wis",
                                                  "name":  "Спасбросок: МУД",
                                                  "url":  "/api/2024/proficiencies/saving-throw-wis"
                                              }
                                          ],
                        "saving_throws":  [
                                              {
                                                  "index":  "int",
                                                  "name":  "ИНТ",
                                                  "url":  "/api/2024/ability-scores/int"
                                              },
                                              {
                                                  "index":  "wis",
                                                  "name":  "МУД",
                                                  "url":  "/api/2024/ability-scores/wis"
                                              }
                                          ],
                        "starting_equipment_options":  [
                                                           {
                                                               "choose":  1,
                                                               "type":  "equipment",
                                                               "from":  {
                                                                            "option_set_type":  "options_array",
                                                                            "options":  [
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "leather-armor",
                                                                                                                             "name":  "Кожаный доспех",
                                                                                                                             "url":  "/api/2024/equipment/leather-armor"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "shield",
                                                                                                                             "name":  "Щит",
                                                                                                                             "url":  "/api/2024/equipment/shield"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "sickle",
                                                                                                                             "name":  "Серп",
                                                                                                                             "url":  "/api/2024/equipment/sickle"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "quarterstaff",
                                                                                                                             "name":  "Боевой посох",
                                                                                                                             "url":  "/api/2024/equipment/quarterstaff"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "explorers-pack",
                                                                                                                             "name":  "Набор путешественника",
                                                                                                                             "url":  "/api/2024/equipment/explorers-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "herbalism-kit",
                                                                                                                             "name":  "Инструменты: Набор травника",
                                                                                                                             "url":  "/api/2024/equipment/herbalism-kit"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  9,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "money",
                                                                                                "count":  50,
                                                                                                "unit":  "зм"
                                                                                            }
                                                                                        ]
                                                                        },
                                                               "desc":  "(А) Кожаный доспех, Щит, Серп, Друидический фокус (Боевой посох), Набор путешественника, Набор травника и 9 ЗМ; или (А) 50 ЗМ"
                                                           }
                                                       ],
                        "class_levels":  "/api/2024/classes/druid/levels",
                        "multi_classing":  {
                                               "prerequisites":  [
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "wis",
                                                                                               "name":  "МУД",
                                                                                               "url":  "/api/2024/ability-scores/wis"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     }
                                                                 ],
                                               "proficiencies":  [
                                                                     {
                                                                         "index":  "light-armor",
                                                                         "name":  "Лёгкий доспех",
                                                                         "url":  "/api/2024/proficiencies/light-armor"
                                                                     },
                                                                     {
                                                                         "index":  "shields",
                                                                         "name":  "Щиты",
                                                                         "url":  "/api/2024/proficiencies/shields"
                                                                     }
                                                                 ]
                                           },
                        "subclasses":  [
                                           {
                                               "index":  "circle-of-the-land",
                                               "name":  "Круг Земли",
                                               "url":  "/api/2024/subclasses/circle-of-the-land"
                                           }
                                       ],
                        "spellcasting":  {
                                             "level":  1,
                                             "spellcasting_ability":  {
                                                                          "index":  "wis",
                                                                          "name":  "WIS",
                                                                          "url":  "/api/2024/ability-scores/wis"
                                                                      },
                                             "info":  [
                                                          {
                                                              "name":  "Cantrips",
                                                              "desc":  [
                                                                           "You know two cantrips of your choice from the Druid spell list. Druidcraft and Produce Flame are recommended.",
                                                                           "Whenever you gain a Druid level, you can replace one of your cantrips with another cantrip of your choice from the Druid spell list.",
                                                                           "When you reach Druid levels 4 and 10, you learn another cantrip of your choice from the Druid spell list, as shown in the Cantrips column of the Druid Features table."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spell Slots",
                                                              "desc":  [
                                                                           "The Druid Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Prepared Spells of Level 1+",
                                                              "desc":  [
                                                                           "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose four level 1 spells from the Druid spell list. Animal Friendship, Cure Wounds, Faerie Fire, and Thunderwave are recommended.",
                                                                           "The number of spells on your list increases as you gain Druid levels, as shown in the Prepared Spells column of the Druid Features table. Whenever that number increases, choose additional spells from the Druid spell list until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which you have spell slots. For example, if you\u0027re a level 3 Druid, your list of prepared spells can include six spells of levels 1 and 2 in any combination.",
                                                                           "If another Druid feature gives you spells that you always have prepared, those spells don\u0027t count against the number of spells you can prepare with this feature, but those spells otherwise count as Druid spells for you."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Changing Your Prepared Spells",
                                                              "desc":  [
                                                                           "Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells with other Druid spells for which you have spell slots."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Ability",
                                                              "desc":  [
                                                                           "Wisdom is your spellcasting ability for your Druid spells."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Focus",
                                                              "desc":  [
                                                                           "You can use a Druidic Focus as a Spellcasting Focus for your Druid spells."
                                                                       ]
                                                          }
                                                      ]
                                         },
                        "spells":  "/api/2024/classes/druid/spells",
                        "url":  "/api/2024/classes/druid",
                        "updated_at":  "2026-04-25T18:44:21.214Z"
                    },
                    {
                        "index":  "fighter",
                        "name":  "Воин",
                        "primary_ability":  {
                                                "desc":  "Сила или Ловкость",
                                                "ability_score_options":  {
                                                                              "choose":  1,
                                                                              "type":  "ability_scores",
                                                                              "from":  {
                                                                                           "option_set_type":  "options_array",
                                                                                           "options":  [
                                                                                                           {
                                                                                                               "option_type":  "reference",
                                                                                                               "item":  {
                                                                                                                            "index":  "str",
                                                                                                                            "name":  "СИЛ",
                                                                                                                            "url":  "/api/2024/ability-scores/str"
                                                                                                                        }
                                                                                                           },
                                                                                                           {
                                                                                                               "option_type":  "reference",
                                                                                                               "item":  {
                                                                                                                            "index":  "dex",
                                                                                                                            "name":  "ЛОВ",
                                                                                                                            "url":  "/api/2024/ability-scores/dex"
                                                                                                                        }
                                                                                                           }
                                                                                                       ]
                                                                                       }
                                                                          }
                                            },
                        "hit_die":  10,
                        "proficiency_choices":  [
                                                    {
                                                        "choose":  2,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-acrobatics",
                                                                                                      "name":  "Акробатика",
                                                                                                      "url":  "/api/2024/proficiencies/skill-acrobatics"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-animal-handling",
                                                                                                      "name":  "Уход за животными",
                                                                                                      "url":  "/api/2024/proficiencies/skill-animal-handling"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-athletics",
                                                                                                      "name":  "Атлетика",
                                                                                                      "url":  "/api/2024/proficiencies/skill-athletics"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-history",
                                                                                                      "name":  "История",
                                                                                                      "url":  "/api/2024/proficiencies/skill-history"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-insight",
                                                                                                      "name":  "Проницательность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-intimidation",
                                                                                                      "name":  "Запугивание",
                                                                                                      "url":  "/api/2024/proficiencies/skill-intimidation"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-perception",
                                                                                                      "name":  "Восприятие",
                                                                                                      "url":  "/api/2024/proficiencies/skill-perception"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-survival",
                                                                                                      "name":  "Выживание",
                                                                                                      "url":  "/api/2024/proficiencies/skill-survival"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите 2: Акробатика, Уход за животными, Атлетика, История, Проницательность, Запугивание, Восприятие или Выживание"
                                                    }
                                                ],
                        "proficiencies":  [
                                              {
                                                  "index":  "all-armor",
                                                  "name":  "Все доспехи",
                                                  "url":  "/api/2024/proficiencies/all-armor"
                                              },
                                              {
                                                  "index":  "shields",
                                                  "name":  "Щиты",
                                                  "url":  "/api/2024/proficiencies/shields"
                                              },
                                              {
                                                  "index":  "simple-weapons",
                                                  "name":  "Простое оружие",
                                                  "url":  "/api/2024/proficiencies/simple-weapons"
                                              },
                                              {
                                                  "index":  "martial-weapons",
                                                  "name":  "Воинское оружие",
                                                  "url":  "/api/2024/proficiencies/martial-weapons"
                                              },
                                              {
                                                  "index":  "saving-throw-str",
                                                  "name":  "Спасбросок: СИЛ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-str"
                                              },
                                              {
                                                  "index":  "saving-throw-con",
                                                  "name":  "Спасбросок: ТЕЛ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-con"
                                              }
                                          ],
                        "saving_throws":  [
                                              {
                                                  "index":  "str",
                                                  "name":  "СИЛ",
                                                  "url":  "/api/2024/ability-scores/str"
                                              },
                                              {
                                                  "index":  "con",
                                                  "name":  "ТЕЛ",
                                                  "url":  "/api/2024/ability-scores/con"
                                              }
                                          ],
                        "starting_equipment_options":  [
                                                           {
                                                               "choose":  1,
                                                               "type":  "equipment",
                                                               "from":  {
                                                                            "option_set_type":  "options_array",
                                                                            "options":  [
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "chain-mail",
                                                                                                                             "name":  "Кольчужный доспех",
                                                                                                                             "url":  "/api/2024/equipment/chain-mail"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "greatsword",
                                                                                                                             "name":  "Двуручный меч",
                                                                                                                             "url":  "/api/2024/equipment/greatsword"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "flail",
                                                                                                                             "name":  "Цеп",
                                                                                                                             "url":  "/api/2024/equipment/flail"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  8,
                                                                                                                  "of":  {
                                                                                                                             "index":  "javelin",
                                                                                                                             "name":  "Метательное копьё",
                                                                                                                             "url":  "/api/2024/equipment/javelin"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "dungeoneer-pack",
                                                                                                                             "name":  "Набор исследователя подземелий",
                                                                                                                             "url":  "/api/2024/equipment/dungeoneer-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  4,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "studded-leather-armor",
                                                                                                                             "name":  "Проклёпанный кожаный доспех",
                                                                                                                             "url":  "/api/2024/equipment/studded-leather-armor"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "scimitar",
                                                                                                                             "name":  "Скимитар",
                                                                                                                             "url":  "/api/2024/equipment/scimitar"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "shortsword",
                                                                                                                             "name":  "Короткий меч",
                                                                                                                             "url":  "/api/2024/equipment/shortsword"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "longbow",
                                                                                                                             "name":  "Длинный лук",
                                                                                                                             "url":  "/api/2024/equipment/longbow"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  20,
                                                                                                                  "of":  {
                                                                                                                             "index":  "arrows",
                                                                                                                             "name":  "Стрелы",
                                                                                                                             "url":  "/api/2024/equipment/arrows"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "quiver",
                                                                                                                             "name":  "Колчан",
                                                                                                                             "url":  "/api/2024/equipment/quiver"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "dungeoneer-pack",
                                                                                                                             "name":  "Набор исследователя подземелий",
                                                                                                                             "url":  "/api/2024/equipment/dungeoneer-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  11,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "money",
                                                                                                "count":  155,
                                                                                                "unit":  "зм"
                                                                                            }
                                                                                        ]
                                                                        },
                                                               "desc":  "(А) Кольчужный доспех, Двуручный меч, Цеп, 8 Метательных копей, Набор исследователя подземелий и 4 ЗМ; (Б) Проклёпанный кожаный доспех, Скимитар, Короткий меч, Длинный лук, 20 Стрел, Колчан, Набор исследователя подземелий и 11 ЗМ; или (В) 155 ЗМ"
                                                           }
                                                       ],
                        "class_levels":  "/api/2024/classes/fighter/levels",
                        "multi_classing":  {
                                               "prerequisite_options":  {
                                                                            "choose":  1,
                                                                            "type":  "ability-scores",
                                                                            "from":  {
                                                                                         "option_set_type":  "options_array",
                                                                                         "options":  [
                                                                                                         {
                                                                                                             "option_type":  "score_prerequisite",
                                                                                                             "ability_score":  {
                                                                                                                                   "index":  "str",
                                                                                                                                   "name":  "СИЛ",
                                                                                                                                   "url":  "/api/2024/ability-scores/str"
                                                                                                                               },
                                                                                                             "minimum_score":  13
                                                                                                         },
                                                                                                         {
                                                                                                             "option_type":  "score_prerequisite",
                                                                                                             "ability_score":  {
                                                                                                                                   "index":  "dex",
                                                                                                                                   "name":  "ЛОВ",
                                                                                                                                   "url":  "/api/2024/ability-scores/dex"
                                                                                                                               },
                                                                                                             "minimum_score":  13
                                                                                                         }
                                                                                                     ]
                                                                                     }
                                                                        },
                                               "proficiencies":  [
                                                                     {
                                                                         "index":  "light-armor",
                                                                         "name":  "Лёгкий доспех",
                                                                         "url":  "/api/2024/proficiencies/light-armor"
                                                                     },
                                                                     {
                                                                         "index":  "medium-armor",
                                                                         "name":  "Средний доспех",
                                                                         "url":  "/api/2024/proficiencies/medium-armor"
                                                                     },
                                                                     {
                                                                         "index":  "shields",
                                                                         "name":  "Щиты",
                                                                         "url":  "/api/2024/proficiencies/shields"
                                                                     },
                                                                     {
                                                                         "index":  "martial-weapons",
                                                                         "name":  "Воинское оружие",
                                                                         "url":  "/api/2024/proficiencies/martial-weapons"
                                                                     }
                                                                 ]
                                           },
                        "subclasses":  [
                                           {
                                               "index":  "champion",
                                               "name":  "Чемпион",
                                               "url":  "/api/2024/subclasses/champion"
                                           }
                                       ],
                        "url":  "/api/2024/classes/fighter",
                        "updated_at":  "2026-11-18T19:27:20.865Z"
                    },
                    {
                        "index":  "monk",
                        "name":  "Монах",
                        "primary_ability":  {
                                                "desc":  "Ловкость и Мудрость",
                                                "ability_scores":  [
                                                                       {
                                                                           "index":  "dex",
                                                                           "name":  "ЛОВ",
                                                                           "url":  "/api/2024/ability-scores/dex"
                                                                       },
                                                                       {
                                                                           "index":  "wis",
                                                                           "name":  "МУД",
                                                                           "url":  "/api/2024/ability-scores/wis"
                                                                       }
                                                                   ]
                                            },
                        "hit_die":  8,
                        "proficiency_choices":  [
                                                    {
                                                        "choose":  2,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-acrobatics",
                                                                                                      "name":  "Акробатика",
                                                                                                      "url":  "/api/2024/proficiencies/skill-acrobatics"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-athletics",
                                                                                                      "name":  "Атлетика",
                                                                                                      "url":  "/api/2024/proficiencies/skill-athletics"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-history",
                                                                                                      "name":  "История",
                                                                                                      "url":  "/api/2024/proficiencies/skill-history"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-insight",
                                                                                                      "name":  "Проницательность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-religion",
                                                                                                      "name":  "Религия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-religion"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-stealth",
                                                                                                      "name":  "Скрытность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-stealth"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите 2: Акробатика, Атлетика, История, Проницательность, Религия или Скрытность"
                                                    },
                                                    {
                                                        "choose":  1,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "choice",
                                                                                         "choice":  {
                                                                                                        "choose":  1,
                                                                                                        "type":  "proficiencies",
                                                                                                        "from":  {
                                                                                                                     "option_set_type":  "options_array",
                                                                                                                     "options":  [
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "alchemists-supplies",
                                                                                                                                                      "name":  "Инструменты алхимика",
                                                                                                                                                      "url":  "/api/2024/proficiencies/alchemists-supplies"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "brewers-supplies",
                                                                                                                                                      "name":  "Инструменты пивовара",
                                                                                                                                                      "url":  "/api/2024/proficiencies/brewers-supplies"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "tool-calligraphers-supplies",
                                                                                                                                                      "name":  "Инструменты каллиграфа",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-calligraphers-supplies"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "carpenters-tools",
                                                                                                                                                      "name":  "Инструменты плотника",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-carpenters-tools"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "cartographers-tools",
                                                                                                                                                      "name":  "Инструменты картографа",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-cartographers-tools"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "cobblers-tools",
                                                                                                                                                      "name":  "Инструменты сапожника",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-cobblers-tools"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "cooks-utensils",
                                                                                                                                                      "name":  "Инструменты повара",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-cooks-utensils"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "glassblowers-tools",
                                                                                                                                                      "name":  "Инструменты стеклодува",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-glassblowers-tools"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "jewelers-tools",
                                                                                                                                                      "name":  "Инструменты ювелира",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-jewelers-tools"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "leatherworkers-tools",
                                                                                                                                                      "name":  "Инструменты кожевника",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-leatherworkers-tools"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "masons-tools",
                                                                                                                                                      "name":  "Инструменты каменщика",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-masons-tools"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "painters-supplies",
                                                                                                                                                      "name":  "Инструменты художника",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-painters-supplies"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "potters-tools",
                                                                                                                                                      "name":  "Инструменты гончара",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-potters-tools"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "smiths-tools",
                                                                                                                                                      "name":  "Инструменты кузнеца",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-smiths-tools"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "tinkers-tools",
                                                                                                                                                      "name":  "Инструменты ремонтника",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-tinkers-tools"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "weavers-tools",
                                                                                                                                                      "name":  "Инструменты ткача",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-weavers-tools"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "woodcarvers-tools",
                                                                                                                                                      "name":  "Инструменты резчика по дереву",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-woodcarvers-tools"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "disguise-kit",
                                                                                                                                                      "name":  "Набор для грима",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-disguise-kit"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "forgery-kit",
                                                                                                                                                      "name":  "Набор для фальсификации",
                                                                                                                                                      "url":  "/api/2024/proficiencies/tool-forgery-kit"
                                                                                                                                                  }
                                                                                                                                     }
                                                                                                                                 ]
                                                                                                                 },
                                                                                                        "desc":  "инструменты ремесленника"
                                                                                                    }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "choice",
                                                                                         "choice":  {
                                                                                                        "choose":  1,
                                                                                                        "type":  "proficiencies",
                                                                                                        "from":  {
                                                                                                                     "option_set_type":  "options_array",
                                                                                                                     "options":  [
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "bagpipes",
                                                                                                                                                      "name":  "Волынка",
                                                                                                                                                      "url":  "/api/2024/proficiencies/bagpipes"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "drum",
                                                                                                                                                      "name":  "Барабан",
                                                                                                                                                      "url":  "/api/2024/proficiencies/drum"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "dulcimer",
                                                                                                                                                      "name":  "Дульцимер",
                                                                                                                                                      "url":  "/api/2024/proficiencies/dulcimer"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "flute",
                                                                                                                                                      "name":  "Флейта",
                                                                                                                                                      "url":  "/api/2024/proficiencies/flute"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "lute",
                                                                                                                                                      "name":  "Лютня",
                                                                                                                                                      "url":  "/api/2024/proficiencies/lute"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "lyre",
                                                                                                                                                      "name":  "Лира",
                                                                                                                                                      "url":  "/api/2024/proficiencies/lyre"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "horn",
                                                                                                                                                      "name":  "Рожок",
                                                                                                                                                      "url":  "/api/2024/proficiencies/horn"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "pan-flute",
                                                                                                                                                      "name":  "Свирель",
                                                                                                                                                      "url":  "/api/2024/proficiencies/pan-flute"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "shawm",
                                                                                                                                                      "name":  "Шалмей",
                                                                                                                                                      "url":  "/api/2024/proficiencies/shawm"
                                                                                                                                                  }
                                                                                                                                     },
                                                                                                                                     {
                                                                                                                                         "option_type":  "reference",
                                                                                                                                         "item":  {
                                                                                                                                                      "index":  "viol",
                                                                                                                                                      "name":  "Виола",
                                                                                                                                                      "url":  "/api/2024/proficiencies/viol"
                                                                                                                                                  }
                                                                                                                                     }
                                                                                                                                 ]
                                                                                                                 },
                                                                                                        "desc":  "музыкальный инструмент"
                                                                                                    }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите один вид Инструментов ремесленника или один Музыкальный инструмент"
                                                    }
                                                ],
                        "proficiencies":  [
                                              {
                                                  "index":  "simple-weapons",
                                                  "name":  "Простое оружие",
                                                  "url":  "/api/2024/proficiencies/simple-weapons"
                                              },
                                              {
                                                  "index":  "scimitars",
                                                  "name":  "Скимитары",
                                                  "url":  "/api/2024/proficiencies/scimitars"
                                              },
                                              {
                                                  "index":  "shortswords",
                                                  "name":  "Короткие мечи",
                                                  "url":  "/api/2024/proficiencies/shortswords"
                                              },
                                              {
                                                  "index":  "hand-crossbows",
                                                  "name":  "Ручные арбалеты",
                                                  "url":  "/api/2024/proficiencies/hand-crossbows"
                                              },
                                              {
                                                  "index":  "saving-throw-dex",
                                                  "name":  "Спасбросок: ЛОВ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-dex"
                                              },
                                              {
                                                  "index":  "saving-throw-str",
                                                  "name":  "Спасбросок: СИЛ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-str"
                                              }
                                          ],
                        "saving_throws":  [
                                              {
                                                  "index":  "str",
                                                  "name":  "СИЛ",
                                                  "url":  "/api/2024/ability-scores/str"
                                              },
                                              {
                                                  "index":  "dex",
                                                  "name":  "ЛОВ",
                                                  "url":  "/api/2024/ability-scores/dex"
                                              }
                                          ],
                        "starting_equipment_options":  [
                                                           {
                                                               "choose":  1,
                                                               "type":  "equipment",
                                                               "from":  {
                                                                            "option_set_type":  "options_array",
                                                                            "options":  [
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "spear",
                                                                                                                             "name":  "Копьё",
                                                                                                                             "url":  "/api/2024/equipment/spear"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  5,
                                                                                                                  "of":  {
                                                                                                                             "index":  "dagger",
                                                                                                                             "name":  "Кинжал",
                                                                                                                             "url":  "/api/2024/equipment/dagger"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "choice",
                                                                                                                  "choice":  {
                                                                                                                                 "choose":  1,
                                                                                                                                 "type":  "equipment",
                                                                                                                                 "from":  {
                                                                                                                                              "option_set_type":  "options_array",
                                                                                                                                              "options":  [
                                                                                                                                                              {
                                                                                                                                                                  "option_type":  "choice",
                                                                                                                                                                  "choice":  {
                                                                                                                                                                                 "choose":  1,
                                                                                                                                                                                 "type":  "equipment",
                                                                                                                                                                                 "from":  {
                                                                                                                                                                                              "option_set_type":  "equipment_category",
                                                                                                                                                                                              "equipment_category":  {
                                                                                                                                                                                                                         "index":  "artisans-tools",
                                                                                                                                                                                                                         "name":  "Инструменты ремесленника",
                                                                                                                                                                                                                         "url":  "/api/2024/equipment-categories/artisans-tools"
                                                                                                                                                                                                                     }
                                                                                                                                                                                          },
                                                                                                                                                                                 "desc":  "Один Инструмент ремесленника"
                                                                                                                                                                             }
                                                                                                                                                              },
                                                                                                                                                              {
                                                                                                                                                                  "option_type":  "choice",
                                                                                                                                                                  "choice":  {
                                                                                                                                                                                 "choose":  1,
                                                                                                                                                                                 "type":  "equipment",
                                                                                                                                                                                 "from":  {
                                                                                                                                                                                              "option_set_type":  "equipment_category",
                                                                                                                                                                                              "equipment_category":  {
                                                                                                                                                                                                                         "index":  "musical-instruments",
                                                                                                                                                                                                                         "name":  "Музыкальные инструменты",
                                                                                                                                                                                                                         "url":  "/api/2024/equipment-categories/musical-instruments"
                                                                                                                                                                                                                     }
                                                                                                                                                                                          },
                                                                                                                                                                                 "desc":  "Один Музыкальный инструмент"
                                                                                                                                                                             }
                                                                                                                                                              }
                                                                                                                                                          ]
                                                                                                                                          },
                                                                                                                                 "desc":  "Инструменты ремесленника или Музыкальный инструмент"
                                                                                                                             }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "explorers-pack",
                                                                                                                             "name":  "Набор путешественника",
                                                                                                                             "url":  "/api/2024/equipment/explorers-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  11,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "money",
                                                                                                "count":  50,
                                                                                                "unit":  "зм"
                                                                                            }
                                                                                        ]
                                                                        },
                                                               "desc":  "(А) Копьё, 5 Кинжалов, Инструменты ремесленника или Музыкальный инструмент (выбранный для владения выше), Набор путешественника и 11 ЗМ; или (Б) 50 ЗМ"
                                                           }
                                                       ],
                        "class_levels":  "/api/2024/classes/monk/levels",
                        "multi_classing":  {
                                               "prerequisites":  [
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "dex",
                                                                                               "name":  "ЛОВ",
                                                                                               "url":  "/api/2024/ability-scores/dex"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     },
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "wis",
                                                                                               "name":  "МУД",
                                                                                               "url":  "/api/2024/ability-scores/wis"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     }
                                                                 ],
                                               "proficiencies":  [

                                                                 ]
                                           },
                        "subclasses":  [
                                           {
                                               "index":  "warrior-of-the-open-hand",
                                               "name":  "Воин Открытой Длани",
                                               "url":  "/api/2024/subclasses/warrior-of-the-open-hand"
                                           }
                                       ],
                        "url":  "/api/2024/classes/monk",
                        "updated_at":  "2026-04-25T18:44:21.215Z"
                    },
                    {
                        "index":  "paladin",
                        "name":  "Паладин",
                        "primary_ability":  {
                                                "desc":  "Сила и Харизма",
                                                "ability_scores":  [
                                                                       {
                                                                           "index":  "str",
                                                                           "name":  "СИЛ",
                                                                           "url":  "/api/2024/ability-scores/str"
                                                                       },
                                                                       {
                                                                           "index":  "cha",
                                                                           "name":  "ХАР",
                                                                           "url":  "/api/2024/ability-scores/cha"
                                                                       }
                                                                   ]
                                            },
                        "hit_die":  10,
                        "proficiency_choices":  [
                                                    {
                                                        "choose":  2,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-athletics",
                                                                                                      "name":  "Атлетика",
                                                                                                      "url":  "/api/2024/proficiencies/skill-athletics"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-insight",
                                                                                                      "name":  "Проницательность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-intimidation",
                                                                                                      "name":  "Запугивание",
                                                                                                      "url":  "/api/2024/proficiencies/skill-intimidation"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-medicine",
                                                                                                      "name":  "Медицина",
                                                                                                      "url":  "/api/2024/proficiencies/skill-medicine"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-persuasion",
                                                                                                      "name":  "Убеждение",
                                                                                                      "url":  "/api/2024/proficiencies/skill-persuasion"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-religion",
                                                                                                      "name":  "Религия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-religion"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите 2: Атлетика, Проницательность, Запугивание, Медицина, Убеждение или Религия"
                                                    }
                                                ],
                        "proficiencies":  [
                                              {
                                                  "index":  "all-armor",
                                                  "name":  "Все доспехи",
                                                  "url":  "/api/2024/proficiencies/all-armor"
                                              },
                                              {
                                                  "index":  "shields",
                                                  "name":  "Щиты",
                                                  "url":  "/api/2024/proficiencies/shields"
                                              },
                                              {
                                                  "index":  "simple-weapons",
                                                  "name":  "Простое оружие",
                                                  "url":  "/api/2024/proficiencies/simple-weapons"
                                              },
                                              {
                                                  "index":  "martial-weapons",
                                                  "name":  "Воинское оружие",
                                                  "url":  "/api/2024/proficiencies/martial-weapons"
                                              },
                                              {
                                                  "index":  "saving-throw-wis",
                                                  "name":  "Спасбросок: МУД",
                                                  "url":  "/api/2024/proficiencies/saving-throw-wis"
                                              },
                                              {
                                                  "index":  "saving-throw-cha",
                                                  "name":  "Спасбросок: ХАР",
                                                  "url":  "/api/2024/proficiencies/saving-throw-cha"
                                              }
                                          ],
                        "saving_throws":  [
                                              {
                                                  "index":  "wis",
                                                  "name":  "МУД",
                                                  "url":  "/api/2024/ability-scores/wis"
                                              },
                                              {
                                                  "index":  "cha",
                                                  "name":  "ХАР",
                                                  "url":  "/api/2024/ability-scores/cha"
                                              }
                                          ],
                        "starting_equipment_options":  [
                                                           {
                                                               "choose":  1,
                                                               "type":  "equipment",
                                                               "from":  {
                                                                            "option_set_type":  "options_array",
                                                                            "options":  [
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "chain-mail",
                                                                                                                             "name":  "Кольчужный доспех",
                                                                                                                             "url":  "/api/2024/equipment/chain-mail"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "shield",
                                                                                                                             "name":  "Щит",
                                                                                                                             "url":  "/api/2024/equipment/shield"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "longsword",
                                                                                                                             "name":  "Длинный меч",
                                                                                                                             "url":  "/api/2024/equipment/longsword"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  6,
                                                                                                                  "of":  {
                                                                                                                             "index":  "javelin",
                                                                                                                             "name":  "Метательное копьё",
                                                                                                                             "url":  "/api/2024/equipment/javelin"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "holy-symbols",
                                                                                                                             "name":  "Священные символы",
                                                                                                                             "url":  "/api/2024/equipment-categories/holy-symbols"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "priests-pack",
                                                                                                                             "name":  "Набор священника",
                                                                                                                             "url":  "/api/2024/equipment/priests-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  9,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "money",
                                                                                                "count":  150,
                                                                                                "unit":  "зм"
                                                                                            }
                                                                                        ]
                                                                        },
                                                               "desc":  "(А) Кольчужный доспех, Щит, Длинный меч, 6 Метательных копей, Священный символ, Набор священника и 9 ЗМ; или (Б) 150 ЗМ"
                                                           }
                                                       ],
                        "class_levels":  "/api/2024/classes/paladin/levels",
                        "multi_classing":  {
                                               "prerequisites":  [
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "str",
                                                                                               "name":  "СИЛ",
                                                                                               "url":  "/api/2024/ability-scores/str"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     },
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "cha",
                                                                                               "name":  "ХАР",
                                                                                               "url":  "/api/2024/ability-scores/cha"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     }
                                                                 ],
                                               "proficiencies":  [
                                                                     {
                                                                         "index":  "light-armor",
                                                                         "name":  "Лёгкий доспех",
                                                                         "url":  "/api/2024/proficiencies/light-armor"
                                                                     },
                                                                     {
                                                                         "index":  "medium-armor",
                                                                         "name":  "Средний доспех",
                                                                         "url":  "/api/2024/proficiencies/medium-armor"
                                                                     },
                                                                     {
                                                                         "index":  "shields",
                                                                         "name":  "Щиты",
                                                                         "url":  "/api/2024/proficiencies/shields"
                                                                     },
                                                                     {
                                                                         "index":  "martial-weapons",
                                                                         "name":  "Воинское оружие",
                                                                         "url":  "/api/2024/proficiencies/martial-weapons"
                                                                     }
                                                                 ]
                                           },
                        "subclasses":  [
                                           {
                                               "index":  "oath-of-devotion",
                                               "name":  "Клятва Преданности",
                                               "url":  "/api/2024/subclasses/oath-of-devotion"
                                           }
                                       ],
                        "spellcasting":  {
                                             "level":  1,
                                             "spellcasting_ability":  {
                                                                          "index":  "cha",
                                                                          "name":  "CHA",
                                                                          "url":  "/api/2024/ability-scores/cha"
                                                                      },
                                             "info":  [
                                                          {
                                                              "name":  "Spell Slots",
                                                              "desc":  [
                                                                           "The Paladin Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Prepared Spells of Level 1+",
                                                              "desc":  [
                                                                           "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Paladin spells. Heroism and Searing Smite are recommended.",
                                                                           "The number of spells on your list increases as you gain Paladin levels, as shown in the Prepared Spells column of the Paladin Features table. Whenever that number increases, choose additional Paladin spells until the number of spells on your list matches the number in the Paladin Features table. The chosen spells must be of a level for which you have spell slots. For example, if you\u0027re a level 5 Paladin, your list of prepared spells can include six Paladin spells of level 1 or 2 in any combination.",
                                                                           "If another Paladin feature gives you spells that you always have prepared, those spells don\u0027t count against the number of spells you can prepare with this feature, but those spells otherwise count as Paladin spells for you."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Changing Your Prepared Spells",
                                                              "desc":  [
                                                                           "Whenever you finish a Long Rest, you can replace one spell on your list with another Paladin spell for which you have spell slots."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Ability",
                                                              "desc":  [
                                                                           "Charisma is your spellcasting ability for your Paladin spells."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Focus",
                                                              "desc":  [
                                                                           "You can use a Holy Symbol as a Spellcasting Focus for your Paladin spells."
                                                                       ]
                                                          }
                                                      ]
                                         },
                        "spells":  "/api/2024/classes/paladin/spells",
                        "url":  "/api/2024/classes/paladin",
                        "updated_at":  "2026-04-25T18:44:21.215Z"
                    },
                    {
                        "index":  "ranger",
                        "name":  "Следопыт",
                        "primary_ability":  {
                                                "desc":  "Ловкость и Мудрость",
                                                "ability_scores":  [
                                                                       {
                                                                           "index":  "dex",
                                                                           "name":  "ЛОВ",
                                                                           "url":  "/api/2024/ability-scores/dex"
                                                                       },
                                                                       {
                                                                           "index":  "wis",
                                                                           "name":  "МУД",
                                                                           "url":  "/api/2024/ability-scores/wis"
                                                                       }
                                                                   ]
                                            },
                        "hit_die":  10,
                        "proficiency_choices":  [
                                                    {
                                                        "choose":  3,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-animal-handling",
                                                                                                      "name":  "Уход за животными",
                                                                                                      "url":  "/api/2024/proficiencies/skill-animal-handling"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-athletics",
                                                                                                      "name":  "Атлетика",
                                                                                                      "url":  "/api/2024/proficiencies/skill-athletics"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-insight",
                                                                                                      "name":  "Проницательность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-investigation",
                                                                                                      "name":  "Расследование",
                                                                                                      "url":  "/api/2024/proficiencies/skill-investigation"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-nature",
                                                                                                      "name":  "Природа",
                                                                                                      "url":  "/api/2024/proficiencies/skill-nature"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-perception",
                                                                                                      "name":  "Восприятие",
                                                                                                      "url":  "/api/2024/proficiencies/skill-perception"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-stealth",
                                                                                                      "name":  "Скрытность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-stealth"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-survival",
                                                                                                      "name":  "Выживание",
                                                                                                      "url":  "/api/2024/proficiencies/skill-survival"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите 3: Уход за животными, Атлетика, Проницательность, Расследование, Природа, Восприятие, Скрытность или Выживание"
                                                    }
                                                ],
                        "proficiencies":  [
                                              {
                                                  "index":  "light-armor",
                                                  "name":  "Лёгкий доспех",
                                                  "url":  "/api/2024/proficiencies/light-armor"
                                              },
                                              {
                                                  "index":  "medium-armor",
                                                  "name":  "Средний доспех",
                                                  "url":  "/api/2024/proficiencies/medium-armor"
                                              },
                                              {
                                                  "index":  "shields",
                                                  "name":  "Щиты",
                                                  "url":  "/api/2024/proficiencies/shields"
                                              },
                                              {
                                                  "index":  "simple-weapons",
                                                  "name":  "Простое оружие",
                                                  "url":  "/api/2024/proficiencies/simple-weapons"
                                              },
                                              {
                                                  "index":  "martial-weapons",
                                                  "name":  "Воинское оружие",
                                                  "url":  "/api/2024/proficiencies/martial-weapons"
                                              },
                                              {
                                                  "index":  "saving-throw-dex",
                                                  "name":  "Спасбросок: ЛОВ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-dex"
                                              },
                                              {
                                                  "index":  "saving-throw-str",
                                                  "name":  "Спасбросок: СИЛ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-str"
                                              }
                                          ],
                        "saving_throws":  [
                                              {
                                                  "index":  "str",
                                                  "name":  "СИЛ",
                                                  "url":  "/api/2024/ability-scores/str"
                                              },
                                              {
                                                  "index":  "dex",
                                                  "name":  "ЛОВ",
                                                  "url":  "/api/2024/ability-scores/dex"
                                              }
                                          ],
                        "starting_equipment_options":  [
                                                           {
                                                               "choose":  1,
                                                               "type":  "equipment",
                                                               "from":  {
                                                                            "option_set_type":  "options_array",
                                                                            "options":  [
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "studded-leather-armor",
                                                                                                                             "name":  "Проклёпанный кожаный доспех",
                                                                                                                             "url":  "/api/2024/equipment/studded-leather-armor"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "scimitar",
                                                                                                                             "name":  "Скимитар",
                                                                                                                             "url":  "/api/2024/equipment/scimitar"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "shortsword",
                                                                                                                             "name":  "Короткий меч",
                                                                                                                             "url":  "/api/2024/equipment/shortsword"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "longbow",
                                                                                                                             "name":  "Длинный лук",
                                                                                                                             "url":  "/api/2024/equipment/longbow"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  20,
                                                                                                                  "of":  {
                                                                                                                             "index":  "arrows",
                                                                                                                             "name":  "Стрелы",
                                                                                                                             "url":  "/api/2024/equipment/arrows"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "quiver",
                                                                                                                             "name":  "Колчан",
                                                                                                                             "url":  "/api/2024/equipment/quiver"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "sprig-of-mistletoe",
                                                                                                                             "name":  "Веточка омелы",
                                                                                                                             "url":  "/api/2024/equipment/sprig-of-mistletoe"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "explorers-pack",
                                                                                                                             "name":  "Набор путешественника",
                                                                                                                             "url":  "/api/2024/equipment/explorers-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  7,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "money",
                                                                                                "count":  150,
                                                                                                "unit":  "зм"
                                                                                            }
                                                                                        ]
                                                                        },
                                                               "desc":  "(А) Проклёпанный кожаный доспех, Скимитар, Короткий меч, Длинный лук, 20 Стрел, Колчан, Друидический фокус (веточка омелы), Набор путешественника и 7 ЗМ; или (Б) 150 ЗМ"
                                                           }
                                                       ],
                        "class_levels":  "/api/2024/classes/ranger/levels",
                        "multi_classing":  {
                                               "prerequisites":  [
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "dex",
                                                                                               "name":  "ЛОВ",
                                                                                               "url":  "/api/2024/ability-scores/dex"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     },
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "wis",
                                                                                               "name":  "МУД",
                                                                                               "url":  "/api/2024/ability-scores/wis"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     }
                                                                 ],
                                               "proficiencies":  [
                                                                     {
                                                                         "index":  "light-armor",
                                                                         "name":  "Лёгкий доспех",
                                                                         "url":  "/api/2024/proficiencies/light-armor"
                                                                     },
                                                                     {
                                                                         "index":  "medium-armor",
                                                                         "name":  "Средний доспех",
                                                                         "url":  "/api/2024/proficiencies/medium-armor"
                                                                     },
                                                                     {
                                                                         "index":  "shields",
                                                                         "name":  "Щиты",
                                                                         "url":  "/api/2024/proficiencies/shields"
                                                                     },
                                                                     {
                                                                         "index":  "martial-weapons",
                                                                         "name":  "Воинское оружие",
                                                                         "url":  "/api/2024/proficiencies/martial-weapons"
                                                                     }
                                                                 ],
                                               "proficiency_choices":  [
                                                                           {
                                                                               "choose":  1,
                                                                               "type":  "proficiencies",
                                                                               "from":  {
                                                                                            "option_set_type":  "options_array",
                                                                                            "options":  [
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-animal-handling",
                                                                                                                             "name":  "Уход за животными",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-animal-handling"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-athletics",
                                                                                                                             "name":  "Атлетика",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-athletics"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-insight",
                                                                                                                             "name":  "Проницательность",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-investigation",
                                                                                                                             "name":  "Расследование",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-investigation"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-nature",
                                                                                                                             "name":  "Природа",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-nature"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-perception",
                                                                                                                             "name":  "Восприятие",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-perception"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-stealth",
                                                                                                                             "name":  "Скрытность",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-stealth"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-survival",
                                                                                                                             "name":  "Выживание",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-survival"
                                                                                                                         }
                                                                                                            }
                                                                                                        ]
                                                                                        }
                                                                           }
                                                                       ]
                                           },
                        "subclasses":  [
                                           {
                                               "index":  "hunter",
                                               "name":  "Охотник",
                                               "url":  "/api/2024/subclasses/hunter"
                                           }
                                       ],
                        "spellcasting":  {
                                             "level":  1,
                                             "spellcasting_ability":  {
                                                                          "index":  "wis",
                                                                          "name":  "WIS",
                                                                          "url":  "/api/2024/ability-scores/wis"
                                                                      },
                                             "info":  [
                                                          {
                                                              "name":  "Spell Slots",
                                                              "desc":  [
                                                                           "The Ranger Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Prepared Spells of Level 1+",
                                                              "desc":  [
                                                                           "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Ranger spells. Cure Wounds and Ensnaring Strike are recommended.",
                                                                           "The number of spells on your list increases as you gain Ranger levels, as shown in the Prepared Spells column of the Ranger Features table. Whenever that number increases, choose additional Ranger spells until the number of spells on your list matches the number in the Ranger Features table. The chosen spells must be of a level for which you have spell slots. For example, if you\u0027re a level 5 Ranger, your list of prepared spells can include six Ranger spells of level 1 or 2 in any combination.",
                                                                           "If another Ranger feature gives you spells that you always have prepared, those spells don\u0027t count against the number of spells you can prepare with this feature, but those spells otherwise count as Ranger spells for you."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Changing Your Prepared Spells",
                                                              "desc":  [
                                                                           "Whenever you finish a Long Rest, you can replace one spell on your list with another Ranger spell for which you have spell slots."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Ability",
                                                              "desc":  [
                                                                           "Wisdom is your spellcasting ability for your Ranger spells."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Focus",
                                                              "desc":  [
                                                                           "You can use a Druidic Focus as a Spellcasting Focus for your Ranger spells."
                                                                       ]
                                                          }
                                                      ]
                                         },
                        "spells":  "/api/2024/classes/ranger/spells",
                        "url":  "/api/2024/classes/ranger",
                        "updated_at":  "2026-04-25T18:44:21.215Z"
                    },
                    {
                        "index":  "rogue",
                        "name":  "Плут",
                        "primary_ability":  {
                                                "desc":  "Ловкость",
                                                "ability_scores":  [
                                                                       {
                                                                           "index":  "dex",
                                                                           "name":  "ЛОВ",
                                                                           "url":  "/api/2024/ability-scores/dex"
                                                                       }
                                                                   ]
                                            },
                        "hit_die":  8,
                        "proficiency_choices":  [
                                                    {
                                                        "choose":  4,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-acrobatics",
                                                                                                      "name":  "Акробатика",
                                                                                                      "url":  "/api/2024/proficiencies/skill-acrobatics"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-athletics",
                                                                                                      "name":  "Атлетика",
                                                                                                      "url":  "/api/2024/proficiencies/skill-athletics"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-deception",
                                                                                                      "name":  "Обман",
                                                                                                      "url":  "/api/2024/proficiencies/skill-deception"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-insight",
                                                                                                      "name":  "Проницательность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-intimidation",
                                                                                                      "name":  "Запугивание",
                                                                                                      "url":  "/api/2024/proficiencies/skill-intimidation"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-investigation",
                                                                                                      "name":  "Расследование",
                                                                                                      "url":  "/api/2024/proficiencies/skill-investigation"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-perception",
                                                                                                      "name":  "Восприятие",
                                                                                                      "url":  "/api/2024/proficiencies/skill-perception"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-performance",
                                                                                                      "name":  "Выступление",
                                                                                                      "url":  "/api/2024/proficiencies/skill-performance"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-persuasion",
                                                                                                      "name":  "Убеждение",
                                                                                                      "url":  "/api/2024/proficiencies/skill-persuasion"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-sleight-of-hand",
                                                                                                      "name":  "Ловкость рук",
                                                                                                      "url":  "/api/2024/proficiencies/skill-sleight-of-hand"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-stealth",
                                                                                                      "name":  "Скрытность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-stealth"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите 4: Акробатика, Атлетика, Обман, Проницательность, Запугивание, Расследование, Восприятие, Выступление, Убеждение, Ловкость рук, Скрытность"
                                                    }
                                                ],
                        "proficiencies":  [
                                              {
                                                  "index":  "light-armor",
                                                  "name":  "Лёгкий доспех",
                                                  "url":  "/api/2024/proficiencies/light-armor"
                                              },
                                              {
                                                  "index":  "simple-weapons",
                                                  "name":  "Простое оружие",
                                                  "url":  "/api/2024/proficiencies/simple-weapons"
                                              },
                                              {
                                                  "index":  "longswords",
                                                  "name":  "Длинные мечи",
                                                  "url":  "/api/2024/proficiencies/longswords"
                                              },
                                              {
                                                  "index":  "rapiers",
                                                  "name":  "Рапиры",
                                                  "url":  "/api/2024/proficiencies/rapiers"
                                              },
                                              {
                                                  "index":  "scimitars",
                                                  "name":  "Скимитары",
                                                  "url":  "/api/2024/proficiencies/scimitars"
                                              },
                                              {
                                                  "index":  "shortswords",
                                                  "name":  "Короткие мечи",
                                                  "url":  "/api/2024/proficiencies/shortswords"
                                              },
                                              {
                                                  "index":  "whips",
                                                  "name":  "Кнуты",
                                                  "url":  "/api/2024/proficiencies/whips"
                                              },
                                              {
                                                  "index":  "hand-crossbows",
                                                  "name":  "Ручные арбалеты",
                                                  "url":  "/api/2024/proficiencies/hand-crossbows"
                                              },
                                              {
                                                  "index":  "tool-thieves-tools",
                                                  "name":  "Инструменты: Воровские инструменты",
                                                  "url":  "/api/2024/proficiencies/tool-thieves-tools"
                                              },
                                              {
                                                  "index":  "saving-throw-dex",
                                                  "name":  "Спасбросок: ЛОВ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-dex"
                                              },
                                              {
                                                  "index":  "saving-throw-int",
                                                  "name":  "Спасбросок: ИНТ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-int"
                                              }
                                          ],
                        "saving_throws":  [
                                              {
                                                  "index":  "dex",
                                                  "name":  "ЛОВ",
                                                  "url":  "/api/2024/ability-scores/dex"
                                              },
                                              {
                                                  "index":  "int",
                                                  "name":  "ИНТ",
                                                  "url":  "/api/2024/ability-scores/int"
                                              }
                                          ],
                        "starting_equipment_options":  [
                                                           {
                                                               "choose":  1,
                                                               "type":  "equipment",
                                                               "from":  {
                                                                            "option_set_type":  "options_array",
                                                                            "options":  [
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "leather-armor",
                                                                                                                             "name":  "Кожаный доспех",
                                                                                                                             "url":  "/api/2024/equipment/leather-armor"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  2,
                                                                                                                  "of":  {
                                                                                                                             "index":  "dagger",
                                                                                                                             "name":  "Кинжал",
                                                                                                                             "url":  "/api/2024/equipment/dagger"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "shortsword",
                                                                                                                             "name":  "Короткий меч",
                                                                                                                             "url":  "/api/2024/equipment/shortsword"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "shortbow",
                                                                                                                             "name":  "Короткий лук",
                                                                                                                             "url":  "/api/2024/equipment/shortbow"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  20,
                                                                                                                  "of":  {
                                                                                                                             "index":  "arrows",
                                                                                                                             "name":  "Стрелы",
                                                                                                                             "url":  "/api/2024/equipment/arrows"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "quiver",
                                                                                                                             "name":  "Колчан",
                                                                                                                             "url":  "/api/2024/equipment/quiver"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "thieves-tools",
                                                                                                                             "name":  "Воровские инструменты",
                                                                                                                             "url":  "/api/2024/equipment/thieves-tools"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "burglars-pack",
                                                                                                                             "name":  "Набор взломщика",
                                                                                                                             "url":  "/api/2024/equipment/burglars-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  8,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "money",
                                                                                                "count":  100,
                                                                                                "unit":  "зм"
                                                                                            }
                                                                                        ]
                                                                        },
                                                               "desc":  "(А) Кожаный доспех, 2 Кинжала, Короткий меч, Короткий лук, 20 Стрел, Колчан, Воровские инструменты, Набор взломщика и 8 ЗМ; (Б) 100 ЗМ"
                                                           }
                                                       ],
                        "class_levels":  "/api/2024/classes/rogue/levels",
                        "multi_classing":  {
                                               "prerequisites":  [
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "dex",
                                                                                               "name":  "ЛОВ",
                                                                                               "url":  "/api/2024/ability-scores/dex"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     }
                                                                 ],
                                               "proficiencies":  [
                                                                     {
                                                                         "index":  "light-armor",
                                                                         "name":  "Лёгкий доспех",
                                                                         "url":  "/api/2024/proficiencies/light-armor"
                                                                     },
                                                                     {
                                                                         "index":  "tool-thieves-tools",
                                                                         "name":  "Инструменты: Воровские инструменты",
                                                                         "url":  "/api/2024/proficiencies/tool-thieves-tools"
                                                                     }
                                                                 ],
                                               "proficiency_choices":  [
                                                                           {
                                                                               "choose":  1,
                                                                               "type":  "proficiencies",
                                                                               "from":  {
                                                                                            "option_set_type":  "options_array",
                                                                                            "options":  [
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-acrobatics",
                                                                                                                             "name":  "Акробатика",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-acrobatics"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-athletics",
                                                                                                                             "name":  "Атлетика",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-athletics"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-deception",
                                                                                                                             "name":  "Обман",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-deception"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-insight",
                                                                                                                             "name":  "Проницательность",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-intimidation",
                                                                                                                             "name":  "Запугивание",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-intimidation"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-investigation",
                                                                                                                             "name":  "Расследование",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-investigation"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-perception",
                                                                                                                             "name":  "Восприятие",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-perception"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-performance",
                                                                                                                             "name":  "Выступление",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-performance"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-persuasion",
                                                                                                                             "name":  "Убеждение",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-persuasion"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-sleight-of-hand",
                                                                                                                             "name":  "Ловкость рук",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-sleight-of-hand"
                                                                                                                         }
                                                                                                            },
                                                                                                            {
                                                                                                                "option_type":  "reference",
                                                                                                                "item":  {
                                                                                                                             "index":  "skill-stealth",
                                                                                                                             "name":  "Скрытность",
                                                                                                                             "url":  "/api/2024/proficiencies/skill-stealth"
                                                                                                                         }
                                                                                                            }
                                                                                                        ]
                                                                                        }
                                                                           }
                                                                       ]
                                           },
                        "subclasses":  [
                                           {
                                               "index":  "thief",
                                               "name":  "Вор",
                                               "url":  "/api/2024/subclasses/thief"
                                           }
                                       ],
                        "url":  "/api/2024/classes/rogue",
                        "updated_at":  "2026-11-18T19:27:20.866Z"
                    },
                    {
                        "index":  "sorcerer",
                        "name":  "Чародей",
                        "primary_ability":  {
                                                "desc":  "Харизма",
                                                "ability_scores":  [
                                                                       {
                                                                           "index":  "cha",
                                                                           "name":  "ХАР",
                                                                           "url":  "/api/2024/ability-scores/cha"
                                                                       }
                                                                   ]
                                            },
                        "hit_die":  6,
                        "proficiency_choices":  [
                                                    {
                                                        "choose":  2,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-arcana",
                                                                                                      "name":  "Магия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-arcana"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-deception",
                                                                                                      "name":  "Обман",
                                                                                                      "url":  "/api/2024/proficiencies/skill-deception"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-insight",
                                                                                                      "name":  "Проницательность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-intimidation",
                                                                                                      "name":  "Запугивание",
                                                                                                      "url":  "/api/2024/proficiencies/skill-intimidation"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-persuasion",
                                                                                                      "name":  "Убеждение",
                                                                                                      "url":  "/api/2024/proficiencies/skill-persuasion"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-religion",
                                                                                                      "name":  "Религия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-religion"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите 2: Магия, Обман, Проницательность, Запугивание, Убеждение или Религия"
                                                    }
                                                ],
                        "proficiencies":  [
                                              {
                                                  "index":  "simple-weapons",
                                                  "name":  "Простое оружие",
                                                  "url":  "/api/2024/proficiencies/simple-weapons"
                                              },
                                              {
                                                  "index":  "saving-throw-con",
                                                  "name":  "Спасбросок: ТЕЛ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-con"
                                              },
                                              {
                                                  "index":  "saving-throw-cha",
                                                  "name":  "Спасбросок: ХАР",
                                                  "url":  "/api/2024/proficiencies/saving-throw-cha"
                                              }
                                          ],
                        "saving_throws":  [
                                              {
                                                  "index":  "con",
                                                  "name":  "ТЕЛ",
                                                  "url":  "/api/2024/ability-scores/con"
                                              },
                                              {
                                                  "index":  "cha",
                                                  "name":  "ХАР",
                                                  "url":  "/api/2024/ability-scores/cha"
                                              }
                                          ],
                        "starting_equipment_options":  [
                                                           {
                                                               "choose":  1,
                                                               "type":  "equipment",
                                                               "from":  {
                                                                            "option_set_type":  "options_array",
                                                                            "options":  [
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "spear",
                                                                                                                             "name":  "Копьё",
                                                                                                                             "url":  "/api/2024/equipment/spear"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  2,
                                                                                                                  "of":  {
                                                                                                                             "index":  "dagger",
                                                                                                                             "name":  "Кинжал",
                                                                                                                             "url":  "/api/2024/equipment/dagger"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "crystal",
                                                                                                                             "name":  "Кристалл",
                                                                                                                             "url":  "/api/2024/equipment/crystal"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "dungeoneer-pack",
                                                                                                                             "name":  "Набор исследователя подземелий",
                                                                                                                             "url":  "/api/2024/equipment/dungeoneer-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  28,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "money",
                                                                                                "count":  50,
                                                                                                "unit":  "зм"
                                                                                            }
                                                                                        ]
                                                                        },
                                                               "desc":  "(А) Копьё, 2 Кинжала, Магический фокус (кристалл), Набор исследователя подземелий и 28 ЗМ; или (Б) 50 ЗМ"
                                                           }
                                                       ],
                        "class_levels":  "/api/2024/classes/sorcerer/levels",
                        "multi_classing":  {
                                               "prerequisites":  [
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "cha",
                                                                                               "name":  "ХАР",
                                                                                               "url":  "/api/2024/ability-scores/cha"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     }
                                                                 ],
                                               "proficiencies":  [

                                                                 ]
                                           },
                        "subclasses":  [
                                           {
                                               "index":  "draconic-sorcery",
                                               "name":  "Драконья магия",
                                               "url":  "/api/2024/subclasses/draconic-sorcery"
                                           }
                                       ],
                        "spellcasting":  {
                                             "level":  1,
                                             "spellcasting_ability":  {
                                                                          "index":  "cha",
                                                                          "name":  "CHA",
                                                                          "url":  "/api/2024/ability-scores/cha"
                                                                      },
                                             "info":  [
                                                          {
                                                              "name":  "Cantrips",
                                                              "desc":  [
                                                                           "You know four Sorcerer cantrips of your choice. Light, Prestidigitation, Shocking Grasp, and Sorcerous Burst are recommended. Whenever you gain a Sorcerer level, you can replace one of your cantrips from this feature with another Sorcerer cantrip of your choice.",
                                                                           "When you reach Sorcerer levels 4 and 10, you learn another Sorcerer cantrip of your choice, as shown in the Cantrips column of the Sorcerer Features table."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spell Slots",
                                                              "desc":  [
                                                                           "The Sorcerer Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended spell slots when you finish a Long Rest."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Prepared Spells of Level 1+",
                                                              "desc":  [
                                                                           "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Sorcerer spells. Burning Hands and Detect Magic are recommended.",
                                                                           "The number of spells on your list increases as you gain Sorcerer levels, as shown in the Prepared Spells column of the Sorcerer Features table. Whenever that number increases, choose additional Sorcerer spells until the number of spells on your list matches the number in the Sorcerer Features table. The chosen spells must be of a level for which you have spell slots. For example, if you\u0027re a level 3 Sorcerer, your list of prepared spells can include six spells of level 1 or 2 in any combination.",
                                                                           "If another Sorcerer feature gives you spells that you always have prepared, those spells don\u0027t count against the number of spells you can prepare with this feature, but those spells otherwise count as Sorcerer spells for you."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Changing Your Prepared Spells",
                                                              "desc":  [
                                                                           "Whenever you gain a Sorcerer level, you can replace one spell on your list with another Sorcerer spell for which you have spell slots."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Ability",
                                                              "desc":  [
                                                                           "Charisma is your spellcasting ability for your Sorcerer spells."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Focus",
                                                              "desc":  [
                                                                           "You can use an Arcane Focus as a Spellcasting Focus for your Sorcerer spells."
                                                                       ]
                                                          }
                                                      ]
                                         },
                        "spells":  "/api/2024/classes/sorcerer/spells",
                        "url":  "/api/2024/classes/sorcerer",
                        "updated_at":  "2026-10-15T22:43:05.954Z"
                    },
                    {
                        "index":  "warlock",
                        "name":  "Колдун",
                        "primary_ability":  {
                                                "desc":  "Харизма",
                                                "ability_scores":  [
                                                                       {
                                                                           "index":  "cha",
                                                                           "name":  "ХАР",
                                                                           "url":  "/api/2024/ability-scores/cha"
                                                                       }
                                                                   ]
                                            },
                        "hit_die":  8,
                        "proficiency_choices":  [
                                                    {
                                                        "choose":  2,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-arcana",
                                                                                                      "name":  "Магия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-arcana"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-deception",
                                                                                                      "name":  "Обман",
                                                                                                      "url":  "/api/2024/proficiencies/skill-deception"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-history",
                                                                                                      "name":  "История",
                                                                                                      "url":  "/api/2024/proficiencies/skill-history"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-intimidation",
                                                                                                      "name":  "Запугивание",
                                                                                                      "url":  "/api/2024/proficiencies/skill-intimidation"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-investigation",
                                                                                                      "name":  "Расследование",
                                                                                                      "url":  "/api/2024/proficiencies/skill-investigation"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-nature",
                                                                                                      "name":  "Природа",
                                                                                                      "url":  "/api/2024/proficiencies/skill-nature"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-religion",
                                                                                                      "name":  "Религия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-religion"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите 2: Магия, Обман, История, Запугивание, Расследование, Природа или Религия"
                                                    }
                                                ],
                        "proficiencies":  [
                                              {
                                                  "index":  "light-armor",
                                                  "name":  "Лёгкий доспех",
                                                  "url":  "/api/2024/proficiencies/light-armor"
                                              },
                                              {
                                                  "index":  "simple-weapons",
                                                  "name":  "Простое оружие",
                                                  "url":  "/api/2024/proficiencies/simple-weapons"
                                              },
                                              {
                                                  "index":  "saving-throw-wis",
                                                  "name":  "Спасбросок: МУД",
                                                  "url":  "/api/2024/proficiencies/saving-throw-wis"
                                              },
                                              {
                                                  "index":  "saving-throw-cha",
                                                  "name":  "Спасбросок: ХАР",
                                                  "url":  "/api/2024/proficiencies/saving-throw-cha"
                                              }
                                          ],
                        "saving_throws":  [
                                              {
                                                  "index":  "wis",
                                                  "name":  "МУД",
                                                  "url":  "/api/2024/ability-scores/wis"
                                              },
                                              {
                                                  "index":  "cha",
                                                  "name":  "ХАР",
                                                  "url":  "/api/2024/ability-scores/cha"
                                              }
                                          ],
                        "starting_equipment_options":  [
                                                           {
                                                               "choose":  1,
                                                               "type":  "equipment",
                                                               "from":  {
                                                                            "option_set_type":  "options_array",
                                                                            "options":  [
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "leather-armor",
                                                                                                                             "name":  "Кожаный доспех",
                                                                                                                             "url":  "/api/2024/equipment/leather-armor"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "sickle",
                                                                                                                             "name":  "Серп",
                                                                                                                             "url":  "/api/2024/equipment/sickle"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  2,
                                                                                                                  "of":  {
                                                                                                                             "index":  "dagger",
                                                                                                                             "name":  "Кинжал",
                                                                                                                             "url":  "/api/2024/equipment/dagger"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "orb",
                                                                                                                             "name":  "Сфера",
                                                                                                                             "url":  "/api/2024/equipment/orb"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "book",
                                                                                                                             "name":  "Книга",
                                                                                                                             "url":  "/api/2024/equipment/book"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "scholars-pack",
                                                                                                                             "name":  "Набор учёного",
                                                                                                                             "url":  "/api/2024/equipment/scholars-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  15,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "money",
                                                                                                "count":  100,
                                                                                                "unit":  "зм"
                                                                                            }
                                                                                        ]
                                                                        },
                                                               "desc":  "(А) Кожаный доспех, Серп, 2 Кинжала, Магический фокус (сфера), Книга, Набор учёного и 15 ЗМ; или (Б) 100 ЗМ"
                                                           }
                                                       ],
                        "class_levels":  "/api/2024/classes/warlock/levels",
                        "multi_classing":  {
                                               "prerequisites":  [
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "cha",
                                                                                               "name":  "ХАР",
                                                                                               "url":  "/api/2024/ability-scores/cha"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     }
                                                                 ],
                                               "proficiencies":  [
                                                                     {
                                                                         "index":  "light-armor",
                                                                         "name":  "Лёгкий доспех",
                                                                         "url":  "/api/2024/proficiencies/light-armor"
                                                                     }
                                                                 ]
                                           },
                        "subclasses":  [
                                           {
                                               "index":  "fiend-patron",
                                               "name":  "Покровитель-бес",
                                               "url":  "/api/2024/subclasses/fiend-patron"
                                           }
                                       ],
                        "spellcasting":  {
                                             "level":  1,
                                             "spellcasting_ability":  {
                                                                          "index":  "cha",
                                                                          "name":  "CHA",
                                                                          "url":  "/api/2024/ability-scores/cha"
                                                                      },
                                             "info":  [
                                                          {
                                                              "name":  "Cantrips",
                                                              "desc":  [
                                                                           "You know two Warlock cantrips of your. Eldritch Blast and Prestidigitation are recommended. Whenever you gain a Warlock level, you can replace one of your cantrips from this feature with another Warlock cantrip of your choice.",
                                                                           "When you reach Warlock levels 4 and 10, you learn another Warlock cantrip of your choice, as shown in the Cantrips column of the Warlock Features table."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spell Slots",
                                                              "desc":  [
                                                                           "The Warlock table shows how many spell slots you have to cast your Warlock spells of levels 1-5. The table also shows what the level of those slots are, all of which are the same level. You regain all expended Pact Magic spell slots when you finish a Short or Long Rest.",
                                                                           "For example, when you\u0027re a level 5 Warlock, you have two level 3 spell slots. To cast the level 1 spell Charm Person, you must spend one of those slots, and you cast it as a level 3 spell."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Prepared Spells of Level 1+",
                                                              "desc":  [
                                                                           "You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Warlock spells. Charm Person and Hex are recommended.",
                                                                           "The number of spells on your list increases as you gain Warlock levels, as shown in the Prepared Spells column of the Warlock Features table. Whenever that number increases, choose additional Warlock spells until the number of spells on your list matches the number on the table. The chosen spells must be of a level no higher than what\u0027s shown in the table\u0027s Slot Level column for your level. When you reach level 6, for example, you learn a new Warlock spell, which can be of levels 1-3.",
                                                                           "If another Warlock feature gives you spells that you always have prepared, those spells don\u0027t count against the number of spells you can prepare with this feature, but those spells otherwise count as Warlock spells for you."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Changing Your Prepared Spells",
                                                              "desc":  [
                                                                           "Whenever you gain a Warlock level, you can replace one spell on your list with another Warlock spell of an eligible level."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Ability",
                                                              "desc":  [
                                                                           "Charisma is your spellcasting ability for your Warlock spells."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Focus",
                                                              "desc":  [
                                                                           "You can use an Arcane Focus as a Spellcasting Focus for your Warlock spells."
                                                                       ]
                                                          }
                                                      ]
                                         },
                        "spells":  "/api/2024/classes/warlock/spells",
                        "url":  "/api/2024/classes/warlock",
                        "updated_at":  "2026-04-25T18:44:21.215Z"
                    },
                    {
                        "index":  "wizard",
                        "name":  "Волшебник",
                        "primary_ability":  {
                                                "desc":  "Интеллект",
                                                "ability_scores":  [
                                                                       {
                                                                           "index":  "int",
                                                                           "name":  "ИНТ",
                                                                           "url":  "/api/2024/ability-scores/int"
                                                                       }
                                                                   ]
                                            },
                        "hit_die":  6,
                        "proficiency_choices":  [
                                                    {
                                                        "choose":  2,
                                                        "type":  "proficiencies",
                                                        "from":  {
                                                                     "option_set_type":  "options_array",
                                                                     "options":  [
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-arcana",
                                                                                                      "name":  "Магия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-arcana"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-history",
                                                                                                      "name":  "История",
                                                                                                      "url":  "/api/2024/proficiencies/skill-history"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-insight",
                                                                                                      "name":  "Проницательность",
                                                                                                      "url":  "/api/2024/proficiencies/skill-insight"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-investigation",
                                                                                                      "name":  "Расследование",
                                                                                                      "url":  "/api/2024/proficiencies/skill-investigation"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-medicine",
                                                                                                      "name":  "Медицина",
                                                                                                      "url":  "/api/2024/proficiencies/skill-medicine"
                                                                                                  }
                                                                                     },
                                                                                     {
                                                                                         "option_type":  "reference",
                                                                                         "item":  {
                                                                                                      "index":  "skill-religion",
                                                                                                      "name":  "Религия",
                                                                                                      "url":  "/api/2024/proficiencies/skill-religion"
                                                                                                  }
                                                                                     }
                                                                                 ]
                                                                 },
                                                        "desc":  "Выберите 2: Магия, История, Проницательность, Расследование, Медицина или Религия"
                                                    }
                                                ],
                        "proficiencies":  [
                                              {
                                                  "index":  "simple-weapons",
                                                  "name":  "Простое оружие",
                                                  "url":  "/api/2024/proficiencies/simple-weapons"
                                              },
                                              {
                                                  "index":  "saving-throw-int",
                                                  "name":  "Спасбросок: ИНТ",
                                                  "url":  "/api/2024/proficiencies/saving-throw-int"
                                              },
                                              {
                                                  "index":  "saving-throw-wis",
                                                  "name":  "Спасбросок: МУД",
                                                  "url":  "/api/2024/proficiencies/saving-throw-wis"
                                              }
                                          ],
                        "saving_throws":  [
                                              {
                                                  "index":  "int",
                                                  "name":  "ИНТ",
                                                  "url":  "/api/2024/ability-scores/int"
                                              },
                                              {
                                                  "index":  "wis",
                                                  "name":  "МУД",
                                                  "url":  "/api/2024/ability-scores/wis"
                                              }
                                          ],
                        "starting_equipment_options":  [
                                                           {
                                                               "choose":  1,
                                                               "type":  "equipment",
                                                               "from":  {
                                                                            "option_set_type":  "options_array",
                                                                            "options":  [
                                                                                            {
                                                                                                "option_type":  "multiple",
                                                                                                "items":  [
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  2,
                                                                                                                  "of":  {
                                                                                                                             "index":  "dagger",
                                                                                                                             "name":  "Кинжал",
                                                                                                                             "url":  "/api/2024/equipment/dagger"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "quarterstaff",
                                                                                                                             "name":  "Боевой посох",
                                                                                                                             "url":  "/api/2024/equipment/quarterstaff"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "robe",
                                                                                                                             "name":  "Мантия",
                                                                                                                             "url":  "/api/2024/equipment/robe"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "spellbook",
                                                                                                                             "name":  "Книга заклинаний",
                                                                                                                             "url":  "/api/2024/equipment/spellbook"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "counted_reference",
                                                                                                                  "count":  1,
                                                                                                                  "of":  {
                                                                                                                             "index":  "scholars-pack",
                                                                                                                             "name":  "Набор учёного",
                                                                                                                             "url":  "/api/2024/equipment/scholars-pack"
                                                                                                                         }
                                                                                                              },
                                                                                                              {
                                                                                                                  "option_type":  "money",
                                                                                                                  "count":  5,
                                                                                                                  "unit":  "зм"
                                                                                                              }
                                                                                                          ]
                                                                                            },
                                                                                            {
                                                                                                "option_type":  "money",
                                                                                                "count":  55,
                                                                                                "unit":  "зм"
                                                                                            }
                                                                                        ]
                                                                        },
                                                               "desc":  "(А) 2 Кинжала, Магический фокус (Боевой посох), Мантия, Книга заклинаний, Набор учёного и 5 ЗМ; или (Б) 55 ЗМ"
                                                           }
                                                       ],
                        "class_levels":  "/api/2024/classes/wizard/levels",
                        "multi_classing":  {
                                               "prerequisites":  [
                                                                     {
                                                                         "ability_score":  {
                                                                                               "index":  "int",
                                                                                               "name":  "ИНТ",
                                                                                               "url":  "/api/2024/ability-scores/int"
                                                                                           },
                                                                         "minimum_score":  13
                                                                     }
                                                                 ],
                                               "proficiencies":  [

                                                                 ]
                                           },
                        "subclasses":  [
                                           {
                                               "index":  "evoker",
                                               "name":  "Вызыватель",
                                               "url":  "/api/2024/subclasses/evoker"
                                           }
                                       ],
                        "spellcasting":  {
                                             "level":  1,
                                             "spellcasting_ability":  {
                                                                          "index":  "int",
                                                                          "name":  "INT",
                                                                          "url":  "/api/2024/ability-scores/int"
                                                                      },
                                             "info":  [
                                                          {
                                                              "name":  "Cantrips",
                                                              "desc":  [
                                                                           "You know three Wizard cantrips of your choice. Light, Mage Hand, and Ray of Frost are recommended. Whenever you finish a Long Rest, you can replace one of your cantrips from this feature with another Wizard cantrip of your choice.",
                                                                           "When you reach Wizard levels 4 and 10, you learn another Wizard cantrip of your choice, as shown in the Cantrips column of the Wizard Features table."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spell Slots",
                                                              "desc":  [
                                                                           "The Wizard Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Prepared Spells of Level 1+",
                                                              "desc":  [
                                                                           "You prepare the list of level 1+ spells that are available for you to cast with this feature. To do so, choose two level four spells from your spellbook. The chosen spells must be of a level for which you have spell slots.",
                                                                           "The number of spells on your list increases as you gain Wizard levels, as shown in the Prepared Spells column of the Wizard Features table. Whenever that number increases, choose additional Wizard spells until the number of spells on your list matches the number in the table. The chosen spells must be of a level for which you have spell slots. For example, if you\u0027re a level 3 Wizard, your list of prepared spells can include six spells of levels 1 and 2 in any combination, chosen from your spellbook.",
                                                                           "If another Wizard feature gives you spells that you always have prepared, those spells don\u0027t count against the number of spells you can prepare with this feature, but those spells otherwise count as Wizard spells for you."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Changing Your Prepared Spells",
                                                              "desc":  [
                                                                           "Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells there with spells from your spellbook."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Ability",
                                                              "desc":  [
                                                                           "Intelligence is your spellcasting ability for your Wizard spells."
                                                                       ]
                                                          },
                                                          {
                                                              "name":  "Spellcasting Focus",
                                                              "desc":  [
                                                                           "You can use an Arcane Focus as a Spellcasting Focus for your Wizard spells."
                                                                       ]
                                                          }
                                                      ]
                                         },
                        "spells":  "/api/2024/classes/wizard/spells",
                        "url":  "/api/2024/classes/wizard",
                        "updated_at":  "2026-11-18T19:27:20.866Z"
                    }
                ],
    "species":  [
                    {
                        "index":  "dragonborn",
                        "url":  "/api/2024/species/dragonborn",
                        "name":  "Драконорождённый",
                        "type":  "Гуманоид",
                        "size":  "Средний",
                        "speed":  30,
                        "subspecies":  [
                                           {
                                               "index":  "draconic-ancestor-black",
                                               "url":  "/api/2024/subspecies/draconic-ancestor-black",
                                               "name":  "Драконий предок: Чёрный"
                                           },
                                           {
                                               "index":  "draconic-ancestor-blue",
                                               "url":  "/api/2024/subspecies/draconic-ancestor-blue",
                                               "name":  "Драконий предок: Синий"
                                           },
                                           {
                                               "index":  "draconic-ancestor-brass",
                                               "url":  "/api/2024/subspecies/draconic-ancestor-brass",
                                               "name":  "Драконий предок: Латунный"
                                           },
                                           {
                                               "index":  "draconic-ancestor-bronze",
                                               "url":  "/api/2024/subspecies/draconic-ancestor-bronze",
                                               "name":  "Драконий предок: Бронзовый"
                                           },
                                           {
                                               "index":  "draconic-ancestor-copper",
                                               "url":  "/api/2024/subspecies/draconic-ancestor-copper",
                                               "name":  "Драконий предок: Медный"
                                           },
                                           {
                                               "index":  "draconic-ancestor-gold",
                                               "url":  "/api/2024/subspecies/draconic-ancestor-gold",
                                               "name":  "Драконий предок: Золотой"
                                           },
                                           {
                                               "index":  "draconic-ancestor-green",
                                               "url":  "/api/2024/subspecies/draconic-ancestor-green",
                                               "name":  "Драконий предок: Зелёный"
                                           },
                                           {
                                               "index":  "draconic-ancestor-red",
                                               "url":  "/api/2024/subspecies/draconic-ancestor-red",
                                               "name":  "Драконий предок: Красный"
                                           },
                                           {
                                               "index":  "draconic-ancestor-silver",
                                               "url":  "/api/2024/subspecies/draconic-ancestor-silver",
                                               "name":  "Драконий предок: Серебряный"
                                           },
                                           {
                                               "index":  "draconic-ancestor-white",
                                               "url":  "/api/2024/subspecies/draconic-ancestor-white",
                                               "name":  "Драконий предок: Белый"
                                           }
                                       ],
                        "traits":  [
                                       {
                                           "index":  "darkvision-60",
                                           "url":  "/api/2024/traits/darkvision-60",
                                           "name":  "Тёмное зрение (60 футов)"
                                       },
                                       {
                                           "index":  "draconic-flight",
                                           "url":  "/api/2024/traits/draconic-flight",
                                           "name":  "Драконий полёт"
                                       }
                                   ],
                        "updated_at":  "2026-11-18T19:27:21.583Z"
                    },
                    {
                        "index":  "dwarf",
                        "url":  "/api/2024/species/dwarf",
                        "name":  "Дварф",
                        "type":  "Гуманоид",
                        "size":  "Средний",
                        "speed":  30,
                        "traits":  [
                                       {
                                           "index":  "darkvision-120",
                                           "url":  "/api/2024/traits/darkvision-120",
                                           "name":  "Тёмное зрение (120 футов)"
                                       },
                                       {
                                           "index":  "dwarven-resilience",
                                           "url":  "/api/2024/traits/dwarven-resilience",
                                           "name":  "Дварфийская стойкость"
                                       },
                                       {
                                           "index":  "dwarven-toughness",
                                           "url":  "/api/2024/traits/dwarven-toughness",
                                           "name":  "Дварфийская живучесть"
                                       },
                                       {
                                           "index":  "stonecunning",
                                           "url":  "/api/2024/traits/stonecunning",
                                           "name":  "Знание камня"
                                       }
                                   ],
                        "updated_at":  "2026-04-23T07:06:28.509Z",
                        "subspecies":  [

                                       ]
                    },
                    {
                        "index":  "elf",
                        "url":  "/api/2024/species/elf",
                        "name":  "Эльф",
                        "type":  "Гуманоид",
                        "size":  "Средний",
                        "speed":  30,
                        "traits":  [
                                       {
                                           "index":  "darkvision-60",
                                           "url":  "/api/2024/traits/darkvision-60",
                                           "name":  "Тёмное зрение (60 футов)"
                                       },
                                       {
                                           "index":  "elven-lineage",
                                           "url":  "/api/2024/traits/elven-lineage",
                                           "name":  "Эльфийский род"
                                       },
                                       {
                                           "index":  "fey-ancestry",
                                           "url":  "/api/2024/traits/fey-ancestry",
                                           "name":  "Наследие фей"
                                       },
                                       {
                                           "index":  "keen-senses",
                                           "url":  "/api/2024/traits/keen-senses",
                                           "name":  "Обострённые чувства"
                                       },
                                       {
                                           "index":  "trance",
                                           "url":  "/api/2024/traits/trance",
                                           "name":  "Транс"
                                       }
                                   ],
                        "subspecies":  [
                                           {
                                               "index":  "elven-lineage-drow",
                                               "url":  "/api/2024/subspecies/elven-lineage-drow",
                                               "name":  "Эльфийский род: Дроу"
                                           },
                                           {
                                               "index":  "elven-lineage-high-elf",
                                               "url":  "/api/2024/subspecies/elven-lineage-high-elf",
                                               "name":  "Эльфийский род: Высший эльф"
                                           },
                                           {
                                               "index":  "elven-lineage-wood-elf",
                                               "url":  "/api/2024/subspecies/elven-lineage-wood-elf",
                                               "name":  "Эльфийский род: Лесной эльф"
                                           }
                                       ],
                        "updated_at":  "2026-04-23T07:06:28.509Z"
                    },
                    {
                        "index":  "gnome",
                        "url":  "/api/2024/species/gnome",
                        "name":  "Гном",
                        "type":  "Гуманоид",
                        "size":  "Маленький",
                        "speed":  30,
                        "traits":  [
                                       {
                                           "index":  "darkvision-60",
                                           "url":  "/api/2024/traits/darkvision-60",
                                           "name":  "Тёмное зрение (60 футов)"
                                       },
                                       {
                                           "index":  "gnomish-cunning",
                                           "url":  "/api/2024/traits/gnomish-cunning",
                                           "name":  "Гномья хитрость"
                                       },
                                       {
                                           "index":  "gnomish-lineage",
                                           "url":  "/api/2024/traits/gnomish-lineage",
                                           "name":  "Гномий род"
                                       }
                                   ],
                        "subspecies":  [
                                           {
                                               "index":  "gnomish-lineage-forest-gnome",
                                               "url":  "/api/2024/subspecies/gnomish-lineage-forest-gnome",
                                               "name":  "Гномий род: Лесной гном"
                                           },
                                           {
                                               "index":  "gnomish-lineage-rock-gnome",
                                               "url":  "/api/2024/subspecies/gnomish-lineage-rock-gnome",
                                               "name":  "Гномий род: Скальный гном"
                                           }
                                       ],
                        "updated_at":  "2026-04-23T07:06:28.509Z"
                    },
                    {
                        "index":  "goliath",
                        "url":  "/api/2024/species/goliath",
                        "name":  "Голиаф",
                        "type":  "Гуманоид",
                        "size":  "Средний",
                        "speed":  35,
                        "traits":  [
                                       {
                                           "index":  "giant-ancestry",
                                           "url":  "/api/2024/traits/giant-ancestry",
                                           "name":  "Наследие великанов"
                                       },
                                       {
                                           "index":  "large-form",
                                           "url":  "/api/2024/traits/large-form",
                                           "name":  "Большая форма"
                                       },
                                       {
                                           "index":  "powerful-build",
                                           "url":  "/api/2024/traits/powerful-build",
                                           "name":  "Мощное телосложение"
                                       }
                                   ],
                        "subspecies":  [
                                           {
                                               "index":  "giant-ancestry-clouds-jaunt",
                                               "url":  "/api/2024/subspecies/giant-ancestry-clouds-jaunt",
                                               "name":  "Наследие великанов: Облачная прогулка"
                                           },
                                           {
                                               "index":  "giant-ancestry-fires-burn",
                                               "url":  "/api/2024/subspecies/giant-ancestry-fires-burn",
                                               "name":  "Наследие великанов: Огненный ожог"
                                           },
                                           {
                                               "index":  "giant-ancestry-frosts-chill",
                                               "url":  "/api/2024/subspecies/giant-ancestry-frosts-chill",
                                               "name":  "Наследие великанов: Морозный иней"
                                           },
                                           {
                                               "index":  "giant-ancestry-hills-tumble",
                                               "url":  "/api/2024/subspecies/giant-ancestry-hills-tumble",
                                               "name":  "Наследие великанов: Обрушение холма"
                                           },
                                           {
                                               "index":  "giant-ancestry-stones-endurance",
                                               "url":  "/api/2024/subspecies/giant-ancestry-stones-endurance",
                                               "name":  "Наследие великанов: Выносливость камня"
                                           },
                                           {
                                               "index":  "giant-ancestry-storms-thunder",
                                               "url":  "/api/2024/subspecies/giant-ancestry-storms-thunder",
                                               "name":  "Наследие великанов: Грохот бури"
                                           }
                                       ],
                        "updated_at":  "2026-04-23T07:06:28.509Z"
                    },
                    {
                        "index":  "halfling",
                        "url":  "/api/2024/species/halfling",
                        "name":  "Полурослик",
                        "type":  "Гуманоид",
                        "size":  "Маленький",
                        "speed":  30,
                        "traits":  [
                                       {
                                           "index":  "brave",
                                           "url":  "/api/2024/traits/brave",
                                           "name":  "Храбрость"
                                       },
                                       {
                                           "index":  "halfling-nimbleness",
                                           "url":  "/api/2024/traits/halfling-nimbleness",
                                           "name":  "Ловкость полурослика"
                                       },
                                       {
                                           "index":  "luck",
                                           "url":  "/api/2024/traits/luck",
                                           "name":  "Удача"
                                       },
                                       {
                                           "index":  "naturally-stealthy",
                                           "url":  "/api/2024/traits/naturally-stealthy",
                                           "name":  "Прирождённая скрытность"
                                       }
                                   ],
                        "updated_at":  "2026-04-23T07:06:28.509Z",
                        "subspecies":  [

                                       ]
                    },
                    {
                        "index":  "human",
                        "url":  "/api/2024/species/human",
                        "name":  "Человек",
                        "type":  "Гуманоид",
                        "speed":  30,
                        "traits":  [
                                       {
                                           "index":  "resourceful",
                                           "url":  "/api/2024/traits/resourceful",
                                           "name":  "Находчивость"
                                       },
                                       {
                                           "index":  "skillful",
                                           "url":  "/api/2024/traits/skillful",
                                           "name":  "Искусность"
                                       },
                                       {
                                           "index":  "versatile",
                                           "url":  "/api/2024/traits/versatile",
                                           "name":  "Универсальность"
                                       }
                                   ],
                        "updated_at":  "2026-11-28T22:06:17.098Z",
                        "size_options":  {
                                             "desc":  "Choose a size when you select this species.",
                                             "choose":  1,
                                             "type":  "size_categories",
                                             "from":  {
                                                          "option_set_type":  "options_array",
                                                          "options":  [
                                                                          {
                                                                              "option_type":  "size",
                                                                              "size":  "Small"
                                                                          },
                                                                          {
                                                                              "option_type":  "size",
                                                                              "size":  "Medium"
                                                                          }
                                                                      ]
                                                      }
                                         },
                        "subspecies":  [

                                       ]
                    },
                    {
                        "index":  "orc",
                        "url":  "/api/2024/species/orc",
                        "name":  "Орк",
                        "type":  "Гуманоид",
                        "size":  "Средний",
                        "speed":  30,
                        "traits":  [
                                       {
                                           "index":  "adrenaline-rush",
                                           "url":  "/api/2024/traits/adrenaline-rush",
                                           "name":  "Выброс адреналина"
                                       },
                                       {
                                           "index":  "darkvision-120",
                                           "url":  "/api/2024/traits/darkvision-120",
                                           "name":  "Тёмное зрение (120 футов)"
                                       },
                                       {
                                           "index":  "relentless-endurance",
                                           "url":  "/api/2024/traits/relentless-endurance",
                                           "name":  "Неуклонная выносливость"
                                       }
                                   ],
                        "updated_at":  "2026-04-23T07:06:28.509Z",
                        "subspecies":  [

                                       ]
                    },
                    {
                        "index":  "tiefling",
                        "url":  "/api/2024/species/tiefling",
                        "name":  "Тифлинг",
                        "type":  "Гуманоид",
                        "size_options":  {
                                             "desc":  "Choose a size when you select this species.",
                                             "choose":  1,
                                             "type":  "size_categories",
                                             "from":  {
                                                          "option_set_type":  "options_array",
                                                          "options":  [
                                                                          {
                                                                              "option_type":  "size",
                                                                              "size":  "Small"
                                                                          },
                                                                          {
                                                                              "option_type":  "size",
                                                                              "size":  "Medium"
                                                                          }
                                                                      ]
                                                      }
                                         },
                        "speed":  30,
                        "traits":  [
                                       {
                                           "index":  "darkvision-60",
                                           "url":  "/api/2024/traits/darkvision-60",
                                           "name":  "Тёмное зрение (60 футов)"
                                       },
                                       {
                                           "index":  "fiendish-legacy",
                                           "url":  "/api/2024/traits/fiendish-legacy",
                                           "name":  "Наследие исчадий"
                                       },
                                       {
                                           "index":  "otherworldly-presence",
                                           "url":  "/api/2024/traits/otherworldly-presence",
                                           "name":  "Потустороннее присутствие"
                                       }
                                   ],
                        "subspecies":  [
                                           {
                                               "index":  "fiendish-legacy-abyssal",
                                               "url":  "/api/2024/subspecies/fiendish-legacy-abyssal",
                                               "name":  "Наследие исчадий: Бездна"
                                           },
                                           {
                                               "index":  "fiendish-legacy-chthonic",
                                               "url":  "/api/2024/subspecies/fiendish-legacy-chthonic",
                                               "name":  "Наследие исчадий: Хтоническое"
                                           },
                                           {
                                               "index":  "fiendish-legacy-infernal",
                                               "url":  "/api/2024/subspecies/fiendish-legacy-infernal",
                                               "name":  "Наследие исчадий: Инфернальное"
                                           }
                                       ],
                        "updated_at":  "2026-04-23T07:06:28.509Z"
                    }
                ],
    "traits":  [
                   {
                       "index":  "adrenaline-rush",
                       "url":  "/api/2024/traits/adrenaline-rush",
                       "name":  "Выброс адреналина",
                       "description":  "Вы можете Бонусным действием совершить действие Рывок. Когда вы делаете это, вы получаете Временные хиты в количестве, равном вашему Бонусу мастерства.\nВы можете использовать эту особенность количество раз, равное вашему Бонусу мастерства. Вы восстанавливаете все потраченные использования по завершении Короткого или Длительного отдыха.",
                       "species":  [
                                       {
                                           "index":  "orc",
                                           "url":  "/api/2024/species/orc",
                                           "name":  "Орк"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "brave",
                       "url":  "/api/2024/traits/brave",
                       "name":  "Храбрость",
                       "description":  "Вы совершаете с Преимуществом спасброски на избежание или окончание состояния Испуганный.",
                       "species":  [
                                       {
                                           "index":  "halfling",
                                           "url":  "/api/2024/species/halfling",
                                           "name":  "Полурослик"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "darkvision-120",
                       "url":  "/api/2024/traits/darkvision-120",
                       "name":  "Тёмное зрение (120 футов)",
                       "description":  "У вас есть Тёмное зрение с дальностью 120 футов.",
                       "species":  [
                                       {
                                           "index":  "dwarf",
                                           "url":  "/api/2024/species/dwarf",
                                           "name":  "Дварф"
                                       },
                                       {
                                           "index":  "orc",
                                           "url":  "/api/2024/species/orc",
                                           "name":  "Орк"
                                       }
                                   ],
                       "subspecies":  [
                                          {
                                              "index":  "elven-lineage-drow",
                                              "url":  "/api/2024/subspecies/elven-lineage-drow",
                                              "name":  "Эльфийский род: Дроу"
                                          }
                                      ],
                       "updated_at":  "2026-04-23T07:06:29.006Z"
                   },
                   {
                       "index":  "darkvision-60",
                       "url":  "/api/2024/traits/darkvision-60",
                       "name":  "Тёмное зрение (60 футов)",
                       "description":  "У вас есть Тёмное зрение с дальностью 60 футов.",
                       "species":  [
                                       {
                                           "index":  "dragonborn",
                                           "url":  "/api/2024/species/dragonborn",
                                           "name":  "Драконорождённый"
                                       },
                                       {
                                           "index":  "elf",
                                           "url":  "/api/2024/species/elf",
                                           "name":  "Эльф"
                                       },
                                       {
                                           "index":  "gnome",
                                           "url":  "/api/2024/species/gnome",
                                           "name":  "Гном"
                                       },
                                       {
                                           "index":  "tiefling",
                                           "url":  "/api/2024/species/tiefling",
                                           "name":  "Тифлинг"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "draconic-ancestry",
                       "url":  "/api/2024/traits/draconic-ancestry",
                       "name":  "Наследие драконов",
                       "description":  "Вы ведёте свой род от прародителя-дракона. Выберите вид дракона из таблицы «Драконьи предки». Этот выбор влияет на ваши особенности Оружие дыхания и Сопротивление урону, а также на вашу внешность.\nДраконьи предки\nДракон / Тип урона\nЧёрный / Кислота\nСиний / Электричество\nЛатунный / Огонь\nБронзовый / Электричество\nМедный / Кислота\nЗелёный / Яд\nЗолотой / Огонь\nКрасный / Огонь\nСеребряный / Холод\nБелый / Холод",
                       "species":  [
                                       {
                                           "index":  "dragonborn",
                                           "url":  "/api/2024/species/dragonborn",
                                           "name":  "Драконорождённый"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "draconic-flight",
                       "url":  "/api/2024/traits/draconic-flight",
                       "name":  "Драконий полёт",
                       "description":  "Достигнув 5-го уровня персонажа, вы можете использовать драконью магию, чтобы временно отправить себя в полёт. Бонусным действием вы выпускаете из спины призрачные крылья, которые сохраняются в течение 10 минут или до тех пор, пока вы не уберёте их (действий не требуется) или не получите состояние Недееспособный. В течение этого времени у вас есть Скорость полёта, равная вашей Скорости. Ваши крылья выглядят состоящими из той же энергии, что и ваше Оружие дыхания. Как только вы используете эту особенность, вы не сможете сделать это снова, пока не завершите Длительный отдых.",
                       "species":  [
                                       {
                                           "index":  "dragonborn",
                                           "url":  "/api/2024/species/dragonborn",
                                           "name":  "Драконорождённый"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "dwarven-resilience",
                       "url":  "/api/2024/traits/dwarven-resilience",
                       "name":  "Дварфийская стойкость",
                       "description":  "У вас есть Сопротивление урону Ядом. Вы также совершаете с Преимуществом спасброски на избежание или окончание состояния Отравленный.",
                       "species":  [
                                       {
                                           "index":  "dwarf",
                                           "url":  "/api/2024/species/dwarf",
                                           "name":  "Дварф"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "dwarven-toughness",
                       "url":  "/api/2024/traits/dwarven-toughness",
                       "name":  "Дварфийская живучесть",
                       "description":  "Ваш максимум Хитов увеличивается на 1, и он увеличивается ещё на 1 каждый раз, когда вы получаете уровень.",
                       "species":  [
                                       {
                                           "index":  "dwarf",
                                           "url":  "/api/2024/species/dwarf",
                                           "name":  "Дварф"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "elven-lineage",
                       "url":  "/api/2024/traits/elven-lineage",
                       "name":  "Эльфийский род",
                       "description":  "Вы принадлежите к древнему роду, что даёт вам необычные способности. Выберите род из таблицы «Эльфийские рода». Вы получаете преимущество 1-го уровня этого рода. Когда вы достигаете 3-го и 5-го уровней персонажа, вы изучаете по заклинанию, как показано в таблице.\nУ вас всегда подготовлено это заклинание. Вы можете сотворить его раз без траты ячейки заклинаний, и вы восстанавливаете возможность сделать это по завершении Длительного отдыха. Вы также можете сотворять его с помощью имеющихся у вас ячеек заклинаний подходящего уровня.\nЭльфийские рода\nДроу\nУровень 1. Дальность вашего Тёмного зрения увеличивается до 120 футов. Вы также знаете заговор Пляшущие огоньки.\nУровень 3. Огонь фей\nУровень 5. Тьма\nВысший эльф\nУровень 1. Вы знаете заговор Фокусы. Каждый раз, когда вы завершаете Длительный отдых, вы можете заменить этот заговор на другой заговор из списка заклинаний Волшебника.\nУровень 3. Обнаружение магии\nУровень 5. Туманный шаг\nЛесной эльф\nУровень 1. Ваша Скорость увеличивается до 35 футов. Вы также знаете заговор Искусство друидов.\nУровень 3. Скороход\nУровень 5. Бесследное передвижение\nВашей заклинательной характеристикой для заклинаний, сотворяемых вами с этой особенностью, является Интеллект, Мудрость или Харизма (вы выбираете вместе с выбором рода).",
                       "species":  [
                                       {
                                           "index":  "elf",
                                           "url":  "/api/2024/species/elf",
                                           "name":  "Эльф"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "fey-ancestry",
                       "url":  "/api/2024/traits/fey-ancestry",
                       "name":  "Наследие фей",
                       "description":  "Вы совершаете с Преимуществом спасброски на избежание или окончание состояния Очарованный.",
                       "species":  [
                                       {
                                           "index":  "elf",
                                           "url":  "/api/2024/species/elf",
                                           "name":  "Эльф"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "fiendish-legacy",
                       "url":  "/api/2024/traits/fiendish-legacy",
                       "name":  "Наследие исчадий",
                       "description":  "Вы получили наследие, наделяющее вас сверхъестественными способностями. Выберите наследие из таблицы «Наследия исчадий». Вы получаете преимущества 1-го уровня выбранного наследия. Когда вы достигаете 3-го и 5-го уровней персонажа, вы изучаете по одному заклинанию, как показано в таблице.\nУ вас всегда подготовлено это заклинание. Вы можете сотворить его один раз без ячейки заклинаний, и вы восстанавливаете способность сделать это по завершении Длительного отдыха. Вы также можете сотворять его с помощью имеющихся у вас ячеек заклинаний подходящего уровня.\nВашей заклинательной характеристикой для этих заклинаний является Интеллект, Мудрость или Харизма (вы выбираете вместе с наследием).\nНаследия исчадий\nБездна.\nУровень 1. У вас есть Сопротивление урону Ядом. Вы также знаете заговор Ядовитые брызги.\nУровень 3. Луч болезни\nУровень 5. Удержание личности\nХтоническое.\nУровень 1. У вас есть Сопротивление Некротическому урону. Вы также знаете заговор Леденящее прикосновение.\nУровень 3. Псевдожизнь\nУровень 5. Луч слабости\nИнфернальное.\nУровень 1. У вас есть Сопротивление урону Огнём. Вы также знаете заговор Огненный снаряд.\nУровень 3. Адское возмездие\nУровень 5. Тьма",
                       "species":  [
                                       {
                                           "index":  "tiefling",
                                           "url":  "/api/2024/species/tiefling",
                                           "name":  "Тифлинг"
                                       }
                                   ],
                       "updated_at":  "2026-11-18T19:27:21.692Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "giant-ancestry",
                       "url":  "/api/2024/traits/giant-ancestry",
                       "name":  "Наследие великанов",
                       "description":  "Вы произошли от великанов. От ваших предков вы получили сверхъестественный дар. Выберите одну из следующих особенностей; вы можете использовать выбранную особенность количество раз, равное вашему Бонусу мастерства, и вы восстанавливаете потраченные использования по завершении Длительного отдыха:\nОблачная прогулка (Облачный великан). Бонусным действием вы магически телепортируетесь на расстояние до 30 футов в свободное пространство, которое вы видите.\nОгненный ожог (Огненный великан). Когда вы попадаете по цели броском атаки и наносите ей урон, вы можете также нанести этой цели 1к10 урона Огнём.\nМорозный иней (Ледяной великан). Когда вы попадаете по цели броском атаки и наносите ей урон, вы можете также нанести этой цели 1к6 урона Холодом и уменьшить её Скорость на 10 футов до начала вашего следующего хода.\nОбрушение холма (Холмовой великан). Когда вы попадаете броском атаки по существу Большого или меньшего размера и наносите ему урон, вы можете дать этой цели состояние Опрокинутый.\nВыносливость камня (Каменный великан). Когда вы получаете урон, вы можете совершить Реакцию, чтобы бросить 1к12. Прибавьте ваш модификатор Телосложения к выпавшему числу и уменьшите получаемый урон на полученную сумму.\nГрохот бури (Штормовой великан). Когда вы получаете урон от существа в пределах 60 футов от вас, вы можете совершить Реакцию, чтобы нанести этому существу 1к8 урона Звуком.",
                       "species":  [
                                       {
                                           "index":  "goliath",
                                           "url":  "/api/2024/species/goliath",
                                           "name":  "Голиаф"
                                       }
                                   ],
                       "updated_at":  "2026-11-18T19:27:21.692Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "gnomish-cunning",
                       "url":  "/api/2024/traits/gnomish-cunning",
                       "name":  "Гномья хитрость",
                       "description":  "Вы совершаете с Преимуществом спасброски Интеллекта, Мудрости и Харизмы.",
                       "species":  [
                                       {
                                           "index":  "gnome",
                                           "url":  "/api/2024/species/gnome",
                                           "name":  "Гном"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "gnomish-lineage",
                       "url":  "/api/2024/traits/gnomish-lineage",
                       "name":  "Гномий род",
                       "description":  "Вы принадлежите к гномьему роду, что наделяет вас необычными способностями. Выберите один из следующих вариантов; какой бы из них вы ни выбрали, Интеллект, Мудрость или Харизма — ваша заклинательная характеристика для заклинаний, сотворяемых вами с этой особенностью (выберите характеристику при выборе рода):\nЛесной гном. Вы знаете заговор Малая иллюзия. Кроме того, у вас всегда подготовлено заклинание Разговор с животными. Вы можете сотворять его без ячейки заклинаний количество раз, равное вашему Бонусу мастерства, и вы восстанавливаете все потраченные использования по завершении Длительного отдыха. Вы также можете сотворять это заклинание, используя любые имеющиеся у вас ячейки заклинаний.\nСкальный гном. Вы знаете заговоры Починка и Фокусы. Кроме того, вы можете потратить 10 минут, сотворяя Фокусы, чтобы создать Крошечное заводное устройство (КЗ 5, 1 Хит), такое как игрушка, зажигалка или музыкальная шкатулка. Когда вы создаёте устройство, вы определяете его функцию, выбирая один из эффектов Фокусов; устройство создаёт этот эффект всякий раз, когда вы или другое существо Бонусным действием активируете его прикосновением. Если выбранный эффект вариативен, вы выбираете вариант при создании устройства. Например, если вы выбираете эффект воспламенения-тушения, вы определяете, создаёт устройство огонь или гасит его; устройство не может делать и то, и другое. Вы можете иметь не более чем три таких устройства одновременно; каждое из них разваливается через 8 часов после создания или если вы демонтируете его прикосновением действием Использование.",
                       "species":  [
                                       {
                                           "index":  "gnome",
                                           "url":  "/api/2024/species/gnome",
                                           "name":  "Гном"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "halfling-nimbleness",
                       "url":  "/api/2024/traits/halfling-nimbleness",
                       "name":  "Ловкость полурослика",
                       "description":  "Вы можете перемещаться через пространство любого существа, которое на размер больше вас, но вы не можете остановиться в этом пространстве.",
                       "species":  [
                                       {
                                           "index":  "halfling",
                                           "url":  "/api/2024/species/halfling",
                                           "name":  "Полурослик"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "keen-senses",
                       "url":  "/api/2024/traits/keen-senses",
                       "name":  "Обострённые чувства",
                       "description":  "Вы владеете одним навыком: Проницательность, Восприятие или Выживание.",
                       "proficiency_choices":  {
                                                   "desc":  "Выберите один из следующих навыков: Проницательность, Восприятие или Выживание.",
                                                   "choose":  1,
                                                   "type":  "proficiencies",
                                                   "from":  {
                                                                "option_set_type":  "options_array",
                                                                "options":  [
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "insight",
                                                                                                 "name":  "Проницательность",
                                                                                                 "url":  "/api/2024/skills/insight"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "perception",
                                                                                                 "name":  "Восприятие",
                                                                                                 "url":  "/api/2024/skills/perception"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "survival",
                                                                                                 "name":  "Выживание",
                                                                                                 "url":  "/api/2024/skills/survival"
                                                                                             }
                                                                                }
                                                                            ]
                                                            }
                                               },
                       "species":  [
                                       {
                                           "index":  "elf",
                                           "url":  "/api/2024/species/elf",
                                           "name":  "Эльф"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "large-form",
                       "url":  "/api/2024/traits/large-form",
                       "name":  "Большая форма",
                       "description":  "Начиная с 5-го уровня персонажа, вы можете Бонусным действием изменить свой размер на Большой, если вы находитесь в достаточно большом пространстве. Это преобразование длится 10 минут или до тех пор, пока вы не окончите его (действий не требуется). Пока оно длится, вы совершаете с Преимуществом проверки Силы, а ваша Скорость увеличивается на 10 футов. Как только вы используете эту особенность, вы не сможете сделать это снова, пока не завершите Длительный отдых.",
                       "species":  [
                                       {
                                           "index":  "goliath",
                                           "url":  "/api/2024/species/goliath",
                                           "name":  "Голиаф"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "luck",
                       "url":  "/api/2024/traits/luck",
                       "name":  "Удача",
                       "description":  "Когда вы выбрасываете «1» на кости к20 при Тесте к20, вы можете перебросить кость, и вы должны использовать новый результат.",
                       "species":  [
                                       {
                                           "index":  "halfling",
                                           "url":  "/api/2024/species/halfling",
                                           "name":  "Полурослик"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "naturally-stealthy",
                       "url":  "/api/2024/traits/naturally-stealthy",
                       "name":  "Прирождённая скрытность",
                       "description":  "Вы можете совершить действие Затаивание, даже если вы укрываетесь только за существом, которое хотя бы на один размер больше вас.",
                       "species":  [
                                       {
                                           "index":  "halfling",
                                           "url":  "/api/2024/species/halfling",
                                           "name":  "Полурослик"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "otherworldly-presence",
                       "url":  "/api/2024/traits/otherworldly-presence",
                       "name":  "Потустороннее присутствие",
                       "description":  "Вы знаете заговор Чудотворство. Когда вы сотворяете его с этой особенностью, заклинательной характеристикой для него является та же характеристика, которую вы используете для вашей особенности Наследие исчадий.",
                       "species":  [
                                       {
                                           "index":  "tiefling",
                                           "url":  "/api/2024/species/tiefling",
                                           "name":  "Тифлинг"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "powerful-build",
                       "url":  "/api/2024/traits/powerful-build",
                       "name":  "Мощное телосложение",
                       "description":  "Вы совершаете с Преимуществом любую проверку характеристики на окончание состояния Схваченный. Вы также считаетесь существом на один размер больше при определении вашей грузоподъёмности.",
                       "species":  [
                                       {
                                           "index":  "goliath",
                                           "url":  "/api/2024/species/goliath",
                                           "name":  "Голиаф"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "relentless-endurance",
                       "url":  "/api/2024/traits/relentless-endurance",
                       "name":  "Неуклонная выносливость",
                       "description":  "Когда ваши Хиты снижаются до 0, но вы не убиты мгновенно, вы можете вместо этого опустить ваши Хиты только до 1. Как только вы используете эту особенность, вы не сможете сделать это снова, пока не завершите Длительный отдых.",
                       "species":  [
                                       {
                                           "index":  "orc",
                                           "url":  "/api/2024/species/orc",
                                           "name":  "Орк"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "resourceful",
                       "url":  "/api/2024/traits/resourceful",
                       "name":  "Находчивость",
                       "description":  "Вы получаете Героическое вдохновение каждый раз, когда завершаете Длительный отдых.",
                       "species":  [
                                       {
                                           "index":  "human",
                                           "url":  "/api/2024/species/human",
                                           "name":  "Человек"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "skillful",
                       "url":  "/api/2024/traits/skillful",
                       "name":  "Искусность",
                       "description":  "Вы получаете владение одним навыком по вашему выбору.",
                       "proficiency_choices":  {
                                                   "desc":  "Выберите любой навык.",
                                                   "choose":  1,
                                                   "type":  "proficiencies",
                                                   "from":  {
                                                                "option_set_type":  "options_array",
                                                                "options":  [
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "acrobatics",
                                                                                                 "name":  "Акробатика",
                                                                                                 "url":  "/api/2024/skills/acrobatics"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "animal-handling",
                                                                                                 "name":  "Уход за животными",
                                                                                                 "url":  "/api/2024/skills/animal-handling"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "arcana",
                                                                                                 "name":  "Магия",
                                                                                                 "url":  "/api/2024/skills/arcana"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "athletics",
                                                                                                 "name":  "Атлетика",
                                                                                                 "url":  "/api/2024/skills/athletics"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "deception",
                                                                                                 "name":  "Обман",
                                                                                                 "url":  "/api/2024/skills/deception"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "history",
                                                                                                 "name":  "История",
                                                                                                 "url":  "/api/2024/skills/history"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "insight",
                                                                                                 "name":  "Проницательность",
                                                                                                 "url":  "/api/2024/skills/insight"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "intimidation",
                                                                                                 "name":  "Запугивание",
                                                                                                 "url":  "/api/2024/skills/intimidation"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "investigation",
                                                                                                 "name":  "Расследование",
                                                                                                 "url":  "/api/2024/skills/investigation"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "medicine",
                                                                                                 "name":  "Медицина",
                                                                                                 "url":  "/api/2024/skills/medicine"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "nature",
                                                                                                 "name":  "Природа",
                                                                                                 "url":  "/api/2024/skills/nature"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "perception",
                                                                                                 "name":  "Восприятие",
                                                                                                 "url":  "/api/2024/skills/perception"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "performance",
                                                                                                 "name":  "Выступление",
                                                                                                 "url":  "/api/2024/skills/performance"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "persuasion",
                                                                                                 "name":  "Убеждение",
                                                                                                 "url":  "/api/2024/skills/persuasion"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "religion",
                                                                                                 "name":  "Религия",
                                                                                                 "url":  "/api/2024/skills/religion"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "sleight-of-hand",
                                                                                                 "name":  "Ловкость рук",
                                                                                                 "url":  "/api/2024/skills/sleight-of-hand"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "stealth",
                                                                                                 "name":  "Скрытность",
                                                                                                 "url":  "/api/2024/skills/stealth"
                                                                                             }
                                                                                },
                                                                                {
                                                                                    "option_type":  "reference",
                                                                                    "item":  {
                                                                                                 "index":  "survival",
                                                                                                 "name":  "Выживание",
                                                                                                 "url":  "/api/2024/skills/survival"
                                                                                             }
                                                                                }
                                                                            ]
                                                            }
                                               },
                       "species":  [
                                       {
                                           "index":  "human",
                                           "url":  "/api/2024/species/human",
                                           "name":  "Человек"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "stonecunning",
                       "url":  "/api/2024/traits/stonecunning",
                       "name":  "Знание камня",
                       "description":  "Бонусным действием вы на 10 минут получаете Чувство вибрации с дальностью 60 футов. Чтобы использовать это Чувство вибрации, вы должны находиться на каменной поверхности или прикасаться к каменной поверхности. Камень может быть как обработанным, так и необработанным.\nВы можете использовать это Бонусное действие количество раз, равное вашему Бонусу мастерства. Вы восстанавливаете все потраченные использования по завершении Длительного отдыха.",
                       "species":  [
                                       {
                                           "index":  "dwarf",
                                           "url":  "/api/2024/species/dwarf",
                                           "name":  "Дварф"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "trance",
                       "url":  "/api/2024/traits/trance",
                       "name":  "Транс",
                       "description":  "Вам не нужно спать, и магия не может вас усыпить. Вы можете завершить Длительный отдых за 4 часа, если проведёте их в медитации, подобной трансу, во время которой вы остаётесь в сознании.",
                       "species":  [
                                       {
                                           "index":  "elf",
                                           "url":  "/api/2024/species/elf",
                                           "name":  "Эльф"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   },
                   {
                       "index":  "versatile",
                       "url":  "/api/2024/traits/versatile",
                       "name":  "Универсальность",
                       "description":  "Вы получаете черту Происхождения по вашему выбору (см. «Черты»). Рекомендуется черта Одарённый.",
                       "species":  [
                                       {
                                           "index":  "human",
                                           "url":  "/api/2024/species/human",
                                           "name":  "Человек"
                                       }
                                   ],
                       "updated_at":  "2026-04-23T07:06:29.006Z",
                       "subspecies":  [

                                      ]
                   }
               ]
};

