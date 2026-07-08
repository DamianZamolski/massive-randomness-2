ModManager.modules.push(function(){

    const
        QUESTVICTORY = [
            {
                IT:[ "la Missione termina con una vittoria", "terminare la Missione con una vittoria" ],
                EN:[ "the Mission ends with a victory", "end the Mission with a victory" ],
                PL:[ "Misja kończy się zwycięstwem", "zakończ Misję zwycięstwem" ]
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
            id:"quests-upgradepack",
            needs:[ "quests-default", "md2-upgradepack" ],
            provides:[ "quests", "quests-upgradepack", "untranslated-fr" ],
            label:{
                EN:"MD2 Upgrade pack inspired quest models",
                PL:"Modele misji inspirowane MD2: Pakiet Ulepszeń"
            },
            content:[
                {
                    type:"quests",
                    data:[
                        {
                            forCampaign:[ "2shots", "full", "mini" ],
                            forMaps:[2],
                            type:"keyToBoss",
                            objective:{
                                EN:"Collect keys to unlock a Roaming Monster. Eliminate it to win.",
                                PL:"Zbierz klucze, aby uwolnić Grasującego Potwora. Wyeliminuj go, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura del Pack di Aggiornamento \"Il Tesoro dell'Immondo\"",
                                EN:"Inspired by the Upgrade Pack quest \"The Fiend's Treasure\"",
                                PL:"Zainspirowane misją z Pakietu Ulepszeń \"Skarb Ohydy\""
                            },
                            suggestedTilesCount:5,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                imprisonedBy:[
                                                    {
                                                        IT:[ "Il Mago della Vallata", "Ha bisogno di proseguire il suo viaggio e ha chiesto agli Eroi di aiutarlo ad", "riuscito" ],
                                                        EN:[ "The Wizard of the Valley", "He needs to continue his journey and has asked the Heroes to help him", "manage" ],
                                                        PL:[ "Mag z Doliny", "Musi kontynuować swoją podróż i poprosił Bohaterów, aby pomogli mu", "zdołał" ]
                                                    },{
                                                        IT:[ "La Guardia Cittadina", "&Egrave; fuggito di corsa non appena ha potuto ed ha lasciato agli eroi il compito di", "riuscita" ],
                                                        EN:[ "The City Guard", "He ran away as fast as he could and left the heroes", "manage" ],
                                                        PL:[ "Straż Miejska", "Uciekł co sił w nogach, gdy tylko mógł, i pozostawił Bohaterom", "zdołał" ]
                                                    },{
                                                        IT:[ "Una giovane guerriero", "Il ragazzo &egrave; sopravvissuto per miracolo... ma ora tocca agli Eroi", "riuscito" ],
                                                        EN:[ "A young warrior", "The boy miraculously survived... but now it's the Heroes' turn", "manage" ],
                                                        PL:[ "Młody wojownik", "Chłopak cudem przeżył... ale teraz kolej na Bohaterów", "zdołał" ]
                                                    }

                                                ],
                                                prisonAction:[
                                                    {
                                                        IT:[ "ha rinchiuso" ],
                                                        EN:[ "locked up" ],
                                                        PL:[ "zamknął" ]
                                                    },{
                                                        IT:[ "ha intrappolato" ],
                                                        EN:[ "trapped" ],
                                                        PL:[ "schwytał" ]
                                                    },{
                                                        IT:[ "ha imprigionato" ],
                                                        EN:[ "imprisoned" ],
                                                        PL:[ "uwięził" ]
                                                    }
                                                ],
                                                prison:[
                                                    {
                                                        IT:[ "in una stanza all'interno del dungeon che stava esplorando", "Chiavi", "le", "Chiavi Nascoste", "&egrave; chiusa a chiave", "essere raccolte", "state raccolte", "raccogliere tutte", "raccogliendo" ],
                                                        EN:[ "in a room inside the dungeon he was exploring", "Keys", "the", "Hidden Keys", "is locked", "collected", "collected", "collect all", "collecting" ],
                                                        PL:[ "w komnacie wewnątrz podziemi, które badał", "Klucze", "", "Ukryte Klucze", "jest zamknięta na klucz", "zebrane", "zebrane", "zebrać wszystkie", "zbierając" ]
                                                    },{
                                                        IT:[ "in un cerchio magico di una stanza delle segrete che stava pattugliando", "Sigilli", "i", "Sigilli Magici", "&egrave; sigillata dalla magia", "essere raccolti", "stati raccolti", "raccogliere tutti", "raccogliendo" ],
                                                        EN:[ "in a magic circle of a dungeon room he was patrolling", "Seals", "the", "Magic Seals", "is sealed by magic", "collected", "collected", "collect all", "collecting" ],
                                                        PL:[ "w magicznym kręgu komnaty podziemi, którą patrolował", "Pieczęcie", "", "Magiczne Pieczęcie", "jest zapieczętowana magią", "zebrane", "zebrane", "zebrać wszystkie", "zbierając" ]
                                                    },{
                                                        IT:[ "in una delle prigioni del dungeon", "Leve", "le", "Leve di Sicurezza", "&egrave; bloccata da un meccanismo", "essere tirate", "state tirate", "tirare tutte", "tirando" ],
                                                        EN:[ "in one of the prisons of the dungeon", "Levers", "the", "Safety Levers", "it is blocked by a mechanism", "pulled", "pulled", "pull all", "pulling" ],
                                                        PL:[ "w jednym z więzień podziemi", "Dźwignie", "", "Dźwignie Bezpieczeństwa", "jest zablokowana mechanizmem", "pociągnięte", "pociągnięte", "pociągnąć wszystkie", "pociągając" ]
                                                    }
                                                ],
                                                but:[
                                                    {
                                                        IT:[ "ma non &egrave; {label.imprisonedBy@2} a {label.prisoner@5}." ],
                                                        EN:[ "but it didn't {label.imprisonedBy@2} to {label.prisoner@5}." ],
                                                        PL:[ "ale nie {label.imprisonedBy@2} {label.prisoner@5}." ]
                                                    },{
                                                        IT:[ "ma non &egrave; {label.imprisonedBy@2} a liberarsene." ],
                                                        EN:[ "but it didn't {label.imprisonedBy@2} to get rid of it." ],
                                                        PL:[ "ale nie {label.imprisonedBy@2} się go pozbyć." ]
                                                    },{
                                                        IT:[ "e non &egrave; {label.imprisonedBy@2} a fare altro." ],
                                                        EN:[ "and it didn't {label.imprisonedBy@2} to do anything else." ],
                                                        PL:[ "i nie {label.imprisonedBy@2} zrobić nic więcej." ]
                                                    }
                                                ],
                                                prisoner:[
                                                    {
                                                        IT:[ "Creatura Corrotta", "una Creatura Corrotta", "la Creatura Corrotta", "la Camera della Creatura Corrotta", "della Camera della Creatura Corrotta", "ucciderla", "rinchiusa", "attaccata", "bersagliata", "Questa &egrave; la Creatura Corrotta.", "della Creatura Corrotta" ],
                                                        EN:[ "Corrupted Creature", "a Corrupted Creature", "the Corrupted Creature", "the Chamber of the Corrupted Creature", "of the Chamber of the Corrupted Creature", "kill it", "locked-up", "attacked", "targeted ", "This is the Corrupted Creature.", "the Corrupted Creature" ],
                                                        PL:[ "Skażone Stworzenie", "Skażone Stworzenie", "Skażone Stworzenie", "Komnata Skażonego Stworzenia", "Komnaty Skażonego Stworzenia", "je zabić", "zamknięte", "zaatakowane", "obrane za cel", "To jest Skażone Stworzenie.", "Skażone Stworzenie" ]
                                                    },{
                                                        IT:[ "Essere Oscuro", "un Essere Oscuro", "l'Essere Oscuro", "la Camera dell'Essere Oscuro", "della Camera dell'Essere Oscuro", "ucciderlo", "rinchiuso", "attaccato", "bersagliato", "Questo &egrave; l'Essere Oscuro.", "dell'Essere Oscuro" ],
                                                        EN:[ "Dark Being", "a Dark Being", "the Dark Being", "the Chamber of the Dark Being", "of the Chamber of the Dark Being", "kill him", "locked-up", "attacked" , "targeted", "This is the Dark Being.", "the Dark Being" ],
                                                        PL:[ "Mroczna Istota", "Mroczna Istota", "Mroczna Istota", "Komnata Mrocznej Istoty", "Komnaty Mrocznej Istoty", "ją zabić", "zamknięta", "zaatakowana", "obrana za cel", "To jest Mroczna Istota.", "Mroczna Istota" ]
                                                    },{
                                                        IT:[ "Entit&agrave; Spezzata", "un'Entit&agrave; Spezzata", "l'Entit&agrave; Spezzata", "la Camera dell'Entit&agrave; Spezzata", "della Camera dell'Entit&agrave; Spezzata", "ucciderla", "rinchiusa", "attaccata", "bersagliata", "Questa &egrave; l'Entit&agrave; Spezzata.", "dell'Entit&agrave; Spezzata" ],
                                                        EN:[ "Broken Entity", "a Broken Entity", "the Broken Entity", "the Chamber of the Broken Entity", "of the Chamber of the Broken Entity", "kill it", "locked-up", "attacked", "targeted", "This is the Broken Entity.", "the Broken Entity" ],
                                                        PL:[ "Rozbity Byt", "Rozbity Byt", "Rozbity Byt", "Komnata Rozbitego Bytu", "Komnaty Rozbitego Bytu", "go zabić", "zamknięty", "zaatakowany", "obrany za cel", "To jest Rozbity Byt.", "Rozbity Byt" ]
                                                    }
                                                ],
                                                heroTask:[
                                                    {
                                                        IT:[ "uccidere {label.prisoner@2}." ],
                                                        EN:[ "to kill {label.prisoner@2}." ],
                                                        PL:[ "zabić {label.prisoner@2}." ]
                                                    },{
                                                        IT:[ "eliminare {label.prisoner@2}." ],
                                                        EN:[ "to eliminate {label.prisoner@2}." ],
                                                        PL:[ "wyeliminować {label.prisoner@2}." ]
                                                    },{
                                                        IT:[ "togliere di mezzo {label.prisoner@2}." ],
                                                        EN:[ "to get rid of {label.prisoner@2}." ],
                                                        PL:[ "usunąć {label.prisoner@2}." ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                collectOptionalItems:[
                                                    {
                                                        IT:[ "a {label.prison@7} {label.prison@2} {label.prison@3}", "{label.prison@8} {label.collectOptionalItems@3} {label.prison@3}", "{tokensCount.objective}" ],
                                                        EN:[ "to {label.prison@7} all the {label.prison@3}", "{label.prison@8} {label.collectOptionalItems@3} {label.prison@3}", "{tokensCount.objective}"],
                                                        PL:[ "{label.prison@7} {label.prison@3}", "{label.prison@8} {label.collectOptionalItems@3} {label.prison@3}", "{tokensCount.objective}"]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.prisoner:capital@2}"
                                        },{
                                            EN:"{label.prisoner:capital@3}"
                                        },{
                                            EN:"{label.prison:capital@2} {label.prison:capital@3}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.imprisonedBy@0} {label.prisonAction@0} {label.prisoner@1} {label.prison@0} {label.but@0} {label.imprisonedBy@1} {label.heroTask@0}"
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
                                                        EN:"{label.prison@3}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Trovare {label.prison@2} {label.collectOptionalItems@2} {label.prison@1}",
                                                        EN:"Find {label.prison@2} {label.collectOptionalItems@2} {label.prison@1}",
                                                        PL:"Znajdź {label.prison@2} {label.collectOptionalItems@2} {label.prison@1}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Scatenare il Mostro",
                                                        EN:"Unleash the Monster",
                                                        PL:"Uwolnij Potwora"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Usare {label.prison@2} {label.prison@1} per aprire la porta dell'ultima Camera",
                                                        EN:"Use {label.prison@2} {label.prison@1} to open the door to the final Chamber",
                                                        PL:"Użyj {label.prison@2} {label.prison@1}, aby otworzyć drzwi do ostatniej Komnaty"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Uccidere il Mostro",
                                                        EN:"Kill the Monster",
                                                        PL:"Zabij Potwora"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Uccidere {label.prisoner@2} {label.prisoner@6}",
                                                        EN:"Kill the {label.prisoner@6} {label.prisoner@0}",
                                                        PL:"Zabij {label.prisoner@6} {label.prisoner@0}"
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
                                                        PL:"Przygotowanie Specjalne"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Generare un Mostro Errante di Livello 5 nella Zona indicata dal segnalino Corruzione {symbol.corruptionToken} (rimuovere tutte le altre carte di quel mostro dagli altri mazzi dei Mostri Erranti). {label.prisoner@9} Rimuovere poi il segnalino Corruzione.",
                                                        EN:"Spawn a random Level 5 Roaming Monster in the Zone indicated by the Corruption token {symbol.corruptionToken} (remove all other cards of that monster from other Roaming Monster decks). {label.prisoner@9} Then remove the Corruption token.",
                                                        PL:"Przyzwij losowego Grasującego Potwora Poziomu 5 w Strefie wskazanej przez żeton Spaczenia {symbol.corruptionToken} (usuń wszystkie pozostałe karty tego potwora z innych talii Grasujących Potworów). {label.prisoner@9} Następnie usuń żeton Spaczenia."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Generare {label.campaignBoss@0} nella Zona indicata dal segnalino Corruzione {symbol.corruptionToken} (rimuovere tutte le altre carte di quel mostro dagli altri mazzi dei Mostri Erranti). {label.prisoner@9} Rimuovere poi il segnalino Corruzione.",
                                                        EN:"Spawn {label.campaignBoss@0} in the Zone indicated by the Corruption token {symbol.corruptionToken} (remove all other cards of that monster from other Roaming Monster decks). {label.prisoner@9} Then remove the Corruption token.",
                                                        PL:"Przyzwij {label.campaignBoss@0} w Strefie wskazanej przez żeton Spaczenia {symbol.corruptionToken} (usuń wszystkie pozostałe karty tego potwora z innych talii Grasujących Potworów). {label.prisoner@9} Następnie usuń żeton Spaczenia."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"{label.prisoner:capital@2} {label.prisoner:capital@6}",
                                                        EN:"The {label.prisoner:capital@6} {label.prisoner@0}",
                                                        PL:"{label.prisoner:capital@6} {label.prisoner@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT: "{label.prisoner:capital@3} {label.prison@4}. Pu&ograve; essere aperta soltanto una volta che {label.prison@2} {label.collectOptionalItems@2} {label.prison@1} sono {label.prison@6}. {label.prisoner:capital@2} non si attiva finch&eacute; la sua Camera non viene aperta. {label.prisoner:capital@2} non pu&ograve; essere {label.prisoner@7} o {label.prisoner@8} da alcuna capacit&agrave; o effetto finch&eacute; {label.prisoner@3} non viene aperta. Quando {label.prisoner@2} viene sconfitto {label.questVictory@0}.",
                                                        EN: "{label.prisoner:capital@3} {label.prison@4}. It can only be opened once {label.prison@2} {label.collectOptionalItems@2} {label.prison@1} are {label.prison@6}. {label.prisoner:capital@2} does not activate until its Chamber is opened. {label.prisoner:capital@2} cannot be {label.prisoner@7} or {label.prisoner@8} by any ability or effect until {label.prisoner@3} is opened. When {label.prisoner@2} is defeated {label.questVictory@0}.",
                                                        PL: "{label.prisoner:capital@3} {label.prison@4}. Można ją otworzyć dopiero, gdy {label.prison@2} {label.collectOptionalItems@2} {label.prison@1} zostaną {label.prison@6}. {label.prisoner:capital@2} nie aktywuje się, dopóki jego Komnata nie zostanie otwarta. {label.prisoner:capital@2} nie może zostać {label.prisoner@7} ani {label.prisoner@8} przez żadną zdolność ani efekt, dopóki {label.prisoner@3} nie zostanie otwarta. Gdy {label.prisoner@2} zostaje pokonane, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.prison@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"{label.prison:capital@2} {label.prison@1} sono rappresentate dai segnalini Obiettivo. Possono {label.prison@5} spendendo 1 PM. Un Eroe che raccoglie un segnalino Obiettivo ottiene 5 PE e scarta il segnalino. Una volta che {label.prison@2} {label.collectOptionalItems@2} {label.prison@1} sono {label.prison@6}, la porta speciale {label.prisoner@4} pu&ograve; essere aperta da qualsiasi Eroe.",
                                                        EN:"{label.prison:capital@2} {label.prison@1} are represented by Objective tokens. They can be {label.prison@5} by spending 1 MP. The Hero who collects an Objective token gains 5 XP and discards the token. Once {label.prison@2} {label.collectOptionalItems@2} {label.prison@1} are {label.prison@6}, the special door {label.prisoner@4} can be opened by any Hero.",
                                                        PL:"{label.prison:capital@2} {label.prison@1} są reprezentowane przez żetony Celu. Mogą zostać {label.prison@5}, wydając 1 PR. Bohater, który zbiera żeton Celu, zyskuje 5 PD i odrzuca żeton. Gdy {label.prison@2} {label.collectOptionalItems@2} {label.prison@1} zostaną {label.prison@6}, specjalne drzwi {label.prisoner@4} mogą zostać otwarte przez dowolnego Bohatera."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"{label.prison:capital@2} {label.prison@1} sono rappresentate dai segnalini Obiettivo. Possono {label.prison@5} spendendo 1 PM. Un Eroe che raccoglie un segnalino Obiettivo lo scarta. Una volta che {label.prison@2} {label.collectOptionalItems@2} {label.prison@1} sono {label.prison@6}, la porta speciale {label.prisoner@4} pu&ograve; essere aperta da qualsiasi Eroe.",
                                                        EN:"{label.prison:capital@2} {label.prison@1} are represented by Objective tokens. They can be {label.prison@5} by spending 1 MP. The Hero who collects an Objective token discards it. Once {label.prison@2} {label.collectOptionalItems@2} {label.prison@1} are {label.prison@6}, the special door {label.prisoner@4} can be opened by any Hero.",
                                                        PL:"{label.prison:capital@2} {label.prison@1} są reprezentowane przez żetony Celu. Mogą zostać {label.prison@5}, wydając 1 PR. Bohater, który zbiera żeton Celu, odrzuca go. Gdy {label.prison@2} {label.collectOptionalItems@2} {label.prison@1} zostaną {label.prison@6}, specjalne drzwi {label.prisoner@4} mogą zostać otwarte przez dowolnego Bohatera."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"{label.prison:capital@2} {label.prison@1} sono rappresentate dai segnalini Obiettivo. Possono {label.prison@5} spendendo 1 PM. Un Eroe che raccoglie un segnalino Obiettivo lo scarta e tutti gli Eroi ottengono {label.miniCampaignObjectivesXp:split:tokensCount.objective} PE. Una volta che {label.prison@2} {label.collectOptionalItems@2} {label.prison@1} sono {label.prison@6}, la porta speciale {label.prisoner@4} pu&ograve; essere aperta da qualsiasi Eroe.",
                                                        EN:"{label.prison:capital@2} {label.prison@1} are represented by Objective tokens. They can be {label.prison@5} by spending 1 MP. The Hero who collects an Objective token discards it and all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.objective} XP. Once {label.prison@2} {label.collectOptionalItems@2} {label.prison@1} are {label.prison@6}, the special door {label.prisoner@4} can be opened by any Hero.",
                                                        PL:"{label.prison:capital@2} {label.prison@1} są reprezentowane przez żetony Celu. Mogą zostać {label.prison@5}, wydając 1 PR. Bohater, który zbiera żeton Celu, odrzuca go, a wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.objective} PD. Gdy {label.prison@2} {label.collectOptionalItems@2} {label.prison@1} zostaną {label.prison@6}, specjalne drzwi {label.prisoner@4} mogą zostać otwarte przez dowolnego Bohatera."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "pathToPrison" ],
                                            gameMode: [ "unlockAndBoss" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "default" ]
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full", "mini" ],
                                            sideQuests:[
                                                {
                                                    mods:[ "removeObjectives" ],
                                                    tags:[
                                                        [ "visitAllRooms", "collectOptionalItems" ]
                                                    ]
                                                }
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
                                                    IT:"Elimina {boss.bossBadName@0}, padrone {label.prisoner@10}",
                                                    EN:"Eliminate {boss.bossBadName@0}, {label.prisoner@10} master",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, pana {label.prisoner@10}"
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
                        },{
                            forCampaign:[ "2shots", "full", "mini" ],
                            forActs:[1,2],
                            forMaps:[2],
                            type:"fallingDungeon",
                            objective:{
                                EN:"Eliminate a Roaming Monster before the dungeon falls.",
                                PL:"Wyeliminuj Grasującego Potwora, zanim podziemia runą."
                            },
                            by:{
                                IT:"Ispirato all'avventura del Pack di Aggiornamento \"Tamburi di Guerra dei Goblin\"",
                                EN:"Inspired by the Upgrade Pack quest \"Goblin War Drums\"",
                                PL:"Zainspirowane misją z Pakietu Ulepszeń \"Goblińskie Bębny Wojenne\""
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                risky:[
                                                    {
                                                        IT:[ "Sapevamo che sarebbe stato molto rischioso," ],
                                                        EN:[ "We knew it would be very risky," ],
                                                        PL:[ "Wiedzieliśmy, że będzie to bardzo ryzykowne," ]
                                                    },{
                                                        IT:[ "Ci avevano avvisato che sarebbe stato pericoloso avventurarci," ],
                                                        EN:[ "They warned us that it would be dangerous to venture," ],
                                                        PL:[ "Ostrzegano nas, że zapuszczanie się tam będzie niebezpieczne," ]
                                                    },{
                                                        IT:[ "Il Saggio ci aveva pregato di non andare," ],
                                                        EN:[ "The Wise had begged us not to go," ],
                                                        PL:[ "Mędrzec błagał nas, byśmy nie szli," ]
                                                    }
                                                ],
                                                necessary:[
                                                    {
                                                        IT:[ "ma era necessario farlo" ],
                                                        EN:[ "but it was necessary" ],
                                                        PL:[ "ale było to konieczne" ]
                                                    },{
                                                        IT:[ "ma non avevamo alcuna scelta" ],
                                                        EN:[ "but we had no choice" ],
                                                        PL:[ "ale nie mieliśmy wyboru" ]
                                                    },{
                                                        IT:[ "ma il contratto parlava chiaro" ],
                                                        EN:[ "but the contract was clear" ],
                                                        PL:[ "ale kontrakt mówił jasno" ]
                                                    }
                                                ],
                                                task:[
                                                    {
                                                        IT:[ "dovevamo esplorare il malvagio rifugio", "nel dungeon", "da cui" ],
                                                        EN:[ "we had to explore the evil refuge", "in the dungeon", "from which" ],
                                                        PL:[ "musieliśmy zbadać nikczemną kryjówkę", "w podziemiach", "z których" ]
                                                    },{
                                                        IT:[ "dovevamo addentrarci nella cava dietro la cascata", "nelle grotte", "dalla quale" ],
                                                        EN:[ "we had to enter the quarry behind the waterfall", "into the caves", "from which" ],
                                                        PL:[ "musieliśmy wejść do kamieniołomu za wodospadem", "do jaskiń", "z których" ]
                                                    },{
                                                        IT:[ "il nostro compito era esplorare le vecchie segrete", "nei tunnel", "dalle quali" ],
                                                        EN:[ "our task was to explore the old dungeons", "in the tunnels", "from which" ],
                                                        PL:[ "naszym zadaniem było zbadanie starych lochów", "w tunelach", "z których" ]
                                                    }
                                                ],
                                                why:[
                                                    {
                                                        IT:[ "{label.task@2} proveniva l'eco senza sosta dei tamburi di guerra." ],
                                                        EN:[ "{label.task@2} came the ceaseless echo of war drums." ],
                                                        PL:[ "{label.task@2} dobiegało nieustanne echo bębnów wojennych." ]
                                                    },{
                                                        IT:[ "{label.task@2} avevamo sentito quelle grida disperate." ],
                                                        EN:[ "{label.task@2} we had heard those desperate cries." ],
                                                        PL:[ "{label.task@2} słyszeliśmy te rozpaczliwe krzyki." ]
                                                    },{
                                                        IT:[ "{label.task@2} sarebbe iniziata l'invasione degli Oscuri." ],
                                                        EN:[ "{label.task@2} the invasion of the dark Ones would begin." ],
                                                        PL:[ "{label.task@2} miała się rozpocząć inwazja Mrocznych." ]
                                                    }
                                                ],
                                                enemy:[
                                                    {
                                                        IT:[ "Mostro Sentinella", "il", "Questa &egrave; la Sentinella." ],
                                                        EN:[ "Monster Sentinel", "the", "This is the Sentinel." ],
                                                        PL:[ "Potwór Strażnik", "", "To jest Strażnik." ]
                                                    },{
                                                        IT:[ "Creatura Guardiana", "la", "Questa &egrave; la Creatura Guardiana." ],
                                                        EN:[ "Guardian Creature", "the", "This is the Guardian Creature." ],
                                                        PL:[ "Stworzenie Opiekun", "", "To jest Stworzenie Opiekun." ]
                                                    },{
                                                        IT:[ "Antico Custode", "l'", "Questo &egrave; l'Antico Custode." ],
                                                        EN:[ "Old Keeper", "the", "This is the Old Keeper." ],
                                                        PL:[ "Stary Dozorca", "", "To jest Stary Dozorca." ]
                                                    }
                                                ],
                                                suspect:[
                                                    {
                                                        IT:[ "Ma appena messo piede {label.task@1}" ],
                                                        EN:[ "But as soon as we set foot {label.task@1}" ],
                                                        PL:[ "Ale gdy tylko postawiliśmy stopę {label.task@1}" ]
                                                    },{
                                                        IT:[ "Dopo pochi passi {label.task@1}" ],
                                                        EN:[ "After a few steps {label.task@1}," ],
                                                        PL:[ "Po kilku krokach {label.task@1}," ]
                                                    },{
                                                        IT:[ "Passati pochi minuti {label.task@1}" ],
                                                        EN:[ "A few minutes passed {label.task@1}" ],
                                                        PL:[ "Po kilku minutach {label.task@1}" ]
                                                    }
                                                ],
                                                then:[
                                                    {
                                                        IT:[ "avevamo capito che qualcosa non quadrava..." ],
                                                        EN:[ "we understood that something wasn't right..." ],
                                                        PL:[ "zrozumieliśmy, że coś jest nie tak..." ]
                                                    },{
                                                        IT:[ "il terreno dietro di noi ha cominciato a cedere..." ],
                                                        EN:[ "the ground behind us began to give way..." ],
                                                        PL:[ "grunt za nami zaczął się zapadać..." ]
                                                    },{
                                                        IT:[ "uno stridio assordante &egrave; emerso dalle sue profondit&agrave;..." ],
                                                        EN:[ "a deafening screech emerged from its depths..." ],
                                                        PL:[ "z jego głębin dobył się ogłuszający wrzask..." ]
                                                    }
                                                ],
                                                fallExplanation:[
                                                    {
                                                        IT:"<ul><li><b>Round 4</b>: {tileLabel.first}</li>"+
                                                        "<li><b>Round 6</b>: {tileLabel.second}</li>"+
                                                        "<li><b>Round 9</b>: {tileLabel.third}</li>"+
                                                        "<li><b>Round 11</b>: {tileLabel.fourth}</li></ul>",
                                                        EN:"<ul><li><b>Round 4</b>: {tileLabel.first}</li>"+
                                                        "<li><b>Round 6</b>: {tileLabel.second}</li>"+
                                                        "<li><b>Round 9</b>: {tileLabel.third}</li>"+
                                                        "<li><b>Round 11</b>: {tileLabel.fourth}</li></ul>",
                                                        PL:"<ul><li><b>Runda 4</b>: {tileLabel.first}</li>"+
                                                        "<li><b>Runda 6</b>: {tileLabel.second}</li>"+
                                                        "<li><b>Runda 9</b>: {tileLabel.third}</li>"+
                                                        "<li><b>Runda 11</b>: {tileLabel.fourth}</li></ul>"
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                roundLimit:[
                                                    {
                                                        EN:[ 9 ]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.enemy@1} {label.enemy@0}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.risky@0} {label.necessary@0}: {label.task@0} {label.why@0} {label.suspect@0} {label.then@0}"
                                        }
                                    ],
                                    challenges:[
                                        { intensity:1, tag:"default" },
                                        { intensity:2, tag:"default" },
                                        { intensity:3, tag:"default" },
                                    ],
                                    objectivesHeader:[
                                        {
                                            IT:"Completate gli obiettivi nell'ordine indicato:",
                                            EN:"Complete the objectives in order:",
                                            PL:"Wykonaj cele w podanej kolejności:"
                                        }
                                    ],
                                    rules:[
                                        [
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Uccidere la Guardia",
                                                        EN:"Kill the Guard",
                                                        PL:"Zabij Strażnika"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Uccidere {label.enemy@1} {label.enemy@0}",
                                                        EN:"Kill {label.enemy@1} {label.enemy@0}",
                                                        PL:"Zabij {label.enemy@1} {label.enemy@0}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Fuggire dal Dungeon Pericolante",
                                                        EN:"Escape the Unstable Dungeon",
                                                        PL:"Ucieknij z Niestabilnych Podziemi"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Fuggire attraverso l'uscita con tutti gli Eroi",
                                                        EN:"Escape through the exit with all Heroes",
                                                        PL:"Ucieknij przez wyjście ze wszystkimi Bohaterami"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Preparazione Speciale",
                                                        EN:"Special Setup",
                                                        PL:"Przygotowanie Specjalne"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Collocare i segnalini Clessidra {symbol.timeToken} sulla 4&deg;, 6&deg; e 9&deg; casella del tracciato Oscurit&agrave;. Collocare inoltre un segnalino sulla freccia alla fine del tracciato.",
                                                        EN:"Place the Time tokens {symbol.timeToken} on the 4th, 6th, and 9th Darkness track spaces. Also, place a token on the arrow at the end of the track.",
                                                        PL:"Umieść żetony Czasu {symbol.timeToken} na 4., 6. i 9. polu toru Mroku. Umieść też żeton na strzałce na końcu toru."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Ora Fatale",
                                                        EN:"Fatal Hour",
                                                        PL:"Godzina Zagłady"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Quando il tracciato Oscurit&agrave; viene girato sul retro, collocare il segnalino Clessidra che si trovava sulla freccia sulla seconda casella.",
                                                        EN:"When the Darkness track is flipped onto its back, place the Hourglass token that was on the arrow in the second space.",
                                                        PL:"Gdy tor Mroku zostaje odwrócony na drugą stronę, umieść żeton Klepsydry, który znajdował się na strzałce, na drugim polu."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Dungeon Pericolante",
                                                        EN:"Unstable Dungeon",
                                                        PL:"Niestabilne Podziemia"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Ogni volta che il tracciato Oscurit&agrave; raggiunge un numero con un segnalino Clessidra, scartarlo e rimuovere dalla mappa la Tessera pi&ugrave; lontana dal segnalino Obiettivo grigio, uccidendo ogni Nemico e ogni Eroe che si trovano su di essa. Queste uccisioni non forniscono alcun PE. Le Tessere vengono distrutte nell'ordine seguente:{label.fallExplanation}",
                                                        EN:"Every time the Darkness track reaches a number with a Time token, discard it and remove the tile furthest from the gray Objective token from the map, killing every Enemy and every Hero on it. These kills do not provide any XP. Tiles are destroyed in the following order:{label.fallExplanation}",
                                                        PL:"Za każdym razem, gdy tor Mroku osiąga liczbę z żetonem Czasu, odrzuć go i usuń z mapy Kafelek najdalej oddalony od szarego żetonu Celu, zabijając każdego Wroga i każdego Bohatera, który się na nim znajduje. Te zabójstwa nie dają żadnych PD. Kafelki są niszczone w następującej kolejności:{label.fallExplanation}"
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Ogni volta che il tracciato Oscurit&agrave; raggiunge un numero con un segnalino Clessidra, scartarlo e rimuovere dalla mappa la Tessera pi&ugrave; lontana dal segnalino Obiettivo grigio, uccidendo ogni Nemico, e ogni Eroe che si trovano su di essa. Queste uccisioni non forniscono alcun PE. Poi ogni Eroe ottiene 7 PE. Le Tessere vengono distrutte nell'ordine seguente:{label.fallExplanation}",
                                                        EN:"Every time the Darkness track reaches a number with a Time token, discard it and remove the tile furthest from the gray Objective token from the map, killing every Enemy and every Hero on it. These kills do not provide any XP. Then, all Heroes gets 7 XP. Tiles are destroyed in the following order:{label.fallExplanation}",
                                                        PL:"Za każdym razem, gdy tor Mroku osiąga liczbę z żetonem Czasu, odrzuć go i usuń z mapy Kafelek najdalej oddalony od szarego żetonu Celu, zabijając każdego Wroga i każdego Bohatera, który się na nim znajduje. Te zabójstwa nie dają żadnych PD. Następnie wszyscy Bohaterowie otrzymują 7 PD. Kafelki są niszczone w następującej kolejności:{label.fallExplanation}"
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"Ogni volta che il tracciato Oscurit&agrave; raggiunge un numero con un segnalino Clessidra, scartarlo e rimuovere dalla mappa la Tessera pi&ugrave; lontana dal segnalino Obiettivo grigio, uccidendo ogni Nemico, e ogni Eroe che si trovano su di essa. Queste uccisioni non forniscono alcun PE. Poi ogni Eroe ottiene {label.miniCampaignObjectivesXp:split:3::7} PE. Le Tessere vengono distrutte nell'ordine seguente:{label.fallExplanation}",
                                                        EN:"Every time the Darkness track reaches a number with a Time token, discard it and remove the tile furthest from the gray Objective token from the map, killing every Enemy and every Hero on it. These kills do not provide any XP. Then, all Heroes gets {label.miniCampaignObjectivesXp:split:3::7} XP. Tiles are destroyed in the following order:{label.fallExplanation}",
                                                        PL:"Za każdym razem, gdy tor Mroku osiąga liczbę z żetonem Czasu, odrzuć go i usuń z mapy Kafelek najdalej oddalony od szarego żetonu Celu, zabijając każdego Wroga i każdego Bohatera, który się na nim znajduje. Te zabójstwa nie dają żadnych PD. Następnie wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:3::7} PD. Kafelki są niszczone w następującej kolejności:{label.fallExplanation}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Nessuno Resta Indietro",
                                                        EN:"No One is Left Behind",
                                                        PL:"Nikogo Nie Zostawiamy"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Se un qualsiasi Eroe viene ucciso dal crollo delle Tessere, la Missione termina con una sconfitta.",
                                                        EN:"If any Hero is killed by the collapse of the Tiles, the Mission ends in defeat.",
                                                        PL:"Jeśli którykolwiek Bohater zostanie zabity przez zawalenie się Kafelków, Misja kończy się porażką."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.enemy@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Quando un qualsiasi Eroe si muove per la prima volta nella Zona con il segnalino Obiettivo con il lato colorato a faccia in su, scartare il segnalino e generare un Mostro Errante di Livello 5 sul Portale dei Mostri Erranti. {label.enemy@2}",
                                                        EN:"When any Hero moves into the Zone with the Objective token with the colored side up for the first time, discard the token and spawn a Level 5 Roaming Monster on the Roaming Monster Portal. {label.enemy@2}",
                                                        PL:"Gdy którykolwiek Bohater po raz pierwszy wchodzi do Strefy z żetonem Celu odsłoniętym kolorową stroną, odrzuć żeton i przyzwij Grasującego Potwora Poziomu 5 w Portalu Grasujących Potworów. {label.enemy@2}"
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Quando un qualsiasi Eroe si muove per la prima volta nella Zona con il segnalino Obiettivo con il lato colorato a faccia in su, scartare il segnalino e generare {label.campaignEasyBoss@0} sul Portale dei Mostri Erranti. {label.enemy@2}",
                                                        EN:"When any Hero moves into the Zone with the Objective token with the colored side up for the first time, discard the token and spawn {label.campaignEasyBoss@0} on the Roaming Monster Portal. {label.enemy@2}",
                                                        PL:"Gdy którykolwiek Bohater po raz pierwszy wchodzi do Strefy z żetonem Celu odsłoniętym kolorową stroną, odrzuć żeton i przyzwij {label.campaignEasyBoss@0} w Portalu Grasujących Potworów. {label.enemy@2}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Fuga dal Dungeon",
                                                        EN:"Escape the Dungeon",
                                                        PL:"Ucieczka z Podziemi"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Ogni Eroe pu&ograve; fuggire dal Dungeon spendendo 1 PM nella Zona del segnalino Obiettivo grigio. Quando tutti gli Eroi sono fuggiti {label.questVictory@0}.",
                                                        EN:"Any Hero can spend 1 MP in the gray Objective token Zone to escape from the Dungeon. When all the Heroes escaped {label.questVictory@0}.",
                                                        PL:"Dowolny Bohater może wydać 1 PR w Strefie szarego żetonu Celu, aby uciec z Podziemi. Gdy wszyscy Bohaterowie uciekną, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "fallingDungeon" ],
                                            gameMode: [ "fallingDungeon" ],
                                            difficulty:[ "increasedLoot" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "none" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "none" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "fallingDungeon" ],
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full", "mini" ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "roundLimit", "visitAllRooms" ]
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
                                                    IT:"Elimina {boss.bossBadName@0}, che ha teso la trappola agli Eroi",
                                                    EN:"Eliminate {boss.bossBadName@0}, who set the trap for the Heroes",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, który zastawił pułapkę na Bohaterów"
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
                        },{
                            forCampaign:[ "2shots", "full", "nomini" ], // Not enough objectives for mini-campaign
                            forMaps:[2],
                            type:"collectDebuffAndBoss",
                            objective:{
                                EN:"Bring tokens to a zone to summon a Roaming Monster. Eliminate it to win.",
                                PL:"Przynieś żetony do strefy, aby przywołać Grasującego Potwora. Wyeliminuj go, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura del Pack di Aggiornamento \"La Caverna dei Cristalli\"",
                                EN:"Inspired by the Upgrade Pack quest \"Crystal Cave\"",
                                PL:"Zainspirowane misją z Pakietu Ulepszeń \"Kryształowa Jaskinia\""
                            },
                            suggestedTilesCount:3,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                when:[
                                                    {
                                                        IT:[ "Non appena gli eroi si avvicinano alle colline," ],
                                                        EN:[ "When the heroes approach the hills," ],
                                                        PL:[ "Gdy bohaterowie zbliżają się do wzgórz," ]
                                                    },{
                                                        IT:[ "Appena gli eroi escono dalla foresta," ],
                                                        EN:[ "As soon as the heroes emerge from the forest," ],
                                                        PL:[ "Gdy tylko bohaterowie wychodzą z lasu," ]
                                                    },{
                                                        IT:[ "Appena gli eroi scendono dalla nave," ],
                                                        EN:[ "As soon as the heroes get off the ship," ],
                                                        PL:[ "Gdy tylko bohaterowie schodzą ze statku," ]
                                                    }
                                                ],
                                                event:[
                                                    {
                                                        IT:[ "sentono il vociare dei contadini," ],
                                                        EN:[ "they hear the voices of the farmers," ],
                                                        PL:[ "słyszą głosy wieśniaków," ]
                                                    },{
                                                        IT:[ "sentono il ridere dei bambini," ],
                                                        EN:[ "they hear the laughter of children," ],
                                                        PL:[ "słyszą śmiech dzieci," ]
                                                    },{
                                                        IT:[ "sentono il chiacchiericcio dei paesani," ],
                                                        EN:[ "they hear the chatter of the villagers," ],
                                                        PL:[ "słyszą gwar mieszkańców wioski," ]
                                                    }
                                                ],
                                                but:[
                                                    {
                                                        IT:[ "che per&ograve; sembra corrotto e deformato:" ],
                                                        EN:[ "which however seems corrupted and deformed:" ],
                                                        PL:[ "który jednak wydaje się skażony i zniekształcony:" ]
                                                    },{
                                                        IT:[ "ma sembra continuare a ripetersi come una cupa cantilena:" ],
                                                        EN:[ "but it seems to keep repeating itself like a dark chant:" ],
                                                        PL:[ "ale zdaje się powtarzać w kółko niczym ponura litania:" ]
                                                    },{
                                                        IT:[ "ma sembra rallentare sempre pi&ugrave;, trasformandosi in un fastidioso stridio:" ],
                                                        EN:[ "but it seems to slow down more and more, turning into an annoying screech:" ],
                                                        PL:[ "ale zdaje się coraz bardziej zwalniać, zamieniając się w irytujący zgrzyt:" ]
                                                    }
                                                ],
                                                exception:[
                                                    {
                                                        IT:[ "&egrave; il canto dei servi dell'Oscurit&agrave;.", "alla guida dei servi" ],
                                                        EN:[ "it is the song of the servants of Darkness.", "the guide of the servants" ],
                                                        PL:[ "to pieśń sług Mroku.", "dowodzący sługami" ]
                                                    },{
                                                        IT:[ "&egrave; il grido dei Mostri Corrotti.", "che dirige del coro" ],
                                                        EN:[ "it is the cry of the Corrupted Monsters.", "who directs the choir" ],
                                                        PL:[ "to wrzask Skażonych Potworów.", "który dyryguje chórem" ]
                                                    },{
                                                        IT:[ "&egrave; il lamento delle Bestie Sanguinarie.", "il tormentatore" ],
                                                        EN:[ "it is the lament of the Blood Beasts.", "the tormentor" ],
                                                        PL:[ "to lament Krwiożerczych Bestii.", "dręczyciel" ]
                                                    }
                                                ],
                                                what:[
                                                    {
                                                        IT:[ "Il loro fetore non tarda a farsi sentire." ],
                                                        EN:[ "Their stench is not long in making itself felt." ],
                                                        PL:[ "Ich smród szybko daje o sobie znać." ]
                                                    },{
                                                        IT:[ "L'odore del sangue e del fango riempie l'aria." ],
                                                        EN:[ "The smell of blood and mud fills the air." ],
                                                        PL:[ "Zapach krwi i błota wypełnia powietrze." ]
                                                    },{
                                                        IT:[ "Un lezzo pungente e nauseante arriva da poco lontano." ],
                                                        EN:[ "A pungent and nauseating stench comes from not far away." ],
                                                        PL:[ "Ostry i mdlący fetor dobiega z niedaleka." ]
                                                    }
                                                ],
                                                now:[
                                                    {
                                                        IT:[ "&Egrave; giunto il momento che gli eroi si uniscano al coro, con" ],
                                                        EN:[ "It's time for the heroes to join the chorus, with" ],
                                                        PL:[ "Nadszedł czas, by bohaterowie dołączyli do chóru, z" ]
                                                    },{
                                                        IT:[ "Gli eroi sono pronti a portare la loro musica," ],
                                                        EN:[ "The heroes are ready to bring their music," ],
                                                        PL:[ "Bohaterowie są gotowi, by zagrać swoją muzykę," ]
                                                    },{
                                                        IT:[ "Ma gli eroi conoscono solo una melodia," ],
                                                        EN:[ "But heroes only know one melody," ],
                                                        PL:[ "Ale bohaterowie znają tylko jedną melodię," ]
                                                    }
                                                ],
                                                opposing:[
                                                    {
                                                        IT:[ "un canto di lame e di coraggio" ],
                                                        EN:[ "a song of blades and courage" ],
                                                        PL:[ "pieśń ostrzy i odwagi" ]
                                                    },{
                                                        IT:[ "l'eterno tamburo della giustizia" ],
                                                        EN:[ "the eternal drum of justice" ],
                                                        PL:[ "wieczny bęben sprawiedliwości" ]
                                                    },{
                                                        IT:[ "l'incessante tamburo della giustizia" ],
                                                        EN:[ "the incessant drum of justice" ],
                                                        PL:[ "nieustanny bęben sprawiedliwości" ]
                                                    }
                                                ],
                                                compose:[
                                                    {
                                                        IT:[ "parti di un Artefatto Magico", "per collocarlo", "Ricomponiamolo!" ],
                                                        EN:[ "parts of a Magical Artifact", "to place it", "Let's Build It!" ],
                                                        PL:[ "części Magicznego Artefaktu", "aby go umieścić", "Złóżmy go!" ]
                                                    },{
                                                        IT:[ "parti di un Sigillo Arcano", "per collocarlo", "Ricomponiamolo!" ],
                                                        EN:[ "parts of an Arcane Seal", "to place it", "Let's Build It!" ],
                                                        PL:[ "części Tajemnej Pieczęci", "aby ją umieścić", "Złóżmy ją!" ]
                                                    },{
                                                        IT:[ "parti di un Amuleto Puro", "per collocarlo", "Ricomponiamolo!" ],
                                                        EN:[ "parts of a Pure Amulet", "to place it", "Let's Build It!" ],
                                                        PL:[ "części Czystego Amuletu", "aby go umieścić", "Złóżmy go!" ]
                                                    }
                                                ],
                                                enemy:[
                                                    {
                                                        IT:[ "il Mostro", "del Mostro", "del mostro" ],
                                                        EN:[ "the Monster", "of the Monster", "of the monster" ],
                                                        PL:[ "Potwór", "Potwora", "potwora" ]
                                                    },{
                                                        IT:[ "la Creatura", "della Creatura", "della creatura" ],
                                                        EN:[ "the Creature", "of the Creature", "of the creature" ],
                                                        PL:[ "Stworzenie", "Stworzenia", "stworzenia" ]
                                                    },{
                                                        IT:[ "la Bestia", "della Bestia", "della bestia" ],
                                                        EN:[ "the Beast", "of the Beast", "of the beast" ],
                                                        PL:[ "Bestia", "Bestii", "bestii" ]
                                                    }
                                                ],
                                                base:[
                                                    {
                                                        IT:[ "la Tana", "la tana contaminata {label.enemy@2}", "della tana", "Tana {label.enemy:capital@1}", "essere purificata", "per purificarla", "in cima alla tana", "La Tana {label.enemy:capital@2}" ],
                                                        EN:[ "the Burrow", "the contaminated lair {label.enemy@2}", "of the lair", "Lair {label.enemy@1}", "be purified", "to purify it", "at the top of the den", "The Lair {label.enemy@2}"  ],
                                                        PL:[ "Nora", "skażona nora {label.enemy@2}", "nory", "Nora {label.enemy@1}", "zostać oczyszczona", "aby ją oczyścić", "na szczycie nory", "Nora {label.enemy@2}" ]
                                                    },{
                                                        IT:[ "il Rifugio", "il rifugio maledetto {label.enemy@2}", "del rifugio", "Rifugio {label.enemy:capital@1}", "essere liberato", "per liberarlo", "in cima al rifugio", "Il Rifugio {label.enemy:capital@2}" ],
                                                        EN:[ "the Refuge", "the cursed refuge {label.enemy@2}", "of the refuge", "Refuge {label.enemy:capital@1}", "be freed", "to free it", "on top of the refuge", "The Refuge {label.enemy:capital@2}" ],
                                                        PL:[ "Schronienie", "przeklęte schronienie {label.enemy@2}", "schronienia", "Schronienie {label.enemy:capital@1}", "zostać uwolnione", "aby je uwolnić", "na szczycie schronienia", "Schronienie {label.enemy:capital@2}" ],
                                                    },{
                                                        IT:[ "il Nascondiglio", "il nascondiglio {label.enemy@2}", "del nascondiglio", "Nascondiglio {label.enemy:capital@1}", "essere distrutto", "per distruggerlo", "in cima al nascondiglio", "Il Nascondiglio {label.enemy:capital@2}" ],
                                                        EN:[ "the Hideout", "the hideout {label.enemy@2}", "of the hideout", "Hideout {label.enemy:capital@1}", "be destroyed", "to destroy it", "on top of the hideout", "The Hideout {label.enemy:capital@2}" ],
                                                        PL:[ "Kryjówka", "kryjówka {label.enemy@2}", "kryjówki", "Kryjówka {label.enemy:capital@1}", "zostać zniszczona", "aby ją zniszczyć", "na szczycie kryjówki", "Kryjówka {label.enemy:capital@2}" ],
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                collectOptionalItems:[
                                                    {
                                                        IT:[ "a raccogliere tutte le {label.compose@0}", "raccogliendo {label.collectOptionalItems@3} {label.compose@0}", "{tokensCount.objective}" ],
                                                        EN:[ "to collect all the {label.compose@0}", "collecting {label.collectOptionalItems@3} {label.compose@0}", "{tokensCount.objective}"],
                                                        PL:[ "zebrać wszystkie {label.compose@0}", "zbierając {label.collectOptionalItems@3} {label.compose@0}", "{tokensCount.objective}"]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.base:capital@7}"
                                        },{
                                            EN:"{label.enemy:capital@0}"
                                        },{
                                            EN:"{label.opposing:capital@0}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.when@0} {label.event@0} {label.but@0} {label.exception@0} {label.what@0} {label.now@0} {label.opposing@0}!"
                                        }
                                    ],
                                    challenges:[
                                        { intensity:1, tag:"default" },
                                        { intensity:2, tag:"default" },
                                        { intensity:3, tag:"default" },
                                    ],
                                    objectivesHeader:[
                                        {
                                            IT:"Completate gli obiettivi in qualsiasi ordine:",
                                            EN:"Complete the objectives in any order:",
                                            PL:"Wykonaj cele w dowolnej kolejności:"
                                        }
                                    ],
                                    rules:[
                                        [
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Uccidere {label.enemy@0}",
                                                        EN:"Kill {label.enemy@0}",
                                                        PL:"Zabij {label.enemy@0}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Uccidere il Mostro Errante che viene generato sul segnalino Obiettivo sul lato grigio",
                                                        EN:"Kill the Roaming Monster that spawns on the Objective token on the gray side",
                                                        PL:"Zabij Grasującego Potwora, który pojawia się na żetonie Celu odsłoniętym szarą stroną"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Purificare {label.base@0}",
                                                        EN:"Purify {label.base@0}",
                                                        PL:"Oczyść {label.base@0}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Collocare i {label.collectOptionalItems@2} segnalini Obiettivo con il lato colorato a faccia in su nella Zona con il segnalino Obiettivo sul lato grigio",
                                                        EN:"Place the {label.collectOptionalItems@2} Objective tokens with the colored side up in the Zone of the Objective token on the gray side",
                                                        PL:"Umieść {label.collectOptionalItems@2} żetony Celu odsłonięte kolorową stroną w Strefie z żetonem Celu odsłoniętym szarą stroną"
                                                    }
                                                ],
                                                campaignSummary:[
                                                    {
                                                        IT:"Collocare {label.collectOptionalItems@2} segnalini Obiettivo con il lato colorato a faccia in su nella Zona con il segnalino Obiettivo sul lato grigio",
                                                        EN:"Place {label.collectOptionalItems@2} Objective tokens with the colored side up in the Zone of the Objective token on the gray side",
                                                        PL:"Umieść {label.collectOptionalItems@2} żetony Celu odsłonięte kolorową stroną w Strefie z żetonem Celu odsłoniętym szarą stroną"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.base@3}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"La Zona con il segnalino Obiettivo sul lato grigio rappresenta {label.base@1} e deve {label.base@4}. Quando questa Camera viene rivelata, dopo avere risolto la carta Porta, generare un Mostro Errante di Livello 5 nella Zona del segnalino Obiettivo sul lato grigio.",
                                                        EN:"The Zone with the Objective token on the gray side represents {label.base@1} and must {label.base@4}. When this Chamber is revealed, after resolving the Door card, spawn a Level 5 Roaming Monster in the Zone of the Objective token on the gray side.",
                                                        PL:"Strefa z żetonem Celu odsłoniętym szarą stroną reprezentuje {label.base@1} i musi {label.base@4}. Gdy ta Komnata zostaje odsłonięta, po rozpatrzeniu karty Drzwi, przyzwij Grasującego Potwora Poziomu 5 w Strefie żetonu Celu odsłoniętego szarą stroną."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"La Zona con il segnalino Obiettivo sul lato grigio rappresenta {label.base@1} e deve {label.base@4}. Quando questa Camera viene rivelata, dopo avere risolto la carta Porta, generare {label.campaignBoss@0} nella Zona del segnalino Obiettivo sul lato grigio.",
                                                        EN:"The Zone with the Objective token on the gray side represents {label.base@1} and must {label.base@4}. When this Chamber is revealed, after resolving the Door card, spawn {label.campaignBoss@0} in the Zone of the Objective token on the gray side.",
                                                        PL:"Strefa z żetonem Celu odsłoniętym szarą stroną reprezentuje {label.base@1} i musi {label.base@4}. Gdy ta Komnata zostaje odsłonięta, po rozpatrzeniu karty Drzwi, przyzwij {label.campaignBoss@0} w Strefie żetonu Celu odsłoniętego szarą stroną."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.compose@2}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo con il lato colorato a faccia in su rappresentano le {label.collectOptionalItems@2} {label.compose@0} che devono essere unite all'entrata {label.base@2} {label.base@5}. Un qualsiasi Eroe che si trovi nella Zona di un segnalino Obiettivo con il lato colorato a faccia in su pu&ograve; spendere 1 PM per raccoglierlo. I segnalini Obiettivo con il lato colorato a faccia in su possono essere scambiati come fossero oggetti. Un qualsiasi Eroe che trasporta un segnalino Obiettivo con il lato colorato a faccia in su pu&ograve; spendere 1 azione nella Zona del segnalino Obiettivo sul lato grigio {label.compose@1} {label.base@6}. Quando le {label.collectOptionalItems@2} parti sono {label.base@6} {label.questVictory@0}.",
                                                        EN:"Objective tokens with the colored side up represent the {label.collectOptionalItems@2} {label.compose@0} that must be composed near the entry {label.base@2} {label.base@5}. Any Hero in the Zone of an Objective token with the colored side up can spend 1 MP to pick it up. Objective tokens with the colored side up can be exchanged as if they were objects. Any Hero carrying an Objective token with the colored side up can spend 1 action in the Zone of the Objective token on the gray side {label.compose@1} {label.base@6}. When the {label.collectOptionalItems@2} parts are {label.base@6} {label.questVictory@0}.",
                                                        PL:"Żetony Celu odsłonięte kolorową stroną reprezentują {label.collectOptionalItems@2} {label.compose@0}, które trzeba złożyć przy wejściu {label.base@2} {label.base@5}. Dowolny Bohater w Strefie żetonu Celu odsłoniętego kolorową stroną może wydać 1 PR, aby go podnieść. Żetony Celu odsłonięte kolorową stroną można wymieniać jak przedmioty. Dowolny Bohater niosący żeton Celu odsłonięty kolorową stroną może wydać 1 akcję w Strefie żetonu Celu odsłoniętego szarą stroną {label.compose@1} {label.base@6}. Gdy {label.collectOptionalItems@2} części zostaną {label.base@6}, {label.questVictory@0}.",
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo con il lato colorato a faccia in su rappresentano {label.collectOptionalItems@2} {label.compose@0} che devono essere unite all'entrata {label.base@2} {label.base@5}. Un qualsiasi Eroe che si trovi nella Zona di un segnalino Obiettivo con il lato colorato a faccia in su pu&ograve; spendere 1 PM per raccoglierlo e ogni Eroe ottiene 7 PE. I segnalini Obiettivo con il lato colorato a faccia in su possono essere scambiati come fossero oggetti. Un qualsiasi Eroe che trasporta un segnalino Obiettivo con il lato colorato a faccia in su pu&ograve; spendere 1 azione nella Zona della del segnalino Obiettivo sul lato grigio {label.compose@1} {label.base@6}. Quando {label.collectOptionalItems@2} parti sono {label.base@6} {label.questVictory@0}.",
                                                        EN:"Objective tokens with the colored side up represent {label.collectOptionalItems@2} {label.compose@0} that must be composed near the entry {label.base@2} {label.base@5}. Any Hero in the Zone of an Objective token with the colored side up can spend 1 MP to pick it up and all Heroes gets 7 XP. Objective tokens with the colored side up can be exchanged as if they were objects. Any Hero carrying an Objective token with the colored side up can spend 1 action in the Zone of the Objective token on the gray side {label.compose@1} {label.base@6}. When {label.collectOptionalItems@2} parts are {label.base@6} {label.questVictory@0}.",
                                                        PL:"Żetony Celu odsłonięte kolorową stroną reprezentują {label.collectOptionalItems@2} {label.compose@0}, które trzeba złożyć przy wejściu {label.base@2} {label.base@5}. Dowolny Bohater w Strefie żetonu Celu odsłoniętego kolorową stroną może wydać 1 PR, aby go podnieść, a wszyscy Bohaterowie otrzymują 7 PD. Żetony Celu odsłonięte kolorową stroną można wymieniać jak przedmioty. Dowolny Bohater niosący żeton Celu odsłonięty kolorową stroną może wydać 1 akcję w Strefie żetonu Celu odsłoniętego szarą stroną {label.compose@1} {label.base@6}. Gdy {label.collectOptionalItems@2} części zostaną {label.base@6}, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "pathToRoom-small" ],
                                            gameMode: [ "collectAndDeliver-small" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "default" ],
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full" ],
                                            sideQuests:[
                                                {
                                                    tags:[
                                                        [ "visitAllRooms", "collectOptionalItems" ]
                                                    ]
                                                }
                                            ]
                                        },{
                                            forCampaign:[ "2shots"]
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
                                                    IT:"Elimina {boss.bossBadName@0}, {label.exception@1}",
                                                    EN:"Eliminate {boss.bossBadName@0}, {label.exception@1}",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, {label.exception@1}"
                                                }
                                            }
                                        ],
                                        preparation:{
                                            IT:"<p>Rimuovere tutti i segnalini Obiettivo dall'inventario degli Eroi.</p>",
                                            EN:"<p>Remove all Objective tokens from the Heroes' inventories.</p>",
                                            PL:"<p>Usuń wszystkie żetony Celu z ekwipunku Bohaterów.</p>"
                                        },
                                        levelByTilesCount:{
                                            3:1,
                                            4:2,
                                            5:3,
                                            6:4
                                        }
                                    }
                                }
                            ]
                        },{
                            forCampaign:[ "2shots", "full", "mini" ],
                            forActs:[1,2],
                            forMaps:[1],
                            type:"capture",
                            objective:{
                                EN:"Capture Roaming Monsters to win.",
                                PL:"Schwytaj Grasujące Potwory, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura del Pack di Aggiornamento \"Smarriti nella Musica\"",
                                EN:"Inspired by the Upgrade Pack quest \"Lost in the Music\"",
                                PL:"Zainspirowane misją z Pakietu Ulepszeń \"Zagubieni w Muzyce\""
                            },
                            suggestedTilesCount:5,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                investigation:[
                                                    {
                                                        IT:[ "Gli eroi hanno smentito le voci secondo cui", "Voci" ],
                                                        EN:[ "The heroes denied the rumors that it was", "Voices" ],
                                                        PL:[ "Bohaterowie zaprzeczyli pogłoskom, jakoby to", "Pogłoski" ]
                                                    },{
                                                        IT:[ "Gli eroi hanno scoperto la verit&agrave;: non", "Scoperte" ],
                                                        EN:[ "The heroes discovered the truth: it wasn't", "Discoveries" ],
                                                        PL:[ "Bohaterowie odkryli prawdę: to nie", "Odkrycia" ]
                                                    },{
                                                        IT:[ "Era una bugia. Gli eroi avevano scoperto che non", "Bugie" ],
                                                        EN:[ "It was a lie. The heroes had discovered that it wasn't", "Lies" ],
                                                        PL:[ "To było kłamstwo. Bohaterowie odkryli, że to nie", "Kłamstwa" ]
                                                    }
                                                ],
                                                clue:[
                                                    {
                                                        IT:[ "erano stati i contadini a dar fuoco al porto.", "agli Incendiari" ],
                                                        EN:[ "the farmers who set fire to the port.", "to the Arsonists" ],
                                                        PL:[ "wieśniacy podpalili port.", "Podpalaczy" ]
                                                    },{
                                                        IT:[ "erano stati i ladri ad assaltare la carovana dei mercanti.", "ai Furfanti" ],
                                                        EN:[ "the thieves who attacked the merchants' caravan.", "to the Scoundrels" ],
                                                        PL:[ "złodzieje napadli na karawanę kupców.", "Łotrów" ]
                                                    },{
                                                        IT:[ "erano state le guardie a saccheggiare i villaggi.", "ai Saccheggiatori" ],
                                                        EN:[ "the guards who sacked the villages.", "to the Looters" ],
                                                        PL:[ "strażnicy złupili wioski.", "Grabieżców" ]
                                                    }
                                                ],
                                                consequence1:[
                                                    {
                                                        IT:[ "Le indagini erano durate settimane e ora" ],
                                                        EN:[ "The investigations had lasted weeks and now" ],
                                                        PL:[ "Śledztwo trwało tygodniami i teraz" ]
                                                    },{
                                                        IT:[ "Non &egrave; stato facile scoprirlo e ora" ],
                                                        EN:[ "It was not easy to find out and now" ],
                                                        PL:[ "Nie było łatwo tego odkryć i teraz" ]
                                                    },{
                                                        IT:[ "Per scoprirlo, hanno dovuto vagare senza sosta per mesi. Ora" ],
                                                        EN:[ "To find out, they had to wander non-stop for months and hours. Now" ],
                                                        PL:[ "Aby to odkryć, musieli błąkać się bez wytchnienia przez miesiące. Teraz" ]
                                                    }
                                                ],
                                                consequence2:[
                                                    {
                                                        IT:[ "si sentono esausti." ],
                                                        EN:[ "they feel exhausted." ],
                                                        PL:[ "czują się wyczerpani." ]
                                                    },{
                                                        IT:[ "sono quasi senza forze." ],
                                                        EN:[ "they are almost powerless." ],
                                                        PL:[ "są niemal bez sił." ]
                                                    },{
                                                        IT:[ "servirebbe una lunga pausa." ],
                                                        EN:[ "a long break would be needed." ],
                                                        PL:[ "przydałaby się długa przerwa." ]
                                                    }
                                                ],
                                                recover:[
                                                    {
                                                        IT:[ "Ma non c'&egrave; tempo da perdere:" ],
                                                        EN:[ "But there is no time to waste:" ],
                                                        PL:[ "Ale nie ma czasu do stracenia:" ]
                                                    },{
                                                        IT:[ "Ma non possono mollare ora:" ],
                                                        EN:[ "But they can't give up now:" ],
                                                        PL:[ "Ale nie mogą teraz odpuścić:" ]
                                                    },{
                                                        IT:[ "Ma manca un ultimo sforzo:" ],
                                                        EN:[ "But one last effort is missing:" ],
                                                        PL:[ "Ale został ostatni wysiłek:" ]
                                                    }
                                                ],
                                                newPlace:[
                                                    {
                                                        IT:[ "hanno trovato finalmente i mostri responsabili." ],
                                                        EN:[ "they have finally found the responsible monsters." ],
                                                        PL:[ "w końcu odnaleźli odpowiedzialne potwory." ]
                                                    },{
                                                        IT:[ "hanno scoperto il nascondiglio dei responsabili." ],
                                                        EN:[ "they discovered the hideout of those responsible." ],
                                                        PL:[ "odkryli kryjówkę winowajców." ]
                                                    },{
                                                        IT:[ "i veri responsabili si nascondevano poco lontano." ],
                                                        EN:[ "the real culprits were hiding not far away." ],
                                                        PL:[ "prawdziwi winowajcy kryli się niedaleko." ]
                                                    }
                                                ],
                                                mission:[
                                                    {
                                                        IT:[ "Prenderanno a calci gli agenti del male,", "Calci" ],
                                                        EN:[ "They will kick the agents of evil,", "Kicks" ],
                                                        PL:[ "Skopią sługi zła,", "Kopniaki" ]
                                                    },{
                                                        IT:[ "&Egrave; arrivato il momento di impartirgli una bella lezione,", "Lezioni" ],
                                                        EN:[ "The time has come to teach him a good lesson,", "Lessons" ],
                                                        PL:[ "Nadszedł czas, by dać im porządną nauczkę,", "Nauczki" ]
                                                    },{
                                                        IT:[ "Faranno passare ai colpevoli brutto quarto d'ora,", "Dolori" ],
                                                        EN:[ "They will give the guilty a hard time,", "Pain" ],
                                                        PL:[ "Dadzą winnym popalić,", "Cierpienia" ]
                                                    }
                                                ],
                                                objective:[
                                                    {
                                                        IT:[ "per poi interrogarli.", "Interrogatori" ],
                                                        EN:[ "and then question them.", "Interrogations" ],
                                                        PL:[ "aby potem ich przesłuchać.", "Przesłuchania" ]
                                                    },{
                                                        IT:[ "per chiedergli poi spiegazioni.", "Spiegazioni" ],
                                                        EN:[ "to then ask him for explanations.", "Explanations" ],
                                                        PL:[ "aby potem zażądać wyjaśnień.", "Wyjaśnienia" ]
                                                    },{
                                                        IT:[ "per scambiare poi quattro chiacchiere con loro.", "Chiacchierate" ],
                                                        EN:[ "to then have a chat with them.", "Chat" ],
                                                        PL:[ "aby potem uciąć sobie z nimi pogawędkę.", "Pogawędki" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                collectOptionalItems:[
                                                    {
                                                        IT:[ "a raccogliere tutte le Reti", "raccogliendo {label.collectOptionalItems@3} Reti", "{tokensCount.objective}" ],
                                                        EN:[ "to collect all the Nets", "collecting {label.collectOptionalItems@3} Nets", "{tokensCount.objective}"],
                                                        PL:[ "zebrać wszystkie Sieci", "zbierając {label.collectOptionalItems@3} Sieci", "{tokensCount.objective}"]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            IT:"{label.mission@1} e {label.objective@1}",
                                            EN:"{label.mission@1} and {label.objective@1}",
                                            PL:"{label.mission@1} i {label.objective@1}",
                                        },{
                                            IT:"{label.investigation@1} e {label.mission@1}",
                                            EN:"{label.investigation@1} and {label.mission@1}",
                                            PL:"{label.investigation@1} i {label.mission@1}",
                                        },{
                                            EN:"{label.mission@1} {label.clue@1}",
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.investigation@0} {label.clue@0} {label.consequence1@0} {label.consequence2@0} {label.recover@0} {label.newPlace@0} {label.mission@0} {label.objective@0}"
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
                                                        IT:"Raduniamoli",
                                                        EN:"Gather Them",
                                                        PL:"Zbierz Ich",
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Catturare {label.collectOptionalItems@2} Mostri Erranti <i>(Vedi Regole Speciali)</i>",
                                                        EN:"Capture {label.collectOptionalItems@2} Roaming Monsters <i>(See Special Rules)</i>",
                                                        PL:"Schwytaj {label.collectOptionalItems@2} Grasujące Potwory <i>(Zobacz Zasady Specjalne)</i>"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Mostri a Non Finire",
                                                        EN:"Never Ending Monsters",
                                                        PL:"Niekończące się Potwory"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"All'inizio di ogni Fase dell'Oscurit&agrave;, se ci sono segnalini Corruzione {symbol.corruptionToken} disponibili, tirare 1 {symbol.yellowDie}. Se si ottiene almeno un risultato {symbol.mana}, generare 1 Mostro Errante su 1 dei segnalini Corruzione disponibili (a scelta dei giocatori). Dopo che un Mostro Errante &egrave; stato generato in questo modo, girare il segnalino Corruzione mostrando il lato Tempo {symbol.timeToken}. Questo segnalino Corruzione non sar&agrave; pi&ugrave; disponibile per la generazione.<p>Se all'inizio di una Fase dell'Oscurit&agrave; non ci sono segnalini Corruzione disponibili e ci sono meno di 2 Mostri Erranti nel Dungeon, girare a tutti i segnalini Tempo sul lato Corruzione.",
                                                        EN:"At the start of each Darkness Phase, if there are {symbol.corruptionToken} Corruption tokens available, roll 1 {symbol.yellowDie}. If you roll at least one {symbol.mana} result, spawn 1 Roaming Monster on 1 of the available Corruption tokens (players' choice). After a Roaming Monster is spawned in this way, flip the Corruption token to the Time {symbol.timeToken} side. This Corruption token will no longer be available for generation.<p>If at the start of a Darkness Phase, there are no Corruption tokens available and there are fewer than 2 Roaming Monsters in the Dungeon, flip all Time tokens to their Corruption side.",
                                                        PL:"Na początku każdej Fazy Mroku, jeśli dostępne są żetony Spaczenia {symbol.corruptionToken}, rzuć 1 {symbol.yellowDie}. Jeśli wyrzucisz co najmniej jeden wynik {symbol.mana}, przyzwij 1 Grasującego Potwora na 1 z dostępnych żetonów Spaczenia (do wyboru graczy). Po przyzwaniu Grasującego Potwora w ten sposób odwróć żeton Spaczenia na stronę Czasu {symbol.timeToken}. Ten żeton Spaczenia nie będzie już dostępny do przyzywania.<p>Jeśli na początku Fazy Mroku nie ma dostępnych żetonów Spaczenia, a w Podziemiach jest mniej niż 2 Grasujące Potwory, odwróć wszystkie żetony Czasu na stronę Spaczenia."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Una Rete",
                                                        EN:"The Net",
                                                        PL:"Sieć"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Ciascun segnalino Obiettivo sul lato colorato rappresenta una Rete che pu&ograve; essere usata per catturare un Mostro Errante (vedere sotto). Un qualsiasi Eroe che si trovi nella Zona di una Rete pu&ograve; spendere 1 PM per raccoglierla. L'Eroe che lo fa ottiene 5 PE. Le Reti possono essere scambiate come fossero oggetti.",
                                                        EN:"Each Objective token on the colored side represents a Net that can be used to capture a Roaming Monster (see below). Any Hero in the Zone of a Net can spend 1 MP to collect it. The Hero who does so gains 5 XP. Nets can be exchanged as if they were items.",
                                                        PL:"Każdy żeton Celu odsłonięty kolorową stroną reprezentuje Sieć, którą można wykorzystać do schwytania Grasującego Potwora (zobacz niżej). Dowolny Bohater w Strefie Sieci może wydać 1 PR, aby ją podnieść. Bohater, który to robi, zyskuje 5 PD. Sieci można wymieniać jak przedmioty."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Ciascun segnalino Obiettivo sul lato colorato rappresenta una Rete che pu&ograve; essere usata per catturare un Mostro Errante (vedere sotto). Un qualsiasi Eroe che si trovi nella Zona di una Rete pu&ograve; spendere 1 PM per raccoglierla. Tutti gli Eroi ottengono 5 PE. Le Reti possono essere scambiate come fossero oggetti.",
                                                        EN:"Each Objective token on the colored side represents a Net that can be used to capture a Roaming Monster (see below). Any Hero in the Zone of a Net can spend 1 MP to collect it. All Heroes gets 5 XP. Nets can be exchanged as if they were items.",
                                                        PL:"Każdy żeton Celu odsłonięty kolorową stroną reprezentuje Sieć, którą można wykorzystać do schwytania Grasującego Potwora (zobacz niżej). Dowolny Bohater w Strefie Sieci może wydać 1 PR, aby ją podnieść. Wszyscy Bohaterowie otrzymują 5 PD. Sieci można wymieniać jak przedmioty."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"Ciascun segnalino Obiettivo sul lato colorato rappresenta una Rete che pu&ograve; essere usata per catturare un Mostro Errante (vedere sotto). Un qualsiasi Eroe che si trovi nella Zona di una Rete pu&ograve; spendere 1 PM per raccoglierla. Tutti gli Eroi ottengono {label.miniCampaignObjectivesXp:split:tokensCount.objective::5} PE. Le Reti possono essere scambiate come fossero oggetti.",
                                                        EN:"Each Objective token on the colored side represents a Net that can be used to capture a Roaming Monster (see below). Any Hero in the Zone of a Net can spend 1 MP to collect it. All Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.objective::5} XP. Nets can be exchanged as if they were items.",
                                                        PL:"Każdy żeton Celu odsłonięty kolorową stroną reprezentuje Sieć, którą można wykorzystać do schwytania Grasującego Potwora (zobacz niżej). Dowolny Bohater w Strefie Sieci może wydać 1 PR, aby ją podnieść. Wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.objective::5} PD. Sieci można wymieniać jak przedmioty."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Catturare un Mostro",
                                                        EN:"Capture a Monster",
                                                        PL:"Schwytaj Potwora"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Un Eroe in possesso di una Rete (segnalino Obiettivo sul lato colorato) pu&ograve; tentare di catturare un Mostro Errante che si trovi nella sua Zona spendendo 1 azione e tirando 2 {symbol.orangeDie}. Se il numero di {symbol.sword} ottenuti &egrave; pari o superiore alla Salute rimanente del Mostro Errante, quel mostro &egrave; catturato. Rimuoverlo dal Dungeon e scartare la Rete usata; l'Eroe che lo ha catturato ottiene i PE e le ricompense previste come se avesse ucciso il Mostro Errante. Se il tentativo di cattura fallisce, la Rete non viene scartata. Una volta catturati {label.collectOptionalItems@2} Mostri Erranti {label.questVictory@0}.",
                                                        EN:"A Hero in possession of a Net (Objective token on the colored side) can attempt to capture a Roaming Monster that is in his Zone by spending 1 action and rolling 2 {symbol.orangeDie}. If the number of {symbol.sword} obtained is equal to or greater than the Roaming Monster's remaining Health, that monster is captured. Remove the monster from the Dungeon and discard the used Net; the Hero who captured it gains the expected XP and rewards as if he had killed the Roaming Monster. If the capture attempt fails, the Net is not discarded. Once captured {label.collectOptionalItems@2} Roaming Monsters {label.questVictory@0}.",
                                                        PL:"Bohater posiadający Sieć (żeton Celu odsłonięty kolorową stroną) może spróbować schwytać Grasującego Potwora znajdującego się w jego Strefie, wydając 1 akcję i rzucając 2 {symbol.orangeDie}. Jeśli liczba uzyskanych {symbol.sword} jest równa lub większa od pozostałego Zdrowia Grasującego Potwora, ten potwór zostaje schwytany. Usuń potwora z Podziemi i odrzuć użytą Sieć; Bohater, który go schwytał, zyskuje należne PD i nagrody, tak jakby zabił Grasującego Potwora. Jeśli próba schwytania się nie powiedzie, Sieci nie odrzuca się. Gdy schwytanych zostanie {label.collectOptionalItems@2} Grasujących Potworów, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "roaming-large" ],
                                            gameMode: [ "capture" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "capture" ],
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full", "mini" ],
                                            sideQuests:[
                                                {
                                                    tags:[
                                                        [ "visitAllRooms", "collectOptionalItems" ]
                                                    ]
                                                }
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
                                                    IT:"Elimina {boss.bossBadName@0}, che vuole mettere a tacere i suoi alleati",
                                                    EN:"Eliminate {boss.bossBadName@0}, who wants to silence his allies",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, który chce uciszyć swoich sojuszników"
                                                }
                                            }
                                        ],
                                        preparation:{
                                            IT:"<p>Rimuovere tutti i segnalini Obiettivo dall'inventario degli Eroi.</p>",
                                            EN:"<p>Remove all Objective tokens from the Heroes' inventories.</p>",
                                            PL:"<p>Usuń wszystkie żetony Celu z ekwipunku Bohaterów.</p>"
                                        },
                                        levelByTilesCount:{
                                            3:1,
                                            4:2,
                                            5:3,
                                            6:4
                                        }
                                    }
                                }
                            ]
                        },{
                            forCampaign:[ "2shots", "full", "nomini" ], // Not enough objectives for mini-campaign
                            forActs:[2],
                            forMaps:[2],
                            type:"collect",
                            objective:{
                                EN:"Collect a resource to open doors and find special Roaming Monsters. Eliminate them to win.",
                                PL:"Zbierz surowiec, aby otwierać drzwi i znajdować specjalne Grasujące Potwory. Wyeliminuj je, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura del Pack di Aggiornamento \"Discesa agli Inferi\"",
                                EN:"Inspired by the Upgrade Pack quest \"Stairway to Hell\"",
                                PL:"Zainspirowane misją z Pakietu Ulepszeń \"Schody do Piekła\""
                            },
                            suggestedTilesCount:6,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                onlyThing:[
                                                    {
                                                        IT:[ "C'&egrave; solo una cosa da fare:" ],
                                                        EN:[ "There's only one thing to do:" ],
                                                        PL:[ "Jest tylko jedno wyjście:" ]
                                                    },{
                                                        IT:[ "&Egrave; arrivato il momento: ora dovranno" ],
                                                        EN:[ "The time has come: now they will have to" ],
                                                        PL:[ "Nadszedł czas: teraz będą musieli" ]
                                                    },{
                                                        IT:[ "Non rimane altro che" ],
                                                        EN:[ "There's nothing left but to" ],
                                                        PL:[ "Nie pozostaje nic innego, jak" ]
                                                    }
                                                ],
                                                break:[
                                                    {
                                                        IT:[ "sabotare il rituale" ],
                                                        EN:[ "sabotage the ritual" ],
                                                        PL:[ "sabotować rytuał" ]
                                                    },{
                                                        IT:[ "interrompere la cerimonia" ],
                                                        EN:[ "interrupt the ceremony" ],
                                                        PL:[ "przerwać ceremonię" ]
                                                    },{
                                                        IT:[ "porre fine all'evocazione" ],
                                                        EN:[ "put an end to the summoning" ],
                                                        PL:[ "położyć kres przywoływaniu" ]
                                                    }
                                                ],
                                                and:[
                                                    {
                                                        IT:[ "e uccidere chiunque sia tanto stupido da mettersi sulla loro strada." ],
                                                        EN:[ "and kill anyone stupid enough to get in their way." ],
                                                        PL:[ "i zabić każdego, kto będzie na tyle głupi, by stanąć im na drodze." ]
                                                    },{
                                                        IT:[ "eliminando chiunque provi a fermarli." ],
                                                        EN:[ "and eliminate anyone who tries to stop them." ],
                                                        PL:[ "eliminując każdego, kto spróbuje ich powstrzymać." ]
                                                    },{
                                                        IT:[ "senza fermarsi davanti a nulla." ],
                                                        EN:[ "without stopping at anything." ],
                                                        PL:[ "nie zatrzymując się przed niczym." ]
                                                    }
                                                ],
                                                close:[
                                                    {
                                                        IT:[ "{label.enemies:capital@0} si sono rinchiusi in una camera." ],
                                                        EN:[ "{label.enemies:capital@0} locked themselves in a room." ],
                                                        PL:[ "{label.enemies:capital@0} zamknęli się w komnacie." ]
                                                    },{
                                                        IT:[ "{label.enemies:capital@0} si sono barricati da qualche parte." ],
                                                        EN:[ "{label.enemies:capital@0} barricaded themselves somewhere." ],
                                                        PL:[ "{label.enemies:capital@0} zabarykadowali się gdzieś." ]
                                                    },{
                                                        IT:[ "{label.enemies:capital@0} si trovano in una stanza sigillata." ],
                                                        EN:[ "{label.enemies:capital@0} are in a sealed room." ],
                                                        PL:[ "{label.enemies:capital@0} znajdują się w zapieczętowanej komnacie." ]
                                                    }
                                                ],
                                                mission:[
                                                    {
                                                        IT:[ "Gli eroi dovranno {label.lock@1} che impediscono loro di entrare" ],
                                                        EN:[ "The heroes will have to {label.lock@1} that prevent them from entering" ],
                                                        PL:[ "Bohaterowie będą musieli {label.lock@1}, które uniemożliwiają im wejście" ]
                                                    },{
                                                        IT:[ "Gli eroi dovranno trovare un modo per {label.lock@1}" ],
                                                        EN:[ "The heroes will have to find a way to {label.lock@1}" ],
                                                        PL:[ "Bohaterowie będą musieli znaleźć sposób, by {label.lock@1}" ]
                                                    },{
                                                        IT:[ "Gli eroi dovranno {label.lock@1}" ],
                                                        EN:[ "The heroes will have to {label.lock@1}" ],
                                                        PL:[ "Bohaterowie będą musieli {label.lock@1}" ]
                                                    }
                                                ],
                                                end:[
                                                    {
                                                        IT:[ "e porre fine a tutto questo una volta per tutte." ],
                                                        EN:[ "and put an end to all this once and for all." ],
                                                        PL:[ "i skończyć z tym raz na zawsze." ]
                                                    },{
                                                        IT:[ "e concludere la loro lunga avventura." ],
                                                        EN:[ "and end their long adventure." ],
                                                        PL:[ "i zakończyć swoją długą przygodę." ]
                                                    },{
                                                        IT:[ "e risolvere il problema alla radice." ],
                                                        EN:[ "and solve the root of the problem." ],
                                                        PL:[ "i rozwiązać problem u źródła." ]
                                                    }
                                                ],
                                                learn:[
                                                    {
                                                        IT:[ "Presto l'Oscurit&agrave; capir&agrave; che" ],
                                                        EN:[ "Soon the Darkness will understand that" ],
                                                        PL:[ "Wkrótce Mrok zrozumie, że" ]
                                                    },{
                                                        IT:[ "Il Male imparer&agrave; presto che" ],
                                                        EN:[ "Evil will learn soon that" ],
                                                        PL:[ "Zło szybko się przekona, że" ]
                                                    },{
                                                        IT:[ "I loro nemici impareranno a loro spese che" ],
                                                        EN:[ "Their enemies will learn to their cost that" ],
                                                        PL:[ "Ich wrogowie przekonają się na własnej skórze, że" ]
                                                    }
                                                ],
                                                lesson:[
                                                    {
                                                        IT:[ "gli Eroi sono pi&ugrave; pericolosi di quello che sembra." ],
                                                        EN:[ "the Heroes are more dangerous than they seem." ],
                                                        PL:[ "Bohaterowie są groźniejsi, niż się wydaje." ]
                                                    },{
                                                        IT:[ "anche il Bene sa mostrare i denti." ],
                                                        EN:[ "even the Good knows how to show its teeth." ],
                                                        PL:[ "nawet Dobro potrafi pokazać zęby." ]
                                                    },{
                                                        IT:[ "prendersela con i pi&ugrave; deboli non paga mai." ],
                                                        EN:[ "picking on the weakest never pays." ],
                                                        PL:[ "znęcanie się nad słabszymi nigdy się nie opłaca." ]
                                                    }
                                                ],
                                                enemies:[
                                                    {
                                                        IT:[ "gli sciamani", "gli Sciamani", "dagli Sciamani" ],
                                                        EN:[ "the shamans", "the Shamans", "by the Shamans" ],
                                                        PL:[ "szamani", "Szamani", "przez Szamanów" ]
                                                    },{
                                                        IT:[ "i sacerdoti", "i Sacerdoti", "dai Sacerdoti" ],
                                                        EN:[ "the priests", "the Priests", "by the Priests" ],
                                                        PL:[ "kapłani", "Kapłani", "przez Kapłanów" ]
                                                    },{
                                                        IT:[ "gli adepti", "gli Adepti", "dagli Adepti" ],
                                                        EN:[ "the followers", "the Followers", "by the Followers" ],
                                                        PL:[ "wyznawcy", "Wyznawcy", "przez Wyznawców" ]
                                                    }
                                                ],
                                                collecting:[
                                                    {
                                                        IT:[ "Gemme", "Trovare le Gemme", "Gemma" ],
                                                        EN:[ "Gems", "Finding the Gems", "Gem" ],
                                                        PL:[ "Klejnoty", "Znajdź Klejnoty", "Klejnot" ]
                                                    },{
                                                        IT:[ "Sfere", "Trovare le Sfere", "Sfera" ],
                                                        EN:[ "Spheres", "Finding the Spheres", "Sphere" ],
                                                        PL:[ "Sfery", "Znajdź Sfery", "Sfera" ]
                                                    },{
                                                        IT:[ "Chiavi", "Trovare le Chiavi", "Chiave" ],
                                                        EN:[ "Keys", "Finding the Keys", "Key" ],
                                                        PL:[ "Klucze", "Znajdź Klucze", "Klucz" ]
                                                    }
                                                ],
                                                doors:[
                                                    {
                                                        IT:[ "delle Porte di Cristallo", "le Porte di Cristallo", "Porte di Cristallo" ],
                                                        EN:[ "of the Crystal Doors", "the Crystal Doors", "Crystal Doors" ],
                                                        PL:[ "Kryształowych Drzwi", "Kryształowe Drzwi", "Kryształowe Drzwi" ]
                                                    },{
                                                        IT:[ "delle Porte Sigillate", "le Porte Sigillate", "Porte Sigillate" ],
                                                        EN:[ "of the Sealed Doors", "the Sealed Doors", "Sealed Doors" ],
                                                        PL:[ "Zapieczętowanych Drzwi", "Zapieczętowane Drzwi", "Zapieczętowane Drzwi" ]
                                                    },{
                                                        IT:[ "delle Porte d'Argento", "le Porte d'Argento", "Porte d'Argento" ],
                                                        EN:[ "of the Silver Doors", "the Silver Doors", "Silver Doors" ],
                                                        PL:[ "Srebrnych Drzwi", "Srebrne Drzwi", "Srebrne Drzwi" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                lock:[
                                                    {
                                                        IT:[ "sono sigillate magicamente", "distruggerne le serrature incantate" ],
                                                        EN:[ "are magically sealed", "destroy the enchanted locks" ],
                                                        PL:[ "są magicznie zapieczętowane", "zniszczyć zaklęte zamki" ]
                                                    },{
                                                        IT:[ "sono bloccate da dei meccanisimi", "sbloccarne i meccanismi" ],
                                                        EN:[ "are blocked by some mechanism", "unlock the mechanisms" ],
                                                        PL:[ "są zablokowane mechanizmami", "odblokować mechanizmy" ]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.doors:capital@1}"
                                        },{
                                            EN:"{label.enemies:capital@1}"
                                        },{
                                            EN:"{label.break:capital@0}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.onlyThing@0} {label.break@0} {label.and@0} {label.close@0} {label.mission@0} {label.end@0} {label.learn@0} {label.lesson@0}"
                                        }
                                    ],
                                    challenges:[
                                        { intensity:1, tag:"default" },
                                        { intensity:2, tag:"default" },
                                        { intensity:3, tag:"default" },
                                    ],
                                    objectivesHeader:[
                                        {
                                            IT:"Completate gli obiettivi nell'ordine indicato:",
                                            EN:"Complete the objectives in order:",
                                            PL:"Wykonaj cele w podanej kolejności:"
                                        }
                                    ],
                                    rules:[
                                        [
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Sconfiggere {label.enemies@1}",
                                                        EN:"Defeat {label.enemies@1}",
                                                        PL:"Pokonaj {label.enemies@1}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Uccidere entrambi i Mostri Erranti che vengono generati sui segnalini Obiettivo",
                                                        EN:"Kill both Roaming Monsters that spawn on Objective tokens",
                                                        PL:"Zabij oba Grasujące Potwory, które pojawiają się na żetonach Celu"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.doors@2}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Le 2 porte chiuse a chiave (contrassegnate in rosso) sulla mappa {label.lock@0}. Non possono essere aperte finch&eacute; gli Eroi non riescono a raccogliere 4 {label.collecting@0} <i>(vedere sotto)</i>.",
                                                        EN:"The 2 locked doors (marked in red) on the map {label.lock@0}. They cannot be opened until the Heroes manage to collect 4 {label.collecting@0} <i>(see below)</i>.",
                                                        PL:"2 zamknięte drzwi (oznaczone na czerwono) na mapie {label.lock@0}. Nie można ich otworzyć, dopóki Bohaterowie nie zbiorą 4 {label.collecting@0} <i>(zobacz niżej)</i>."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.collecting@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Dopo che un Eroe ha ucciso un Comandante o un Mostro Errante, tirare 1 {symbol.blackDie}. Con un risultato di {symbol.fang} gli Eroi trovano 1 {label.collecting@2}. Con un risultato di {symbol.fang}+{symbol.scratch}, gli Eroi trovano 2 {label.collecting@0}. Altrimenti, non accade nulla. Una volta raccolte 4 {label.collecting@0}, smettere di raccoglierle.",
                                                        EN:"After a Hero kills a Leader or a Roaming Monster, roll 1 {symbol.blackDie}. On a roll of {symbol.fang} the Heroes find 1 {label.collecting@2}. On a roll of {symbol.fang}+{symbol.scratch}, the Heroes find 2 {label.collecting@0}. Otherwise, nothing happens. Once you collect 4 {label.collecting@0}, stop collecting them.",
                                                        PL:"Gdy Bohater zabije Dowódcę lub Grasującego Potwora, rzuć 1 {symbol.blackDie}. Przy wyniku {symbol.fang} Bohaterowie znajdują 1 {label.collecting@2}. Przy wyniku {symbol.fang}+{symbol.scratch} Bohaterowie znajdują 2 {label.collecting@0}. W przeciwnym razie nic się nie dzieje. Gdy zbierzesz 4 {label.collecting@0}, przestań je zbierać."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Dopo che un Eroe ha ucciso un Comandante o un Mostro Errante, tirare 1 {symbol.blackDie}. Con un risultato di {symbol.fang} gli Eroi trovano 1 {label.collecting@2}. Con un risultato di {symbol.fang}+{symbol.scratch}, gli Eroi trovano 2 {label.collecting@0}. Altrimenti, non accade nulla. Per ogni {label.collecting@2} trovata ogni Eroe ottiene 3 PE. Una volta raccolte 4 {label.collecting@0}, smettere di raccoglierle.",
                                                        EN:"After a Hero kills a Leader or a Roaming Monster, roll 1 {symbol.blackDie}. On a roll of {symbol.fang} the Heroes find 1 {label.collecting@2}. On a roll of {symbol.fang}+{symbol.scratch}, the Heroes find 2 {label.collecting@0}. Otherwise, nothing happens. For each collected {label.collecting@2} all Heroes gets 3 XP. Once you collect 4 {label.collecting@0}, stop collecting them.",
                                                        PL:"Gdy Bohater zabije Dowódcę lub Grasującego Potwora, rzuć 1 {symbol.blackDie}. Przy wyniku {symbol.fang} Bohaterowie znajdują 1 {label.collecting@2}. Przy wyniku {symbol.fang}+{symbol.scratch} Bohaterowie znajdują 2 {label.collecting@0}. W przeciwnym razie nic się nie dzieje. Za każdy zebrany {label.collecting@2} wszyscy Bohaterowie otrzymują 3 PD. Gdy zbierzesz 4 {label.collecting@0}, przestań je zbierać."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.enemies:capital@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Quando 1 {label.doors@0} si apre, aprire entrambe {label.doors@1} e non pescare una carta Porta. Generare semplicemente 2 Mostri Erranti di Livello 5, 1 su ognuno dei 2 segnalini Obiettivo. Questi Mostri Erranti sono pi&ugrave; difficili da sconfiggere. Possiedono il doppio dell'ammontare di Salute indicato. Una volta sconfitti {label.questVictory@0}.",
                                                        EN:"When 1 {label.doors@0} is opened, open both {label.doors@1} and do not draw a Door card. Simply spawn 2 Level 5 Roaming Monsters, 1 on each of the 2 Objective tokens. These Roaming Monsters are harder to defeat. They have double the indicated amount of Health. When defeated {label.questVictory@0}.",
                                                        PL:"Gdy 1 {label.doors@0} zostają otwarte, otwórz obie {label.doors@1} i nie dobieraj karty Drzwi. Po prostu przyzwij 2 Grasujące Potwory Poziomu 5, po 1 na każdym z 2 żetonów Celu. Te Grasujące Potwory są trudniejsze do pokonania. Mają podwójną wskazaną liczbę Zdrowia. Gdy zostaną pokonane, {label.questVictory@0}."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Quando 1 {label.doors@0} si apre, aprire entrambe {label.doors@1} e non pescare una carta Porta. Generare semplicemente 2 {label.campaignBoss@1} 2 {label.campaignBoss@2}, 1 su ognuno dei 2 segnalini Obiettivo. Questi Mostri Erranti sono pi&ugrave; difficili da sconfiggere. Possiedono il doppio dell'ammontare di Salute indicato. Una volta sconfitti {label.questVictory@0}.",
                                                        EN:"When 1 {label.doors@0} is opened, open both {label.doors@1} and do not draw a Door card. Simply spawn 2 {label.campaignBoss@1} 2 {label.campaignBoss@2}, 1 on each of the 2 Objective tokens. These Roaming Monsters are harder to defeat. They have double the indicated amount of Health. When defeated {label.questVictory@0}.",
                                                        PL:"Gdy 1 {label.doors@0} zostają otwarte, otwórz obie {label.doors@1} i nie dobieraj karty Drzwi. Po prostu przyzwij 2 {label.campaignBoss@1} 2 {label.campaignBoss@2}, po 1 na każdym z 2 żetonów Celu. Te Grasujące Potwory są trudniejsze do pokonania. Mają podwójną wskazaną liczbę Zdrowia. Gdy zostaną pokonane, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "maze-huge" ],
                                            gameMode: [ "doubleBoss" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "huge" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "doubleBoss" ],
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full" ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms" ]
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
                                                    IT:"Elimina {boss.bossBadName@0}, evocato {label.enemies@2}",
                                                    EN:"Eliminate {boss.bossBadName@0}, summoned {label.enemies@2}",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, przyzwanego {label.enemies@2}"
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
                        },{
                            forCampaign:[ "2shots", "full", "nomini" ], // Not enough objectives for mini-campaign
                            forActs:[1,2],
                            forMaps:[1],
                            type:"towerDefense",
                            objective:{
                                EN:"Defend a zone from enemies.",
                                PL:"Broń strefy przed wrogami."
                            },
                            by:{
                                IT:"Ispirato all'avventura del Pack di Aggiornamento \"Il Labirinto dell'Oscurit&agrave;\"",
                                EN:"Inspired by the Upgrade Pack quest \"Maze of Darkness\"",
                                PL:"Zainspirowane misją z Pakietu Ulepszeń \"Labirynt Mroku\""
                            },
                            suggestedTilesCount:5,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                item:[
                                                    {
                                                        IT:[ "potenti artefatti", "il forziere pieno di artefatti", "l'Artefatto", "Caccia all'Artefatto" ],
                                                        EN:[ "powerful artifacts", "the chest full of artifacts", "the Artifact", "Artifact Hunt" ],
                                                        PL:[ "potężne artefakty", "skrzynia pełna artefaktów", "Artefakt", "Polowanie na Artefakt" ]
                                                    },{
                                                        IT:[ "gemme magiche", "la cassa piena di gemme magiche", "la Gemma", "Caccia alla Gemma" ],
                                                        EN:[ "magic gems", "the chest full of magic gems", "the Gem", "Gem Hunt" ],
                                                        PL:[ "magiczne klejnoty", "skrzynia pełna magicznych klejnotów", "Klejnot", "Polowanie na Klejnot" ]
                                                    },{
                                                        IT:[ "pergamene arcane", "la sacca piena di pergamene arcane", "la Pergamena", "Caccia alla Pergamena" ],
                                                        EN:[ "arcane scrolls", "the bag full of arcane scrolls", "the Scroll", "Scroll Hunt" ],
                                                        PL:[ "tajemne zwoje", "sakwa pełna tajemnych zwojów", "Zwój", "Polowanie na Zwój" ]
                                                    }
                                                ],
                                                barrier:[
                                                    {
                                                        IT:[ "Barriere Magiche", "sono Barriere Magiche", "le Barriere Magiche", "ogni Barriera", "una Barriera", "alla Barriera", "una Barriera Magica", "la Barriera pi&ugrave; vicina", "la Barriera", "verso di essa", "distrutta" ],
                                                        EN:[ "Magic Barriers", "are Magic Barriers", "Magic Barriers", "each Barrier", "a Barrier", "on the Barrier", "a Magic Barrier", "the closest Barrier", "the Barrier", "toward it", "destroyed" ],
                                                        PL:[ "Magiczne Bariery", "to Magiczne Bariery", "Magiczne Bariery", "każda Bariera", "Bariera", "na Barierze", "Magiczna Bariera", "najbliższa Bariera", "Bariera", "w jej stronę", "zniszczona" ]
                                                    },{
                                                        IT:[ "Piloni Protettivi", "sono Piloni Protettivi", "i Piloni Protettivi", "ogni Pilone", "un Pilone", "al Pilone", "un Pilone Protettivo", "il Pilone pi&ugrave; vicino", "il Pilone", "verso di esso", "distrutto" ],
                                                        EN:[ "Protective Pylons", "are Protective Pylons", "Protective Pylons", "each Pylon", "a Pylon", "on the Pylon", "a Protective Pylon", "the closest Pylon", "the Pylon", "toward it", "destroyed" ],
                                                        PL:[ "Ochronne Pylony", "to Ochronne Pylony", "Ochronne Pylony", "każdy Pylon", "Pylon", "na Pylonie", "Ochronny Pylon", "najbliższy Pylon", "Pylon", "w jego stronę", "zniszczony" ]
                                                    },{
                                                        IT:[ "Torrette Difensive", "sono Torrette Difensive", "le Torrette Difensive", "ogni Torretta", "una Torretta", "alla Torretta", "una Torretta Difensiva", "la Torretta pi&ugrave; vicina", "la Torretta", "verso di essa", "distrutta" ],
                                                        EN:[ "Defensive Turrets", "are Defensive Turrets", "Defensive Turrets", "each Turret", "a Turret", "on the Turret", "a Defensive Turret", "the closest Turret", "the Turret", "toward it", "destroyed" ],
                                                        PL:[ "Wieżyczki Obronne", "to Wieżyczki Obronne", "Wieżyczki Obronne", "każda Wieżyczka", "Wieżyczka", "na Wieżyczce", "Wieżyczka Obronna", "najbliższa Wieżyczka", "Wieżyczka", "w jej stronę", "zniszczona" ]
                                                    }
                                                ],
                                                interference:[
                                                    {
                                                        IT:[ "Sembra che le forze dell'Oscurit&agrave; alla fine siano venute a sapere delle interferenze degli eroi." ],
                                                        EN:[ "It seems that the forces of Darkness eventually learned of the heroes' interference." ],
                                                        PL:[ "Wygląda na to, że siły Mroku w końcu dowiedziały się o ingerencji bohaterów." ]
                                                    },{
                                                        IT:[ "I piani degli eroi sono stati scoperti." ],
                                                        EN:[ "The heroes' plans have been exposed." ],
                                                        PL:[ "Plany bohaterów zostały ujawnione." ]
                                                    },{
                                                        IT:[ "Gli eroi avevano un piano ben preciso ma non sono stati abbastanza scrupolosi nel mantenerlo segreto." ],
                                                        EN:[ "The heroes had a very specific plan but they were not scrupulous enough in keeping it secret." ],
                                                        PL:[ "Bohaterowie mieli bardzo konkretny plan, ale nie byli dość skrupulatni w utrzymaniu go w tajemnicy." ]
                                                    }
                                                ],
                                                purpose:[
                                                    {
                                                        IT:[ "Sapendo che gli eroi stanno accumulando {label.item@0}," ],
                                                        EN:[ "Knowing that the heroes are amassing {label.item@0}," ],
                                                        PL:[ "Wiedząc, że bohaterowie gromadzą {label.item@0}," ]
                                                    },{
                                                        IT:[ "Per qualche motivo, gli eroi sono alla ricerca di {label.item@0} per cui"],
                                                        EN:[ "The heroes are looking for {label.item@0} for some reason, so"],
                                                        PL:[ "Bohaterowie z jakiegoś powodu szukają {label.item@0}, więc"]
                                                    },{
                                                        IT:[ "Qualcuno ha visto gli eroi mentre facevano domande su dove trovare {label.item@0} e" ],
                                                        EN:[ "Someone saw the heroes asking questions about where to find {label.item@0} and" ],
                                                        PL:[ "Ktoś widział, jak bohaterowie wypytują, gdzie znaleźć {label.item@0}, i" ]
                                                    }
                                                ],
                                                trap:[
                                                    {
                                                        IT:[ "i nemici hanno trovato un modo per attirarli in trappola con l'inganno!" ],
                                                        EN:[ "the enemies have found a way to lure them into a trap by deception!" ],
                                                        PL:[ "wrogowie znaleźli sposób, by podstępem zwabić ich w pułapkę!" ]
                                                    },{
                                                        IT:[ "i nemici sono riusciti ad attirarli nella loro trappola mortale!" ],
                                                        EN:[ "the enemies managed to lure them into their deadly trap!" ],
                                                        PL:[ "wrogom udało się zwabić ich w swoją śmiertelną pułapkę!" ]
                                                    },{
                                                        IT:[ "i nemici hanno organizzato una trappola per attirarli nel bel mezzo del loro territorio!" ],
                                                        EN:[ "the enemies have set up a trap to lure them into the middle of their territory!" ],
                                                        PL:[ "wrogowie zastawili pułapkę, by zwabić ich w sam środek swojego terytorium!" ]
                                                    }
                                                ],
                                                onlyWay:[
                                                    {
                                                        IT:[ "C'&egrave; un solo modo per fuggirne:" ],
                                                        EN:[ "There is only one way to escape:" ],
                                                        PL:[ "Jest tylko jeden sposób, by uciec:" ]
                                                    },{
                                                        IT:[ "Ormai non possono pi&ugrave; fuggire. Devono"],
                                                        EN:[ "Now they can no longer escape. They have to" ],
                                                        PL:[ "Nie mogą już uciec. Muszą" ]
                                                    },{
                                                        IT:[ "Non hanno alcuno scampo. Per sopravvivere devono" ],
                                                        EN:[ "They have no escape. To survive they must" ],
                                                        PL:[ "Nie mają dokąd uciec. Aby przeżyć, muszą" ]
                                                    }
                                                ],
                                                survive:[
                                                    {
                                                        IT:[ "sopravvivere a questa battaglia e proteggere {label.item@1}!" ],
                                                        EN:[ "survive this battle and protect {label.item@1}!" ],
                                                        PL:[ "przetrwać tę bitwę i ochronić {label.item@1}!" ]
                                                    },{
                                                        IT:[ "proteggere {label.item@1} senza lasciarci la pelle!" ],
                                                        EN:[ "protect {label.item@1} without killing us!" ],
                                                        PL:[ "ochronić {label.item@1}, nie tracąc przy tym życia!" ]
                                                    },{
                                                        IT:[ "rimanere vivi e difendere {label.item@1}!" ],
                                                        EN:[ "stay alive and defend {label.item@1}!" ],
                                                        PL:[ "pozostać przy życiu i obronić {label.item@1}!" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                spareItem:[
                                                    {
                                                        IT:[ "riescono a difendere {label.barrier@2}", "almeno {label.barrier@6} non venga {label.barrier@10} (al momento della vittoria deve esserci almeno {label.barrier@6} non {label.barrier@10})" ],
                                                        EN:[ "manage to defend the {label.barrier@2}", "at least {label.barrier@6} is not {label.barrier@10} (at the time of victory there must be at least {label.barrier@6} not {label.barrier@10})" ],
                                                        PL:[ "zdołają obronić {label.barrier@2}", "co najmniej {label.barrier@6} nie zostanie {label.barrier@10} (w chwili zwycięstwa musi pozostać co najmniej {label.barrier@6} nie {label.barrier@10})" ]
                                                    }
                                                ],
                                                collectAllItems:[
                                                    {
                                                        IT:[ "a raccogliere tutto il bottino", "raccogliendo tutti i Segnalini Bottino sulla tessera centrale ({tileLabel.first})" ],
                                                        EN:[ "to collect all the loot", "collecting all the Loot Tokens on the central Tile ({tileLabel.first})"],
                                                        PL:[ "zebrać cały łup", "zbierając wszystkie żetony Łupu na centralnym Kafelku ({tileLabel.first})"],
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                           EN:"{label.item:capital@3}"
                                        },{
                                            EN:"{label.barrier:capital@2}"
                                        },{
                                            EN:"{label.item:capital@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.interference@0} {label.purpose@0} {label.trap@0} {label.onlyWay@0} {label.survive@0}"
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
                                                        IT:"Proteggere {label.item@2}",
                                                        EN:"Defend {label.item@2}",
                                                        PL:"Broń {label.item@2}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Se c'&egrave; un Nemico nella Zona con il segnalino Obiettivo sul lato colorato all'inizio della Fase dei Nemici, la Missione termina con una sconfitta",
                                                        EN:"If there is an Enemy in the Zone with the Objective token on its colored side at the start of the Enemy Phase, the Mission ends in defeat",
                                                        PL:"Jeśli na początku Fazy Wrogów w Strefie z żetonem Celu odsłoniętym kolorową stroną znajduje się Wróg, Misja kończy się porażką"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Uccidere tutti i Nemici",
                                                        EN:"Eliminate all Enemies",
                                                        PL:"Wyeliminuj wszystkich Wrogów",
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Una volta che i Nemici hanno smesso di generarsi, uccidere tutti i Nemici per {label.questVictory@1}",
                                                        EN:"Once Enemies stop spawning, kill all Enemies to {label.questVictory@1}",
                                                        PL:"Gdy Wrogowie przestaną się pojawiać, zabij wszystkich Wrogów, aby {label.questVictory@1}"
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
                                                        PL:"Przygotowanie Specjalne"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Collocare il segnalino Tesoro Raro, che solitamente si aggiunge nel 4&deg; round, nel sacchetto dei Tesori. Quando il tracciato Oscurit&agrave; raggiunge il 4&deg; round, evitare semplicemente di aggiungere il segnalino Tesoro Raro (collocare un segnalino Clessidra sopra l'icona Tesoro Raro sul tracciato Oscurit&agrave; come promemoria). Aggiungere i segnalini Tesoro al 6&deg; e 8&deg; round come di norma."+
                                                        "<p>Generare 1 Orda su ognuno dei 4 Portali. Collocare in ognuna delle Zone delle Camere con almeno 1 Porta della Tessera centrale ({tileLabel.first}) un ammontare di segnalini Tesoro estratti dal sacchetto in base al numero dei giocatori:</p>"+
                                                        "<ul>"+
                                                        "<li>1-2 Eroi: 1 segnalino Tesoro per Zona</li>"+
                                                        "<li>3-4 Eroi: 2 segnalini Tesoro per Zona</li>"+
                                                        "<li>5-6 Eroi: 3 segnalini Tesoro per Zona</li>"+
                                                        "</ul>"+
                                                        "<p>Collocare i segnalini Corruzione sulla 2&deg;, 4&deg;, 6&deg; e 8&deg; casella del tracciato Oscurit&agrave;. Collocare, inoltre, un segnalino Generazione sulla 3&deg;, 7&deg; e 9&deg; casella del tracciato Oscurit&agrave;.",
                                                        EN:"Place the Rare Treasure token, which is usually added in the 4th round, into the Treasure bag. When the Darkness track reaches the 4th round, simply do not add the Rare Treasure token (place an Hourglass token over the Rare Treasure icon on the Darkness track as a reminder.) Add Treasure tokens on the 6th and 8th rounds as normal."+
                                                        "<p>Generate 1 Horde on each of the 4 Portals. Place an amount of Treasure tokens drawn from the bag based on the number of players in each of the Zones of the Chambers with at least 1 Door of the central Tile ({tileLabel.first}):</p> "+
                                                        "<ul>"+
                                                        "<li>1-2 Heroes: 1 Treasure token per Zone</li>"+
                                                        "<li>3-4 Heroes: 2 Treasure tokens per Zone</li>"+
                                                        "<li>5-6 Heroes: 3 Treasure tokens per Zone</li>"+
                                                        "</ul>"+
                                                        "<p>Place the Corruption tokens on the 2nd, 4th, 6th, and 8th spaces of the Darkness track. Additionally, place a Spawn token on the 3rd, 7th, and 9th spaces of the Darkness track.",
                                                        PL:"Umieść żeton Rzadkiego Skarbu, który zwykle dodaje się w 4. rundzie, do woreczka Skarbów. Gdy tor Mroku osiągnie 4. rundę, po prostu nie dodawaj żetonu Rzadkiego Skarbu (umieść żeton Klepsydry na ikonie Rzadkiego Skarbu na torze Mroku jako przypomnienie). Dodaj żetony Skarbu w 6. i 8. rundzie jak zwykle."+
                                                        "<p>Przyzwij 1 Hordę na każdym z 4 Portali. W każdej ze Stref Komnat z co najmniej 1 Drzwiami centralnego Kafelka ({tileLabel.first}) umieść liczbę żetonów Skarbu wyciągniętych z woreczka w zależności od liczby graczy:</p> "+
                                                        "<ul>"+
                                                        "<li>1-2 Bohaterów: 1 żeton Skarbu na Strefę</li>"+
                                                        "<li>3-4 Bohaterów: 2 żetony Skarbu na Strefę</li>"+
                                                        "<li>5-6 Bohaterów: 3 żetony Skarbu na Strefę</li>"+
                                                        "</ul>"+
                                                        "<p>Umieść żetony Spaczenia na 2., 4., 6. i 8. polu toru Mroku. Dodatkowo umieść żeton Przyzwania na 3., 7. i 9. polu toru Mroku.",
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Generare 1 Orda su ognuno dei 4 Portali. Collocare in ognuna delle Zone delle Camere con almeno 1 Porta della Tessera centrale ({tileLabel.first}) 1 Segnalino Bottino."+
                                                        "<p>Collocare i segnalini Corruzione sulla 2&deg;, 4&deg;, 6&deg; e 8&deg; casella del tracciato Oscurit&agrave;. Collocare, inoltre, un segnalino Generazione sulla 3&deg;, 7&deg; e 9&deg; casella del tracciato Oscurit&agrave;.",
                                                        EN:"Generate 1 Horde on each of the 4 Portals. Place 1 Loot Token in each of the Zones of the Chambers with at least 1 Door of the central Tile ({tileLabel.first})."+
                                                        "<p>Place the Corruption tokens on the 2nd, 4th, 6th, and 8th spaces of the Darkness track. Additionally, place a Spawn token on the 3rd, 7th, and 9th spaces of the Darkness track.",
                                                        PL:"Przyzwij 1 Hordę na każdym z 4 Portali. W każdej ze Stref Komnat z co najmniej 1 Drzwiami centralnego Kafelka ({tileLabel.first}) umieść 1 żeton Łupu."+
                                                        "<p>Umieść żetony Spaczenia na 2., 4., 6. i 8. polu toru Mroku. Dodatkowo umieść żeton Przyzwania na 3., 7. i 9. polu toru Mroku."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Nessun Rinforzo Extra",
                                                        EN:"No Extra Reinforcement",
                                                        PL:"Bez Dodatkowych Posiłków"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Ignorare tutte le capacit&agrave; o gli effetti dei Nemici che generano Orde extra o Mostri Erranti extra.",
                                                        EN:"Ignore any Enemy abilities or effects that generate extra Mobs or extra Roaming Monsters.",
                                                        PL:"Ignoruj wszystkie zdolności i efekty Wrogów, które przyzywają dodatkowe Zgraje lub dodatkowe Grasujące Potwory."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Ondate di Nemici",
                                                        EN:"Enemy Waves",
                                                        PL:"Fale Wrogów"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Per questa Missione, ignorare qualsiasi generazione dal tracciato Oscurit&agrave;. Invece, ogni volta che il tracciato Oscurit&agrave; raggiunge una casella con un segnalino, scartare quel segnalino e risolvere l'effetto corrispondente:"+
                                                        "<ul>"+
                                                        "<li><b>Segnalino Corruzione:</b> Generare 1 Mostro Errante sul Portale dei Mostri Erranti. Fatto questo, scambiare la posizione del Portale dei Mostri Erranti con il Portale successivo in senso orario. Il Portale dei Mostri Erranti passa alle Tessere seguenti:"+
                                                        "<ul>"+
                                                        "<li>Round 2: {tileLabel.second}</li>"+
                                                        "<li>Round 4: {tileLabel.third}</li>"+
                                                        "<li>Round 6: {tileLabel.fourth}</li>"+
                                                        "<li>Round 8: {tileLabel.fifth}</li>"+
                                                        "</ul>"+
                                                        "</li>"+
                                                        "<li><b>Segnalino Generazione:</b> Generare 1 Orda su ognuno dei 4 Portali. Collocare in ognuna delle Zone delle Camere della Tessera centrale ({tileLabel.first}) un ammontare di segnalini Tesoro estratti dal sacchetto in base al numero degli Eroi:"+
                                                        "<ul>"+
                                                        "<li><b>1-2 Eroi:</b> 1 segnalino Tesoro per Zona</li>"+
                                                        "<li><b>3-4 Eroi:</b> 2 segnalini Tesoro per Zona</li>"+
                                                        "<li><b>5-6 Eroi:</b> 3 segnalini Tesoro per Zona</li>"+
                                                        "</ul>"+
                                                        "</li>"+
                                                        "</ul>",
                                                        EN:"For this Mission, ignore any spawns from the Darkness track. Instead, whenever the Darkness track reaches a space with a token, discard that token and resolve the corresponding effect:"+
                                                        "<ul>"+
                                                        "<li><b>Corruption Token:</b> Spawn 1 Roaming Monster on the Roaming Monster Portal. Once this is done, swap the location of the Roaming Monster Portal with the next Portal clockwise. The Roaming Monster Portal switches to the following tiles:"+
                                                        "<ul>"+
                                                        "<li>Round 2: {tileLabel.second}</li>"+
                                                        "<li>Round 4: {tileLabel.third}</li>"+
                                                        "<li>Round 6: {tileLabel.fourth}</li>"+
                                                        "<li>Round 8: {tileLabel.fifth}</li>"+
                                                        "</ul>"+
                                                        "</li>"+
                                                        "<li><b>Spawn Token:</b> Spawn 1 Horde on each of the 4 Portals. Place an amount of Treasure tokens taken from the bag in each of the Chamber Zones of the central Tile ({tileLabel.first}) based on the number of Heroes:"+
                                                        "<ul>"+
                                                        "<li><b>1-2 Heroes:</b> 1 Treasure token per Zone</li>"+
                                                        "<li><b>3-4 Heroes:</b> 2 Treasure tokens per Zone</li>"+
                                                        "<li><b>5-6 Heroes:</b> 3 Treasure tokens per Zone</li>"+
                                                        "</ul>"+
                                                        "</li>"+
                                                        "</ul>",
                                                        PL:"W tej Misji ignoruj wszelkie przyzwania z toru Mroku. Zamiast tego, gdy tor Mroku osiągnie pole z żetonem, odrzuć ten żeton i rozpatrz odpowiedni efekt:"+
                                                        "<ul>"+
                                                        "<li><b>Żeton Spaczenia:</b> Przyzwij 1 Grasującego Potwora w Portalu Grasujących Potworów. Gdy to zrobisz, zamień położenie Portalu Grasujących Potworów z następnym Portalem zgodnie z ruchem wskazówek zegara. Portal Grasujących Potworów przenosi się na następujące kafelki:"+
                                                        "<ul>"+
                                                        "<li>Runda 2: {tileLabel.second}</li>"+
                                                        "<li>Runda 4: {tileLabel.third}</li>"+
                                                        "<li>Runda 6: {tileLabel.fourth}</li>"+
                                                        "<li>Runda 8: {tileLabel.fifth}</li>"+
                                                        "</ul>"+
                                                        "</li>"+
                                                        "<li><b>Żeton Przyzwania:</b> Przyzwij 1 Hordę na każdym z 4 Portali. W każdej ze Stref Komnat centralnego Kafelka ({tileLabel.first}) umieść liczbę żetonów Skarbu wyciągniętych z woreczka w zależności od liczby Bohaterów:"+
                                                        "<ul>"+
                                                        "<li><b>1-2 Bohaterów:</b> 1 żeton Skarbu na Strefę</li>"+
                                                        "<li><b>3-4 Bohaterów:</b> 2 żetony Skarbu na Strefę</li>"+
                                                        "<li><b>5-6 Bohaterów:</b> 3 żetony Skarbu na Strefę</li>"+
                                                        "</ul>"+
                                                        "</li>"+
                                                        "</ul>",
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.barrier@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo sul lato grigio {label.barrier@1} che bloccano i Nemici e impediscono loro di lasciare quella Zona. I Nemici bersagliano {label.barrier@2} come se bersagliassero gli Eroi, e {label.barrier@3} possiede 5 Salute. Ogni volta che un Nemico attacca {label.barrier@4}, non tirare i dadi come in un combattimento regolare. Infliggere invece 1 Ferita {label.barrier@5}.",
                                                        EN:"The Objective tokens on the gray side {label.barrier@1} that block Enemies and prevent them from leaving that Zone. Enemies target le Barriere Magiche {label.barrier@2} as if they were targeting Heroes, and {label.barrier@3} has 5 Health. Whenever an Enemy attacks {label.barrier@4}, do not roll dice as in regular combat. Instead, inflict 1 Wound {label.barrier@5}.",
                                                        PL:"Żetony Celu odsłonięte szarą stroną {label.barrier@1}, które blokują Wrogów i uniemożliwiają im opuszczenie tej Strefy. Wrogowie obierają za cel {label.barrier@2}, tak jakby obierali za cel Bohaterów, a {label.barrier@3} ma 5 Zdrowia. Gdy Wróg atakuje {label.barrier@4}, nie rzucaj kośćmi jak w zwykłej walce. Zamiast tego zadaj 1 Ranę {label.barrier@5}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.item@3}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"In questa Missione, invece dell'attivazione regolare, tutti i Nemici, inclusi i Mostri Erranti, devono seguire un comportamento diverso. Effettuano 2 azioni. Per ogni azione, controllare le condizioni seguenti. Se la prima viene soddisfatta, effettuare quella. Altrimenti, passare alla condizione successiva, finch&eacute; non se ne soddisfa una."+
                                                        "<ul>"+
                                                        "<li><b>Se c'&egrave; {label.barrier@6} tra il Nemico e il segnalino Obiettivo sul lato colorato:</b> Il Nemico considera {label.barrier@7} come suo bersaglio per attaccare o muoversi. Questo significa che pu&ograve; attaccare {label.barrier@8}, se si trova a gittata. Altrimenti si muove di 1 Zona {label.barrier@9} (ignorando eventuali Eroi).</li>"+
                                                        "<li><b>Se c'&egrave; almeno 1 Eroe tra il Nemico e il segnalino Obiettivo sul lato colorato:</b> Il Nemico considera l'Eroe pi&ugrave; vicino come suo bersaglio per attaccare o muoversi.</li>"+
                                                        "<li><b>Altrimenti:</b> Il Nemico si muove di 1 Zona verso il segnalino Obiettivo sul lato colorato."+
                                                        "</ul>"+
                                                        "<p>Se, all'inizio della Fase dei Nemici, c'&egrave; un Nemico nella Zona del segnalino Obiettivo sul lato colorato, la Missione termina con una sconfitta.</p>",
                                                        EN:"In this Mission, instead of the regular activation, all Enemies, including Roaming Monsters, must follow a different behavior. They perform 2 actions. For each action, check the following conditions. If the first one is met, perform that one. Otherwise, move on to the next condition until one is satisfied."+
                                                        "<ul>"+
                                                        "<li><b>If there is {label.barrier@6} between the Enemy and the Objective token on the colored side:</b> The Enemy treats {label.barrier@7} as its target to attack or move. This means it can attack {label.barrier@8}, if within range. Otherwise, move 1 Zone {label.barrier@9} (ignoring any Heroes).</li>"+
                                                        "<li><b>If there is at least 1 Hero between the Enemy and the Objective token on the colored side:</b> The Enemy treats the closest Hero as its target to attack or move.</li>" +
                                                        "<li><b>Otherwise:</b> The Enemy moves 1 Zone toward the Objective token on the colored side."+
                                                        "</ul>"+
                                                        "<p>If, at the start of the Enemy Phase, there is an Enemy in the Zone of the Objective token on the colored side, the Mission ends in defeat.</p>",
                                                        PL:"W tej Misji, zamiast zwykłej aktywacji, wszyscy Wrogowie, w tym Grasujące Potwory, muszą kierować się innym zachowaniem. Wykonują 2 akcje. Dla każdej akcji sprawdź następujące warunki. Jeśli pierwszy jest spełniony, wykonaj go. W przeciwnym razie przejdź do kolejnego warunku, aż jeden zostanie spełniony."+
                                                        "<ul>"+
                                                        "<li><b>Jeśli między Wrogiem a żetonem Celu odsłoniętym kolorową stroną znajduje się {label.barrier@6}:</b> Wróg traktuje {label.barrier@7} jako swój cel do ataku lub ruchu. Oznacza to, że może zaatakować {label.barrier@8}, jeśli jest w zasięgu. W przeciwnym razie porusza się o 1 Strefę {label.barrier@9} (ignorując wszystkich Bohaterów).</li>"+
                                                        "<li><b>Jeśli między Wrogiem a żetonem Celu odsłoniętym kolorową stroną znajduje się co najmniej 1 Bohater:</b> Wróg traktuje najbliższego Bohatera jako swój cel do ataku lub ruchu.</li>" +
                                                        "<li><b>W przeciwnym razie:</b> Wróg porusza się o 1 Strefę w stronę żetonu Celu odsłoniętego kolorową stroną."+
                                                        "</ul>"+
                                                        "<p>Jeśli na początku Fazy Wrogów w Strefie żetonu Celu odsłoniętego kolorową stroną znajduje się Wróg, Misja kończy się porażką.</p>"
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "towerDefense" ],
                                            gameMode: [ "towerDefense" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "none" ],
                                            skin:[ "default" ],
                                            size: [ "none" ],
                                            bridges:[ "none" ],
                                            corridors: [ "towerDefense" ],
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full" ],
                                            sideQuests:[
                                                {
                                                    tags:[
                                                        [ "spareItem", "collectAllItems" ]
                                                    ]
                                                }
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
                                                    IT:"Sconfiggere il Generale dell'Armata",
                                                    EN:"Defeat the Army General",
                                                    PL:"Pokonaj Generała Armii",
                                                },
                                                summary:{
                                                    IT:"Elimina {boss.bossBadName@0}",
                                                    EN:"Eliminate {boss.bossBadName@0}",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}"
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