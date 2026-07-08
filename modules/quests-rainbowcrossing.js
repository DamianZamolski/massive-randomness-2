ModManager.modules.push(function(){

    const
        QUESTVICTORY = [
            {
                IT:[ "la Missione termina con una vittoria", "terminare la Missione con una vittoria" ],
                EN:[ "the Mission ends with a victory", "end the Mission with a victory" ],
                PL:[ "Misja kończy się zwycięstwem", "zakończyć Misję zwycięstwem" ]
            }
        ],
        BOSSBEAT = [
            {
                IT:[ "viene eliminato", "viene eliminata" ],
                EN:[ "it is eliminated", "it is eliminated" ],
                PL:[ "zostaje wyeliminowany", "zostaje wyeliminowana" ]
            }
        ];

    return [
        {
            id:"quests-rainbowcrossing",
            needs:[ "quests-default", "md2-hellscape" ],
            provides:[ "quests", "quests-rainbowcrossing", "untranslated-fr" ],
            label:{
                 EN:"MD2: Rainbow Crossing inspired quest models"
            },
            content:[
                {
                    type:"quests",
                    data:[
                        {
                            forCampaign:[ "2shots", "full", "mini" ],
                            forMaps:[2],
                            type:"collectAndBoss",
                            objective:{
                                EN:"Collect tokens to make the boss vulnerable and beat it to win.",
                                PL:"Zbierz żetony, aby boss stał się podatny, i pokonaj go, by wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di MD2 Rainbow Crossing \"Bear Hugs\"",
                                EN:"Inspired by the MD2 Rainbow Crossing quest \"Bear Hugs\"",
                                PL:"Zainspirowane misją \"Bear Hugs\" z MD2 Rainbow Crossing"
                            },
                            suggestedTilesCount:5,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                guardian:[
                                                    {
                                                        IT:[ "il Guardiano", "la Stretta del Guardiano", "la stretta del Guardiano lo eliminer&agrave;", "Stretta Mortale", "&egrave; diventato", "attaccato o influenzato", "lo", "rimasto sopito", "lo ha reso", "lo acceca", "colpito normalmente", "di liberarlo" ],
                                                        EN:[ "the Guardian", "the Guardian's Grip", "the Guardian's grip will eliminate it", "Deathgrip", "has become", "attacked or affected", "it", "has remained dormant", "has made it", "blinds it", "hit normally", "to free him" ],
                                                        PL:[ "Strażnik", "Uścisk Strażnika", "uścisk Strażnika go wyeliminuje", "Śmiertelny Uścisk", "stał się", "zaatakowany ani zmieniony", "go", "pozostawał uśpiony", "uczyniła go", "oślepia go", "trafiony normalnie", "go uwolnić" ]
                                                    },{
                                                        IT:[ "la Fiera", "la Morsa della Fiera", "la morsa della Fiera lo eliminer&agrave;", "Morsa Fatale", "&egrave; diventata", "attaccata o influenzata", "la", "rimasta sopita", "lo ha resa", "la acceca", "colpita normalmente", "di liberarla" ],
                                                        EN:[ "the Creature", "the Creature's Grip", "the Creature's grip will eliminate it", "Fatal Grip", "has become", "attacked or affected", "it", "has remained dormant", "has made it", "blinds it", "hit normally", "to free it" ],
                                                        PL:[ "Kreatura", "Uścisk Kreatury", "uścisk Kreatury ją wyeliminuje", "Zabójczy Uścisk", "stała się", "zaatakowana ani zmieniona", "ją", "pozostawała uśpiona", "uczyniła ją", "oślepia ją", "trafiona normalnie", "ją uwolnić" ]
                                                    },{
                                                        IT:[ "la Bestia", "la Stretta della Bestia", "la stretta della Bestia lo eliminer&agrave;", "Stretta Bestiale", "&egrave; diventata", "attaccata o influenzata", "la", "rimasta sopita", "lo ha resa", "la acceca", "colpita normalmente", "di liberarla" ],
                                                        EN:[ "the Beast", "the Beast's Grip", "the Beast's grip will eliminate it", "Beast's Grip", "has become", "attacked or affected", "it", "left dormant", "has made it", "blinds it", "hit normally", "to free it" ],
                                                        PL:[ "Bestia", "Uścisk Bestii", "uścisk Bestii ją wyeliminuje", "Uścisk Bestii", "stała się", "zaatakowana ani zmieniona", "ją", "pozostawała uśpiona", "uczyniła ją", "oślepia ją", "trafiona normalnie", "ją uwolnić" ]
                                                    }
                                                ],
                                                type:[
                                                    {
                                                        IT:[ "&egrave; una creatura solitamente pacifica ma," ],
                                                        EN:[ "is usually peaceful but," ],
                                                        PL:[ "jest zazwyczaj spokojny, ale," ]
                                                    },{
                                                        IT:[ "non ha mai lasciato il suo Regno ma," ],
                                                        EN:[ "has never left its Kingdom but," ],
                                                        PL:[ "nigdy nie opuścił swojego Królestwa, ale," ]
                                                    },{
                                                        IT:[ "&egrave; {label.guardian@7} in un lungo sonno ma ora," ],
                                                        EN:[ "{label.guardian@7} in a long sleep but now," ],
                                                        PL:[ "{label.guardian@7} w długim śnie, ale teraz," ]
                                                    }
                                                ],
                                                reason:[
                                                    {
                                                        IT:[ "a causa della corruzione Oscura," ],
                                                        EN:[ "due to the Dark corruption," ],
                                                        PL:[ "z powodu Mrocznego spaczenia," ]
                                                    },{
                                                        IT:[ "per qualche misterioso motivo," ],
                                                        EN:[ "for some mysterious reason," ],
                                                        PL:[ "z jakiegoś tajemniczego powodu," ]
                                                    },{
                                                        IT:[ "dopo la Grande Guerra," ],
                                                        EN:[ "after the Great War," ],
                                                        PL:[ "po Wielkiej Wojnie," ]
                                                    }
                                                ],
                                                effect:[
                                                    {
                                                        IT:[ "{label.guardian@4} terribilmente potente" ],
                                                        EN:[ "it {label.guardian@4} scaringly powerful" ],
                                                        PL:[ "{label.guardian@4} przerażająco potężny" ]
                                                    },{
                                                        IT:[ "una rabbia incontenibile {label.guardian@8} inarrestabile" ],
                                                        EN:[ "an uncontrollable rage {label.guardian@8} unstoppable" ],
                                                        PL:[ "niepohamowana wściekłość {label.guardian@8} niepowstrzymanym" ]
                                                    },{
                                                        IT:[ "un implacabile desiderio di distruzione {label.guardian@9}" ],
                                                        EN:[ "a relentless desire for destruction {label.guardian@9}" ],
                                                        PL:[ "nieustanne pragnienie zniszczenia {label.guardian@9}" ]
                                                    }
                                                ],
                                                spell:[
                                                    {
                                                        IT:[ "spezzare l'Incantesimo", "spezza l'Incantesimo che influenza", "l'Incantesimo", "le Gemme dell'Incantesimo", "una Gemma dell'Incantesimo", "spezzare l'Incantesimo che {label.guardian@6} influenza", "tutte le Gemme dell'Incantesimo" ],
                                                        EN:[ "break the Spell", "break the Spell that affects", "the Spell", "the Spell Gems", "a Spell Gem", "break the Spell that affects {label.guardian@6}", "all the Spell Gems" ],
                                                        PL:[ "przełamać Zaklęcie", "przełamać Zaklęcie, które dotyka", "Zaklęcie", "Klejnoty Zaklęcia", "Klejnotu Zaklęcia", "przełamać Zaklęcie, które dotyka {label.guardian@6}", "wszystkie Klejnoty Zaklęcia" ]
                                                    },{
                                                        IT:[ "sciogliere la Maledizione", "scogliere la Maledizione che influenza", "la Maledizione", "i Totem della Maledizione", "un Totem della Maledizione", "sciogliere la Maledizione che {label.guardian@6} influenza", "tutti i Totem della Maledizione" ],
                                                        EN:[ "remove the Curse", "remove the Curse that affects", "the Curse", "the Curse Totems", "a Curse Totem", "remove the Curse that affects {label.guardian@6}", "all the Curse Totems" ],
                                                        PL:[ "zdjąć Klątwę", "zdjąć Klątwę, która dotyka", "Klątwę", "Totemy Klątwy", "Totemu Klątwy", "zdjąć Klątwę, która dotyka {label.guardian@6}", "wszystkie Totemy Klątwy" ]
                                                    },{
                                                        IT:[ "annullare il Sortilegio", "annullare il Sortilegio che influenza", "il Sortilegio", "le Sfere del Sortilegio", "una Sfera del Sortilegio", "spezzare il Sortilegio che {label.guardian@6} influenza", "tutte le Sfere del Sortilegio" ],
                                                        EN:[ "cancel the Spell", "cancel the Spell that affects", "the Spell", "the Spell Spheres", "a Spell Sphere", "break the Spell that affects {label.guardian@6}", "all the Spell Spheres" ],
                                                        PL:[ "anulować Urok", "anulować Urok, który dotyka", "Urok", "Sfery Uroku", "Sfery Uroku", "przełamać Urok, który dotyka {label.guardian@6}", "wszystkie Sfery Uroku" ]
                                                    }
                                                ],
                                                hope:[
                                                    {
                                                        IT:[ "sperando {label.guardian@11} dalla morsa dell'Oscurit&agrave;!" ],
                                                        EN:[ "hoping {label.guardian@11} from the grip of the Darkness!" ],
                                                        PL:[ "mając nadzieję {label.guardian@11} z uścisku Mroku!" ]
                                                    },{
                                                        IT:[ "cercando di non rimetterci la pelle!" ],
                                                        EN:[ "trying not to lose our skin!" ],
                                                        PL:[ "starając się nie postradać życia!" ]
                                                    },{
                                                        IT:[ "o altrimenti..." ],
                                                        EN:[ "or else..." ],
                                                        PL:[ "albo inaczej..." ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                collectOptionalItems:[
                                                    {
                                                        IT:[ "a eliminare {label.spell@6}", "eliminando tutti i segnalini Obiettivo sul lato colorato" , "{tokensCount.objective}" ],
                                                        EN:[ "to eliminate {label.spell@6}", "eliminating all the Objective token on the colored side", "{tokensCount.objective}"],
                                                        PL:[ "wyeliminować {label.spell@6}", "eliminując wszystkie żetony Celu kolorową stroną do góry", "{tokensCount.objective}"]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.guardian:capital@3}"
                                        },{
                                            EN:"{label.spell:capital@0}"
                                        },{
                                            EN:"{label.spell:capital@3}"
                                        }
                                    ],
                                    story:[
                                        {
                                            IT:"{label.guardian:capital@0} {label.type@0} {label.reason@0} {label.effect@0}. Gli Eroi devono {label.spell@5}, {label.hope@0}",
                                            EN:"{label.guardian:capital@0} {label.type@0} {label.reason@0} {label.effect@0}. Heroes must {label.spell@5}, {label.hope@0}",
                                            PL:"{label.guardian:capital@0} {label.type@0} {label.reason@0} {label.effect@0}. Bohaterowie muszą {label.spell@5}, {label.hope@0}"
                                        }
                                    ],
                                    objectivesHeader:[
                                        {
                                            IT:"Completate gli obiettivi nell'ordine indicato:",
                                            EN:"Complete the objectives in order:",
                                            PL:"Wykonaj cele w podanej kolejności:"
                                        }
                                    ],
                                    challenges:[
                                        { intensity:1, tag:"default" },
                                        { intensity:2, tag:"default" },
                                        { intensity:3, tag:"default" },
                                    ],
                                    rules:[
                                        [
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        EN:"{label.spell:capital@0}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        EN:"{label.spell:capital@1} {label.guardian@0}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Sconfiggere {label.guardian@0}",
                                                        EN:"Defeat {label.guardian@0}",
                                                        PL:"Pokonaj {label.guardian@0}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Elimina {label.guardian@0}",
                                                        EN:"Eliminate {label.guardian@0}",
                                                        PL:"Wyeliminuj {label.guardian@0}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Preparazione Speciale",
                                                        EN:"Special Preparation",
                                                        PL:"Specjalne Przygotowanie"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Generare un Mostro Errante di livello 5 nella Zona contrassegnata dal segnalino Corruzione {symbol.corruptionToken} e rimuovi quel segnalino. Questo &egrave; {label.guardian@0}.",
                                                        EN:"Generate a Level 5 Roaming Monster in the Corruption token {symbol.corruptionToken} Zone and remove that token. This is {label.guardian@0}.",
                                                        PL:"Wygeneruj Grasującego Potwora poziomu 5 w Strefie oznaczonej żetonem Spaczenia {symbol.corruptionToken} i usuń ten żeton. To jest {label.guardian@0}."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT: "Generare {label.campaignBoss@0} nella Zona contrassegnata dal segnalino Corruzione {symbol.corruptionToken} e rimuovi quel segnalino. Questo &egrave; {label.guardian@0}.",
                                                        EN: "Spawn {label.campaignBoss@0} in the Corruption token {symbol.corruptionToken} Zone and remove that token. This is {label.guardian@0}.",
                                                        PL: "Namnóż {label.campaignBoss@0} w Strefie oznaczonej żetonem Spaczenia {symbol.corruptionToken} i usuń ten żeton. To jest {label.guardian@0}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.guardian:capital@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Se non sono stati eliminati {label.collectOptionalItems@2} segnalini Obiettivo sul lato colorato, {label.guardian@0} non pu&ograve; essere {label.guardian@5} da qualsiasi abilit&agrave; o effetto, gli Eroi non possono entrare nella sua Zona e all'inizio di ogni Fase dei Nemici {label.guardian@0} si muove di 2 Zone verso l'Eroe pi&ugrave; vicino. Se {label.guardian@0} entra nella Zona di un Eroe, {label.guardian@2} e la Missione termina con una sconfitta.",
                                                        EN:"If {label.collectOptionalItems@2} Objective tokens on the colored side haven't been removed, {label.guardian@0} cannot be {label.guardian@5} by any ability or effect, Heroes cannot enter its Zone, and at the start of each Enemy Phase {label.guardian@0} moves 2 Zones toward the closest Hero. If {label.guardian@0} enters a Hero's Zone, {label.guardian@2} and the Mission ends in defeat.",
                                                        PL:"Jeśli nie usunięto {label.collectOptionalItems@2} żetonów Celu kolorową stroną do góry, {label.guardian@0} nie może zostać {label.guardian@5} przez żadną umiejętność ani efekt, Bohaterowie nie mogą wejść do jego Strefy, a na początku każdej Fazy Wrogów {label.guardian@0} przesuwa się o 2 Strefy w stronę najbliższego Bohatera. Jeśli {label.guardian@0} wejdzie do Strefy Bohatera, {label.guardian@2}, a Misja kończy się porażką."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.spell:capital@2}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo sul lato colorato rappresentano {label.spell@3}. Qualsiasi Eroe nella Zona di {label.spell@4} pu&ograve; spendere 1 azione per scartare il segnalino. Ogni volta che un segnalino viene scartato, tutti gli Eroi guadagnano 5 PE. Una volta che {label.collectOptionalItems@2} segnalini Obiettivo sul lato colorato sono stati rimossi, {label.guardian@0} pu&ograve; essere {label.guardian@10}.",
                                                        EN:"The Objective tokens on the colored side represent {label.spell@3}. Any Hero in {label.spell@4}'s Zone can spend 1 action to discard the token. Each time a token is discarded, all Heroes gets 5 XP. Once {label.collectOptionalItems@2} Objective tokens on the colored side have been removed, {label.guardian@0} can be {label.guardian@10}.",
                                                        PL:"Żetony Celu kolorową stroną do góry reprezentują {label.spell@3}. Każdy Bohater w Strefie {label.spell@4} może wydać 1 akcję, aby odrzucić żeton. Za każdym razem, gdy żeton zostaje odrzucony, wszyscy Bohaterowie otrzymują 5 PD. Gdy usunięto {label.collectOptionalItems@2} żetonów Celu kolorową stroną do góry, {label.guardian@0} może zostać {label.guardian@10}."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo sul lato colorato rappresentano {label.spell@3}. Qualsiasi Eroe nella Zona di {label.spell@4} pu&ograve; spendere 1 azione per scartare il segnalino. Una volta che {label.collectOptionalItems@2} segnalini Obiettivo sul lato colorato sono stati rimossi, {label.guardian@0} pu&ograve; essere {label.guardian@10}.",
                                                        EN:"The Objective tokens on the colored side represent {label.spell@3}. Any Hero in {label.spell@4}'s Zone can spend 1 action to discard the token. Once {label.collectOptionalItems@2} Objective tokens on the colored side have been removed, {label.guardian@0} can be {label.guardian@10}.",
                                                        PL:"Żetony Celu kolorową stroną do góry reprezentują {label.spell@3}. Każdy Bohater w Strefie {label.spell@4} może wydać 1 akcję, aby odrzucić żeton. Gdy usunięto {label.collectOptionalItems@2} żetonów Celu kolorową stroną do góry, {label.guardian@0} może zostać {label.guardian@10}."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo sul lato colorato rappresentano {label.spell@3}. Qualsiasi Eroe nella Zona di {label.spell@4} pu&ograve; spendere 1 azione per scartare il segnalino. Ogni volta che un segnalino viene scartato, tutti gli Eroi guadagnano {label.miniCampaignObjectivesXp:split:tokensCount.objective} PE. Una volta che {label.collectOptionalItems@2} segnalini Obiettivo sul lato colorato sono stati rimossi, {label.guardian@0} pu&ograve; essere {label.guardian@10}.",
                                                        EN:"The Objective tokens on the colored side represent {label.spell@3}. Any Hero in {label.spell@4}'s Zone can spend 1 action to discard the token. Each time a token is discarded, all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.objective} XP. Once {label.collectOptionalItems@2} Objective tokens on the colored side have been removed, {label.guardian@0} can be {label.guardian@10}.",
                                                        PL:"Żetony Celu kolorową stroną do góry reprezentują {label.spell@3}. Każdy Bohater w Strefie {label.spell@4} może wydać 1 akcję, aby odrzucić żeton. Za każdym razem, gdy żeton zostaje odrzucony, wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.objective} PD. Gdy usunięto {label.collectOptionalItems@2} żetonów Celu kolorową stroną do góry, {label.guardian@0} może zostać {label.guardian@10}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Faccia a Faccia",
                                                        EN:"Face to Face",
                                                        PL:"Twarzą w Twarz"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Se gli eroi sconfiggono {label.guardian:capital@0} {label.questVictory@0}.",
                                                        EN:"If the heroes defeat {label.guardian:capital@0} {label.questVictory@0}.",
                                                        PL:"Jeśli bohaterowie pokonają {label.guardian:capital@0}, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "path" ],
                                            gameMode: [ "chase" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "chase" ],
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full", "mini" ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms", "collectOptionalItems" ]
                                                ] }
                                            ]
                                        },{
                                            forCampaign:[ "2shots" ]
                                        }
                                    ],
                                    boss:{
                                        rules:[
                                            {
                                                type:"objective",
                                                name:{
                                                    IT:"Sconfiggere {boss.bossBadName@0}",
                                                    EN:"Defeat {boss.bossBadName@0}",
                                                    PL:"Pokonaj {boss.bossBadName@0}",
                                                },
                                                summary:{
                                                    IT:"Risolvere la questione una volta per tutte sconfiggendo {boss.bossBadName@0}",
                                                    EN:"Solve the issue once and for all by defeating {boss.bossBadName@0}",
                                                    PL:"Rozwiąż sprawę raz na zawsze, pokonując {boss.bossBadName@0}"
                                                }
                                            }
                                        ],
                                        levelByTilesCount:{
                                            3:1,
                                            4:2,
                                            5:3,
                                            6:4
                                        }
                                    }
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]

});