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
            id:"quests-hellscape",
            needs:[ "quests-default", "md2-hellscape" ],
            provides:[ "quests", "quests-hellscape", "untranslated-fr" ],
            label:{
                EN:"MD2: Hellscape inspired quest models",
                PL:"MD2: Hellscape — inspirowane modele misji"
            },
            content:[
                {
                    type:"quests",
                    data:[
                        {
                            forCampaign:[ "2shots", "full", "nomini" ], // Not enough objectives for mini-campaign
                            forMaps:[2],
                            type:"finalBoss",
                            objective:{
                                EN:"Separated Heroes must gather to a zone and beat a Roaming Monster to win.",
                                PL:"Rozdzieleni Bohaterowie muszą zebrać się w jednej strefie i pokonać Grasującego Potwora, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Hellscape \"Hellscape\"",
                                EN:"Inspired by the Hellscape quest \"Hellscape\"",
                                PL:"Zainspirowane misją z Hellscape \"Hellscape\""
                            },
                            suggestedTilesCount:5,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                problem:[
                                                    {
                                                        IT:[ "Qualcosa &egrave; andato storto con l'ultimo portale! Ci siamo persi e" ],
                                                        EN:[ "Something went wrong with the last portal! We got lost and" ],
                                                        PL:[ "Coś poszło nie tak z ostatnim portalem! Zgubiliśmy się i" ]
                                                    },{
                                                        IT:[ "Non ricordiamo cosa sia successo. Appena abbiamo riaperto gli occhi ci siamo accorti che" ],
                                                        EN:[ "We don't remember what happened. As soon as we reopened our eyes we realized that" ],
                                                        PL:[ "Nie pamiętamy, co się stało. Gdy tylko otworzyliśmy oczy, zdaliśmy sobie sprawę, że" ]
                                                    },{
                                                        IT:[ "Quella di separarci nella foresta non &egrave; stata una buona idea..." ],
                                                        EN:[ "Separating us in the forest wasn't a good idea..." ],
                                                        PL:[ "Rozdzielenie się w lesie nie było dobrym pomysłem..." ]
                                                    }
                                                ],
                                                lost:[
                                                    {
                                                        IT:[ "ora siamo separati gli uni dagli altri!", "Separati!" ],
                                                        EN:[ "we are now separated from each other!", "Separated!" ],
                                                        PL:[ "teraz jesteśmy oddzieleni od siebie!", "Rozdzieleni!" ]
                                                    },{
                                                        IT:[ "qualche forza misteriosa deve averci separato!", "La Forza Misteriosa" ],
                                                        EN:[ "some mysterious force must have separated us!", "The Mysterious Force" ],
                                                        PL:[ "jakaś tajemnicza siła musiała nas rozdzielić!", "Tajemnicza Siła" ]
                                                    },{
                                                        IT:[ "non capiamo dove siamo finiti!", "Dove siamo finiti?" ],
                                                        EN:[ "we don't understand where we ended up!", "Where have we ended up?" ],
                                                        PL:[ "nie rozumiemy, gdzie się znaleźliśmy!", "Gdzie się znaleźliśmy?" ]
                                                    }
                                                ],
                                                guard:[
                                                    {
                                                        IT:[ "C'&egrave; un Mostro Errante che fa la guardia all'unica via d'uscita" ],
                                                        EN:[ "There is a Roaming Monster guarding the only way out" ],
                                                        PL:[ "Grasujący Potwór pilnuje jedynego wyjścia" ]
                                                    },{
                                                        IT:[ "Si narra che da queste parti si trovi una tremenda creaturea" ],
                                                        EN:[ "It is said that in these parts there is a terrible creature" ],
                                                        PL:[ "Podobno w tych stronach grasuje straszliwe stworzenie" ]
                                                    },{
                                                        IT:[ "Qualcosa di terribile si aggira tra queste mura" ],
                                                        EN:[ "Something terrible is lurking within these walls" ],
                                                        PL:[ "Coś strasznego czai się w tych murach" ]
                                                    }
                                                ],
                                                avoid:[
                                                    {
                                                        IT:[ "e non possiamo rischiare che ci segua." ],
                                                        EN:[ "and we can't risk him following us." ],
                                                        PL:[ "i nie możemy ryzykować, że pójdzie za nami." ]
                                                    },{
                                                        IT:[ "e non abbiamo altra scelta che affrontarla." ],
                                                        EN:[ "and we have no choice but to face it." ],
                                                        PL:[ "i nie mamy wyboru — musimy stawić mu czoła." ]
                                                    },{
                                                        IT:[ "e potrebbe essere l'obiettivo che cercavamo da tempo." ],
                                                        EN:[ "and it could be the goal we've been looking for for some time." ],
                                                        PL:[ "i może to być cel, którego od dawna szukaliśmy." ]
                                                    }
                                                ],
                                                objective:[
                                                    {
                                                        IT:[ "Dobbiamo riunirci e sopprimere il mostro" ],
                                                        EN:[ "We must gather and eliminate the monster" ],
                                                        PL:[ "Musimy się zebrać i wyeliminować potwora" ],
                                                    },{
                                                        IT:[ "Dovremo affrontare una durissima battaglia" ],
                                                        EN:[ "We will have to face a very tough battle" ],
                                                        PL:[ "Będziemy musieli stoczyć bardzo ciężką bitwę" ]
                                                    },{
                                                        IT:[ "Non possiamo farcela da soli... Dobbiamo ritrovarci" ],
                                                        EN:[ "We can't do it alone... We have to reunite" ],
                                                        PL:[ "Nie damy rady sami... Musimy się zjednoczyć" ]
                                                    }
                                                ],
                                                goal:[
                                                    {
                                                        IT:[ "prima di tornare a casa!" ],
                                                        EN:[ "before going home!" ],
                                                        PL:[ "zanim wrócimy do domu!" ]
                                                    },{
                                                        IT:[ "per poter porre fine a tutto questo!" ],
                                                        EN:[ "to be able to put an end to all this!" ],
                                                        PL:[ "aby położyć temu wszystkiemu kres!" ]
                                                    },{
                                                        IT:[ "o per il Regno non ci sar&agrave; speranza!" ],
                                                        EN:[ "or there will be no hope for the Kingdom!" ],
                                                        PL:[ "albo nie będzie już nadziei dla Królestwa!" ]
                                                    }
                                                ],
                                                gate:[
                                                    {
                                                        IT:[ "Portale Arcano", "Portali Arcani", "i", "un", "il suo portale", "unicamente il proprio portale" ],
                                                        EN:[ "Arcane Portal", "Arcane Portals", "the", "an", "his portal", "their own portal only" ],
                                                        PL:[ "Arkaniczny Portal", "Arkaniczne Portale", "", "", "jego portal", "wyłącznie własny portal" ]
                                                    },{
                                                        IT:[ "Teletrasporto", "Teletrasporti", "i", "un", "il suo teletrasporto", "unicamente il proprio teletrasporto" ],
                                                        EN:[ "Teleporter", "Teleporters", "the", "a", "his teleporter", "their own teleporter only" ],
                                                        PL:[ "Teleporter", "Teleportery", "", "", "jego teleporter", "wyłącznie własny teleporter" ]
                                                    },{
                                                        IT:[ "Specchio Incantato", "Specchi Incantati", "gli", "uno", "il suo specchio", "unicamente il proprio specchio" ],
                                                        EN:[ "Enchanted Mirror", "Enchanted Mirrors", "the", "an", "his mirror", "their own mirror only" ],
                                                        PL:[ "Zaczarowane Lustro", "Zaczarowane Lustra", "", "", "jego lustro", "wyłącznie własne lustro" ]
                                                    }
                                                ],
                                                cliffhanger:[
                                                    {
                                                        IT:[ "L'Interferenza Oscura" ],
                                                        EN:[ "The Dark Interference" ],
                                                        PL:[ "Mroczna Ingerencja" ]
                                                    },{
                                                        IT:[ "Il Combattimento Finale" ],
                                                        EN:[ "The Final Battle" ],
                                                        PL:[ "Ostateczna Bitwa" ]
                                                    },{
                                                        IT:[ "L'Ultima Prova" ],
                                                        EN:[ "The Last Challenge" ],
                                                        PL:[ "Ostatnia Próba" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                noDoor:[
                                                    {
                                                        IT:[ "{label.gate@5}" ],
                                                        EN:[ "{label.gate@5}" ]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.cliffhanger@0}"
                                        },{
                                            EN:"{label.gate:capital@2} {label.gate:capital@1}"
                                        },{
                                            EN:"{label.lost:capital@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.problem@0} {label.lost@0} {label.guard@0} {label.avoid@0} {label.objective@0} {label.goal@0}"
                                        }
                                    ],
                                    objectivesHeader:[
                                        {
                                            IT:"Completate gli obiettivi nell'ordine indicato:",
                                            EN:"Complete the objectives in order:",
                                            PL:"Wykonajcie cele w podanej kolejności:"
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
                                                        IT:"L'Adunanza",
                                                        EN:"The Gathering",
                                                        PL:"Zbiórka"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Tutti gli Eroi devono raggiungere la Tessera {tileLabel.center}",
                                                        EN:"All Heroes must reach the {tileLabel.center} tile",
                                                        PL:"Wszyscy Bohaterowie muszą dotrzeć na Kafelek {tileLabel.center}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Sconfiggere il Mostro",
                                                        EN:"Defeating the Monster",
                                                        PL:"Pokonanie Potwora"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Sconfiggere il Mostro Errante Finale",
                                                        EN:"Defeating the Final Roaming Monster",
                                                        PL:"Pokonanie Finałowego Grasującego Potwora"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Separati",
                                                        EN:"Separated",
                                                        PL:"Rozdzieleni"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"In questa Missione, gli Eroi partono separati e ogni giocatore deve collocare il proprio Eroe in una Zona di Partenza diversa. In una partita a 5 o 6 Eroi, 1 o 2 Zone di Partenza possono contenere un massimo di 2 Eroi. A tutti i fini (facendo eccezione per il Mostro Errante Finale), considerate la Missione come se soltanto 2 Eroi stessero giocando.<p>In una partita a meno di 4 Eroi, rimuovete abbastanza Tessere in modo che restino solo la Tessera del Boss ({tileLabel.center}) pi&ugrave; 1 Tessera per Eroe. Non rimuovete la tessera {tileLabel.first}.</p>",
                                                        EN:"In this Mission, the Heroes start separately and each player must place their Hero in a different Starting Zone. In a game with 5 or 6 Heroes, 1 or 2 Starting Zones can contain a maximum of 2 Heroes. For any purposes (except for the Final Roaming Monster), treat the Mission as if only 2 Heroes were playing.<p>In a game with fewer than 4 Heroes, remove enough Tiles so that only the Boss Tile remains ({tileLabel.center}) plus 1 Tile per Hero. Do not remove the {tileLabel.first} tile.</p>",
                                                        PL:"W tej Misji Bohaterowie zaczynają osobno i każdy gracz musi umieścić swojego Bohatera w innej Strefie Startowej. W grze z 5 lub 6 Bohaterami 1 lub 2 Strefy Startowe mogą pomieścić maksymalnie 2 Bohaterów. Do wszelkich celów (z wyjątkiem Finałowego Grasującego Potwora) traktujcie Misję tak, jakby grało tylko 2 Bohaterów.<p>W grze z mniej niż 4 Bohaterami usuńcie tyle Kafelków, aby pozostał tylko Kafelek Bossa ({tileLabel.center}) plus 1 Kafelek na Bohatera. Nie usuwajcie Kafelka {tileLabel.first}.</p>"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Nota",
                                                        EN:"Note",
                                                        PL:"Uwaga"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Le Orde vengono generate soltanto con 2 Gregari e il proprio Comandante e i Mostri Erranti hanno la Salute equivalente solo a 2 Eroi.",
                                                        EN:"The Hordes are only generated with 2 Minions and their Leader and the Roaming Monsters have the equivalent Health of only 2 Heroes.",
                                                        PL:"Hordy są generowane tylko z 2 Popleczników wraz z ich Dowódcą, a Grasujące Potwory mają Zdrowie odpowiadające tylko 2 Bohaterom."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.gate@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT: "Le tessere non sono collegate in questa Missione ed &egrave; possibile accedervi soltanto usando {label.gate@2} {label.gate@1} rappresentati dai segnalini Obiettivo, che per&ograve; sono disattivati."+
                                                            "<p>{label.gate:capital@3} {label.gate@0} si attiva immediatamente ed il suo segnalino Obiettivo viene girato sul suo lato colorato dopo che la sua Tessera corrispondente &egrave; rimasta priva di Nemici e tutte le Camere sono state rivelate.</p>"+
                                                            "Qualsiasi Eroe che ha attivato {label.gate@4} pu&ograve; spendere 1 PM mentre si trova in una Zona con un segnalino Obiettivo di qualsiasi colore per muoversi fino a una qualsiasi altra zona con un segnalino Obiettivo di qualsiasi colore.",
                                                        EN: "The tiles are not connected in this Mission and can only be accessed using {label.gate@2} {label.gate@1} represented by the Objective tokens, which however are deactivated."+
                                                        "<p>{label.gate:capital@3} {label.gate@0} activates immediately and its Objective token is flipped to its colored side after its corresponding tile remains have no Enemies and all Chambers are been revealed.</p>"+
                                                        "Any Hero who has activated {label.gate@4} can spend 1 MP while in a Zone with an Objective token of any color to move to any other zone with an Objective token of any color.",
                                                        PL: "Kafelki w tej Misji nie są połączone i można się między nimi przemieszczać wyłącznie za pomocą {label.gate@2} {label.gate@1} przedstawionych przez żetony Celu, które są jednak nieaktywne."+
                                                            "<p>{label.gate:capital@3} {label.gate@0} aktywuje się natychmiast, a jego żeton Celu zostaje odwrócony na kolorową stronę, gdy odpowiadający mu Kafelek zostanie oczyszczony z Wrogów i wszystkie Komnaty zostaną odkryte.</p>"+
                                                            "Każdy Bohater, który aktywował {label.gate@4}, może wydać 1 PR, gdy znajduje się w Strefie z żetonem Celu dowolnego koloru, aby przemieścić się do dowolnej innej strefy z żetonem Celu dowolnego koloru."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.cliffhanger@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Quando aprite la porte con il bordo rosso sulla Tessera {tileLabel.center} non risolvete carte Porta, rimuovete il segnalino Corruzione {symbol.corruptionToken} e generate un Mostro Errante di Livello 5 nella sua zona.<p>Pescate carte dal mazzo degli Oggetti dell'Orda di Livello 5 finch&eacute; non rivelate un'arma con lo stesso tipo di attacco del Mostro Errante. Assegnate quell'arma al Mostro Errante, aggiungendo i dadi dell'arma alla riserva di dadi di Attacco del Mostro Errante.</p><p>Quando il Mostro Errante viene sconfitto {label.questVictory@0}.</p>",
                                                        EN:"When you open the door with the red outline on the {tileLabel.center} tile, do not resolve Door cards, remove the Corruption token {symbol.corruptionToken}, and generate a Level 5 Roaming Monster in its area.<p>Draw cards from the Level 5 Horde Items deck until you reveal a weapon with the same attack type as the Roaming Monster. Equip that weapon to the Roaming Monster, adding the weapon's dice to the Roaming Monster's Attack dice pool.</p><p>When the Roaming Monster is defeated {label.questVictory@0}.</p>",
                                                        PL:"Gdy otworzycie drzwi z czerwonym obramowaniem na Kafelku {tileLabel.center}, nie rozpatrujcie kart Drzwi, usuńcie żeton Spaczenia {symbol.corruptionToken} i wygenerujcie w jego strefie Grasującego Potwora Poziomu 5.<p>Dobierajcie karty z talii Przedmiotów Hordy Poziomu 5, aż odkryjecie broń o tym samym typie ataku co Grasujący Potwór. Wyposażcie Grasującego Potwora w tę broń, dodając jej kości do puli kości Ataku Grasującego Potwora.</p><p>Gdy Grasujący Potwór zostanie pokonany, {label.questVictory@0}.</p>"
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Quando aprite la porte con il bordo rosso sulla Tessera {tileLabel.center} non risolvete carte Porta, rimuovete il segnalino Corruzione {symbol.corruptionToken} e generate {label.campaignBoss@0} nella sua zona.<p>Pescate carte dal mazzo degli Oggetti dell'Orda corrispondente al suo rango finch&eacute; non rivelate un'arma con lo stesso tipo di attacco del Mostro Errante. Assegnate quell'arma al Mostro Errante, aggiungendo i dadi dell'arma alla riserva di dadi di Attacco del Mostro Errante.</p><p>Quando il Mostro Errante viene sconfitto {label.questVictory@0}.</p>",
                                                        EN:"When you open the door with the red outline on the {tileLabel.center} tile, do not resolve Door cards, remove the Corruption token {symbol.corruptionToken}, and generate {label.campaignBoss@0} in its area.<p>Draw cards from the Horde Items deck matching its rank until you reveal a weapon with the same attack type as the Roaming Monster. Equip that weapon to the Roaming Monster, adding the weapon's dice to the Roaming Monster's Attack dice pool.</p><p>When the Roaming Monster is defeated {label.questVictory@0}.</p>",
                                                        PL:"Gdy otworzycie drzwi z czerwonym obramowaniem na Kafelku {tileLabel.center}, nie rozpatrujcie kart Drzwi, usuńcie żeton Spaczenia {symbol.corruptionToken} i wygenerujcie w jego strefie {label.campaignBoss@0}.<p>Dobierajcie karty z talii Przedmiotów Hordy odpowiadającej jego randze, aż odkryjecie broń o tym samym typie ataku co Grasujący Potwór. Wyposażcie Grasującego Potwora w tę broń, dodając jej kości do puli kości Ataku Grasującego Potwora.</p><p>Gdy Grasujący Potwór zostanie pokonany, {label.questVictory@0}.</p>"
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "cross" ],
                                            gameMode: [ "cross" ],
                                            difficulty:[ "none" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "none" ],
                                            skin:[ "default" ],
                                            bridges:[ "none" ],
                                            lootRatio: [ "same" ],
                                            corridors: [ "cross" ]
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full" ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms", "noDoor" ]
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
                                                    IT:"Finire il combattimento in sospeso contro {boss.bossBadName@0}",
                                                    EN:"Finish the pending fight against {boss.bossBadName@0}",
                                                    PL:"Zakończ zawieszoną walkę z {boss.bossBadName@0}"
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
                        },
                        {
                            forCampaign:[ "2shots", "full", "mini" ],
                            forActs:[2,3],
                            forMaps:[0,1],
                            type:"xpAndDeliver",
                            objective:{
                                EN:"Collect resources from map tokens or a fixed amount depending on the eliminated enemy type. Reach a resource quota and perform an action on a zone to win.",
                                PL:"Zbierajcie zasoby z żetonów na mapie lub w stałej ilości zależnej od typu wyeliminowanego wroga. Osiągnijcie wymaganą liczbę zasobów i wykonajcie akcję w strefie, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Hellscape \"Il Collezionista di Anime\"",
                                EN:"Inspired by the Hellscape quest \"The Soul Collector\"",
                                PL:"Zainspirowane misją z Hellscape \"Kolekcjoner Dusz\"",
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                gate:[
                                                    {
                                                        IT:[ "i", "cancelli", "che portano",  "sono sbarrati da", "il", "cancello", "Zona del Cancello" ],
                                                        EN:[ "the", "gates", "leading", "are barred by", "the", "gate", "Zone of the Gate" ],
                                                        PL:[ "", "Bramy", "prowadzące", "są zagrodzone przez", "", "bramę", "Strefie Bramy" ]
                                                    },{
                                                        IT:[ "i", "portali", "che conducono", "sono tenuti ben saldi da", "il", "portale", "Zona del Portale" ],
                                                        EN:[ "the", "portals", "leading", "are held firmly by", "the", "portal", "Zone of the Portal" ],
                                                        PL:[ "", "Portale", "prowadzące", "są mocno strzeżone przez", "", "portal", "Strefie Portalu" ]
                                                    },{
                                                        IT:[ "il", "ponte", "che ci permetterebbe di proseguire", "&egrave; bloccato da", "il", "ponte", "Zona del Ponte" ],
                                                        EN:[ "the", "bridge", "that would allow us to continue", "is blocked by", "the", "bridge", "Zone of the Bridge" ],
                                                        PL:[ "", "Most", "który pozwoliłby nam kontynuować podróż", "jest zablokowany przez", "", "most", "Strefie Mostu" ]
                                                    }
                                                ],
                                                destination:[
                                                    {
                                                        IT:[ "alla", "Valle degli Spiriti", "entrare nella", "nella" ],
                                                        EN:[ "to the", "Spirit Valley", "enter into", "in the" ],
                                                        PL:[ "do", "Doliny Duchów", "wkroczyć do", "w" ]
                                                    },{
                                                        IT:[ "verso la", "Capitale degli Antichi", "entrare nella", "nella" ],
                                                        EN:[ "towards the", "Capital of the Ancients", "enter the", "in the" ],
                                                        PL:[ "do", "Stolicy Pradawnych", "wkroczyć do", "w" ],
                                                    },{
                                                        IT:[ "verso le", "Scogliere Tempestose", "raggiungere le", "sulle" ],
                                                        EN:[ "toward the", "Stormy Cliffs", "reach the", "on the" ],
                                                        PL:[ "do", "Burzowych Urwisk", "dotrzeć do", "na" ],
                                                    }
                                                ],
                                                block:[
                                                    {
                                                        IT:[ "un'Interdizione Demoniaca", "deve essere disattivata con un'offerta in Anime...", "Ma raccogliere qualcosa di effimero come un'anima pu&ograve; essere un'impresa complicata...", "raccogliere", "le", "anime", "anima", "le", "Prigioni delle Anime", "delle", "di" , "l'Interdizione", "dalla", "distruzione", "distrutto", "distruggerli", "distrutti", "a distruggere", "distruggendo", "tutte le" ],
                                                        EN:[ "a Demonic Ward", "must be deactivated with an offering in Souls...", "But collecting something as ephemeral as a soul can be a tricky business...", "collect", "the", "souls", "soul", "the", "Souls Prisons", "of", "of", "the Interdiction", "from the", "destruction", "destroyed", "destroy them", "destroyed", "to destroy", "destroying", "all the" ],
                                                        PL:[ "Demoniczną Barierę", "musi zostać dezaktywowana ofiarą z Dusz...", "Ale zbieranie czegoś tak ulotnego jak dusza może być trudnym zadaniem...", "zbierz", "", "dusz", "duszę", "", "Więzienia Dusz", "zebranych", "", "Bariera", "ze", "zniszczenia", "zniszczył", "je zniszczyć", "zostaną zniszczone", "zniszczyć", "niszcząc", "wszystkie" ]
                                                    },{
                                                        IT:[ "un Grande Guardiano", "deve essere convinto del nostro eroismo...", "Ma dimostrarlo potrebbe essere molto pericoloso...", "raccogliere", "i", "trofei", "trofeo", "le", "Icone del Male", "dei", "di" , "il Custode", "dalla", "distruzione", "distrutte", "distruggerle", "distrutte", "a distruggere", "distruggendo", "tutte le" ],
                                                        EN:[ "a Great Guardian", "must be convinced of our heroism...", "But proving it could be very dangerous...", "collect", "the", "trophies", "trophy", "the", "Icons of Evil", "of", "of", "the Keeper", "from the", "destruction", "destroyed", "destroy them", "destroyed", "to destroy", "destroying", "all the" ],
                                                        PL:[ "Wielkiego Strażnika", "musi zostać przekonany o naszym bohaterstwie...", "Ale udowodnienie tego może być bardzo niebezpieczne...", "zbierz", "", "trofeów", "trofeum", "", "Ikony Zła", "zebranych", "", "Strażnik", "ze", "zniszczenia", "zniszczył", "je zniszczyć", "zostaną zniszczone", "zniszczyć", "niszcząc", "wszystkie" ]
                                                    },{
                                                        IT:[ "una Guardia Corrotta", "deve essere convinta a collaborare con un bel sacco di monete...", "Ma trovare dell'oro, da queste parti, pu&ograve; costarci la vita...", "raccogliere", "le", "monete", "moneta", "i", "Forzieri", "delle", "di" , "la Guardia", "dall'", "apertura", "aperto", "aprirli", "aperti", "ad aprire", "aprendo", "tutti i" ],
                                                        EN:[ "a Corrupt Guard", "must be convinced to collaborate with a nice bag of coins...", "But finding gold in these parts can cost us our lives...", "collect" , "the", "coins", "coin", "the", "Chests", "of", "of" , "the Guard", "from the", "opening", "open", "open them" , "opened", "to open", "opening", "all the" ],
                                                        PL:[ "Skorumpowanego Strażnika", "musi zostać przekonany do współpracy sakiewką monet...", "Ale znalezienie złota w tych stronach może nas kosztować życie...", "zbierz", "", "monet", "monetę", "", "Skrzynie", "zebranych", "", "Strażnik", "z", "otwarcia", "otworzył", "je otworzyć", "zostaną otwarte", "otworzyć", "otwierając", "wszystkie" ]
                                                    }
                                                ],
                                                toGoOn:[
                                                    {
                                                        IT:[ "Per arrivare a destinazione," ],
                                                        EN:[ "To get to your destination," ],
                                                        PL:[ "Aby dotrzeć do celu podróży," ]
                                                    },{
                                                        IT:[ "Per poter proseguire," ],
                                                        EN:[ "To continue," ],
                                                        PL:[ "Aby móc kontynuować," ]
                                                    },{
                                                        IT:[ "Se vogliamo proseguire il nostro viaggio" ],
                                                        EN:[ "If we want to continue our journey" ],
                                                        PL:[ "Jeśli chcemy kontynuować naszą podróż" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                collectMoreItems:[
                                                    {
                                                        IT:[ 15, "{label.block:capital@5}", "{label.block:capital@5} per ogni Eroe" ],
                                                        EN:[ 15, "{label.block:capital@5}", "{label.block:capital@5} for each Hero" ],
                                                        PL:[ 15, "{label.block:capital@5}", "{label.block:capital@5} na Bohatera" ]
                                                    }
                                                ],
                                                collectAllItems:[
                                                    {
                                                        IT:[ "{label.block@17} {label.block@19} {label.block@8}", "{label.block@18} {label.block@19} {label.block@8}", "{label.block@18} {label.block@19} {label.block@8}" ],
                                                        EN:[ "{label.block@17} {label.block@19} {label.block@8}", "{label.block@18} {label.block@19} {label.block@8}", "{label.block@18} {label.block@19} {label.block@8}"],
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            IT:"Il Collezionista {label.block@10} {label.block:capital@5}",
                                            EN:"The {label.block:capital@5} Collector",
                                            PL:"Kolekcjoner {label.block:capital@5}"
                                        },{
                                            EN:"{label.block:capital@4} {label.block:capital@5}"
                                        },{
                                            EN:"{label.block:capital@7} {label.block:capital@8}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.gate:capital@0} {label.gate@1} {label.gate@2} {label.destination@0} {label.destination@1} {label.gate@3} {label.block@0}. {label.toGoOn@0} {label.block@11} {label.block@1} {label.block@2}"
                                        }
                                    ],
                                    objectivesHeader:[
                                        {
                                            IT:"Completate gli obiettivi nell'ordine indicato:",
                                            EN:"Complete the objectives in order:",
                                            PL:"Wykonajcie cele w podanej kolejności:"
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
                                                        EN:"{label.block:capital@3} {label.block@4} {label.block:capital@5}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Raccogliere 10 {label.block:capital@5} per ogni Eroe",
                                                        EN:"Collect 10 {label.block:capital@5} for each Hero",
                                                        PL:"Zbierzcie 10 {label.block:capital@5} na każdego Bohatera"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        EN:"{label.destination:capital@2} {label.destination@1}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Gli Eroi devono uscire dal Dungeon attraverso {label.gate@4} {label.gate:capital@5}",
                                                        EN:"Heroes must exit the Dungeon through {label.gate@4} {label.gate:capital@5}",
                                                        PL:"Bohaterowie muszą opuścić Podziemia przez {label.gate@4} {label.gate:capital@5}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.block:capital@3} {label.block@4} {label.block:capital@5}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"{label.block:capital@4} {label.block:capital@5} provengono dall'uccisione dei Nemici e {label.block@12} {label.block@13} dei segnalini Obiettivo. Gli Eroi raccolgono 1 {label.block:capital@6} per ogni Gregario o Comandante ucciso da un Eroe. Ogni Mostro Errante conferisce agli Eroi 3 {label.block:capital@5} quando viene ucciso. I segnalini Obiettivo rappresentano {label.block@7} {label.block@8} e conferiscono 5 {label.block:capital@5} quando {label.block@16}. Collocate i segnalini Salute sulla {label.gate@6} (indicata dal segnalino Obiettivo grigio) per tenere il conto {label.block@9} {label.block:capital@5} che avete raccolto.",
                                                        EN:"{label.block:capital@4} {label.block:capital@5} come from killing Enemies and {label.block@12} {label.block@13} of the Objective tokens. Heroes collect 1 {label.block:capital@6} for each Minion or Leader killed by a Hero. Each Roaming Monster grants Heroes 3 {label.block:capital@5} when killed. Objective tokens represent {label.block@7} {label.block@8} and grant 5 {label.block:capital@5} when {label.block@16}. Place Health tokens on the {label.gate@6} (indicated by the gray Objective token) to hold the account {label.block@9} {label.block:capital@5} that you have raised.",
                                                        PL:"{label.block:capital@4} {label.block:capital@5} pochodzą z zabijania Wrogów oraz {label.block@12} {label.block@13} żetonów Celu. Bohaterowie zbierają 1 {label.block:capital@6} za każdego Poplecznika lub Dowódcę zabitego przez Bohatera. Każdy Grasujący Potwór daje Bohaterom 3 {label.block:capital@5}, gdy zostanie zabity. Żetony Celu przedstawiają {label.block@7} {label.block@8} i dają 5 {label.block:capital@5}, gdy {label.block@16}. Umieśćcie żetony Zdrowia na {label.gate@6} (oznaczonej szarym żetonem Celu), aby zliczać {label.block@9} {label.block:capital@5}, które zebraliście."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.block@8}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo colorati a faccia in su rappresentano {label.block@7} {label.block@8}. Qualsiasi Eroe che si trovi nella stessa Zona di un segnalino Obiettivo pu&ograve; spendere 1 azione per {label.block@15}. Rimuovete il segnalino dal Dungeon. L'Eroe che l'ha {label.block@14} ottiene 5 PE e gli Eroi raccolgono 5 {label.block:capital@5}.",
                                                        EN:"The colored face-up Objective tokens represent {label.block@7} {label.block@8}. Any Hero in the same Zone as an Objective token can spend 1 action to {label.block@15}. Remove the token from the Dungeon. The Hero who has {label.block@14} it gets 5 XP and the Heroes collect 5 {label.block:capital@5}.",
                                                        PL:"Kolorowe żetony Celu odkryte awersem do góry przedstawiają {label.block@7} {label.block@8}. Każdy Bohater w tej samej Strefie co żeton Celu może wydać 1 akcję, aby {label.block@15}. Usuńcie ten żeton z Podziemi. Bohater, który go {label.block@14}, otrzymuje 5 PD, a Bohaterowie zbierają 5 {label.block:capital@5}."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo colorati a faccia in su rappresentano {label.block@7} {label.block@8}. Qualsiasi Eroe che si trovi nella stessa Zona di un segnalino Obiettivo pu&ograve; spendere 1 azione per {label.block@15}. Rimuovete il segnalino dal Dungeon. Gli Eroi raccolgono 5 {label.block:capital@5} e ogni Eroe ottiene 5 PE.",
                                                        EN:"The colored face-up Objective tokens represent {label.block@7} {label.block@8}. Any Hero in the same Zone as an Objective token can spend 1 action to {label.block@15}. Remove the token from the Dungeon. The Heroes collect 5 {label.block:capital@5} and all Heroes gets 5 XP.",
                                                        PL:"Kolorowe żetony Celu odkryte awersem do góry przedstawiają {label.block@7} {label.block@8}. Każdy Bohater w tej samej Strefie co żeton Celu może wydać 1 akcję, aby {label.block@15}. Usuńcie ten żeton z Podziemi. Bohaterowie zbierają 5 {label.block:capital@5}, a każdy Bohater otrzymuje 5 PD."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo colorati a faccia in su rappresentano {label.block@7} {label.block@8}. Qualsiasi Eroe che si trovi nella stessa Zona di un segnalino Obiettivo pu&ograve; spendere 1 azione per {label.block@15}. Rimuovete il segnalino dal Dungeon. Gli Eroi raccolgono 5 {label.block:capital@5} e ogni Eroe ottiene {label.miniCampaignObjectivesXp:split:tokensCount.objective::5} PE.",
                                                        EN:"The colored face-up Objective tokens represent {label.block@7} {label.block@8}. Any Hero in the same Zone as an Objective token can spend 1 action to {label.block@15}. Remove the token from the Dungeon. The Heroes collect 5 {label.block:capital@5} and all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.objective::5} XP.",
                                                        PL:"Kolorowe żetony Celu odkryte awersem do góry przedstawiają {label.block@7} {label.block@8}. Każdy Bohater w tej samej Strefie co żeton Celu może wydać 1 akcję, aby {label.block@15}. Usuńcie ten żeton z Podziemi. Bohaterowie zbierają 5 {label.block:capital@5}, a każdy Bohater otrzymuje {label.miniCampaignObjectivesXp:split:tokensCount.objective::5} PD."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.destination:capital@2} {label.destination@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Non appena gli Eroi possiedono un totale di 10 {label.block:capital@5} per Eroe, possono uscire dal Dungeon attraverso {label.gate@4} {label.gate:capital@5}: un Eroe che si trova nella {label.gate@6} pu&ograve; spendere 1 PM per uscire dal Dungeon. Non appena tutti gli Eroi sono usciti dal Dungeon, {label.questVictory@0}.",
                                                        EN:"As soon as the Heroes have a total of 10 {label.block:capital@5} per Hero, they can exit the Dungeon through {label.gate@4} {label.gate:capital@5}: a Hero in the {label.gate@6} can spend 1 MP to exit the Dungeon. As soon as all Heroes have exited the Dungeon, {label.questVictory@0}.",
                                                        PL:"Gdy tylko Bohaterowie zgromadzą łącznie 10 {label.block:capital@5} na Bohatera, mogą opuścić Podziemia przez {label.gate@4} {label.gate:capital@5}: Bohater znajdujący się w {label.gate@6} może wydać 1 PR, aby opuścić Podziemia. Gdy tylko wszyscy Bohaterowie opuszczą Podziemia, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "pathToRoom", "roamingToRoom" ],
                                            gameMode: [ "xpAndDeliver" ],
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
                                                { tags:[
                                                    [ "visitAllRooms", "collectMoreItems", "collectAllItems" ]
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
                                                    IT:"Eliminare {boss.bossBadName@0}, che attende gli Eroi {label.destination@3} {label.destination@1}",
                                                    EN:"Eliminate {boss.bossBadName@0}, waiting the Heroes {label.destination@3} {label.destination@1}",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, który czeka na Bohaterów {label.destination@3} {label.destination@1}",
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
                        },
                        {
                            forCampaign:[ "2shots", "full", "mini" ],
                            forActs:[0],
                            forMaps:[0,1],
                            type:"collect",
                            objective:{
                                EN:"Collect all tokens and perform an action on a zone to win.",
                                PL:"Zbierzcie wszystkie żetony i wykonajcie akcję w strefie, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Hellscape \"La Via per Hellscape\"",
                                EN:"Inspired by the Hellscape quest \"Highway to Hellscape\"",
                                PL:"Zainspirowane misją z Hellscape \"Droga do Hellscape\""
                            },
                            suggestedTilesCount:3,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                reason:[
                                                    { 
                                                        IT:"La proliferazione dei portali attorno la capitale lascia credere",
                                                        EN:"The proliferation of portals around the capital suggests",
                                                        PL:"Namnożenie się portali wokół stolicy sugeruje"
                                                    },{
                                                        IT:"I misteriosi rapimenti accaduti nei villaggi vicini suggeriscono",
                                                        EN:"The mysterious kidnappings that occurred in the nearby villages suggest",
                                                        PL:"Tajemnicze porwania, które miały miejsce w pobliskich wioskach, sugerują"
                                                    },{
                                                        IT:"Gli incendi scoppiati misteriosamente nelle foreste suggeriscono",
                                                        EN:"The fires that mysteriously broke out in the forests suggest",
                                                        PL:"Pożary, które w tajemniczy sposób wybuchły w lasach, sugerują"
                                                    }
                                                ],
                                                event:[
                                                    {
                                                        IT:"sia stato commesso qualche orrendo sacrificio",
                                                        EN:"some horrendous sacrifice has been committed",
                                                        PL:"że popełniono jakąś potworną ofiarę"
                                                    },{
                                                        IT:"si stia diffondendo un traffico illegale",
                                                        EN:"illegal trafficking is spreading",
                                                        PL:"że rozprzestrzenia się nielegalny handel"
                                                    },{
                                                        IT:"ci sia sotto qualcosa di losco",
                                                        EN:"there's something fishy going on",
                                                        PL:"że dzieje się coś podejrzanego"
                                                    }
                                                ],
                                                planb:[
                                                    {
                                                        IT:"Non possiamo fare niente al riguardo, ma forse potremmo trarre vantaggio dalla situazione.",
                                                        EN:"We can't do anything about it, but maybe we could take advantage of the situation.",
                                                        PL:"Nie możemy nic z tym zrobić, ale może uda nam się wykorzystać tę sytuację."
                                                    },{
                                                        IT:"Nessuno &egrave; disposto a rischiare per porre fine alla questione. Eccetto noi.",
                                                        EN:"No one is willing to take risks to put an end to the matter. Except us.",
                                                        PL:"Nikt nie jest gotów zaryzykować, aby położyć temu kres. Poza nami."
                                                    },{
                                                        IT:"Bisogna fare qualcosa. E in fretta.",
                                                        EN:"Something must be done. And quickly.",
                                                        PL:"Trzeba coś zrobić. I to szybko."
                                                    }
                                                ],
                                                solution:[
                                                    {
                                                        IT:[
                                                            "c'&egrave; qualcosa che ci potrebbe condurre al Regno Oscuro",
                                                            "Potremmo portare la battaglia a casa del nemico stavolta",
                                                            "Entrare nel Regno Oscuro",
                                                            "Oscurit&agrave; Rivelata",
                                                            "Attraversare"
                                                        ],
                                                        EN:[
                                                            "there is something that could lead to the Dark Realm",
                                                            "We could bring the fight to our enemies home this time",
                                                            "Entering the Darkness",
                                                            "Revealed Darkness",
                                                            "Enter"
                                                        ],
                                                        PL:[
                                                            "jest coś, co mogłoby zaprowadzić nas do Mrocznej Krainy",
                                                            "Tym razem moglibyśmy przenieść walkę do domu naszych wrogów",
                                                            "Wkroczenie w Mrok",
                                                            "Odsłonięty Mrok",
                                                            "Wejdź"
                                                        ]
                                                    },{
                                                        IT:[
                                                            "potremmo trovare qualche indizio",
                                                            "Riusciremmo finalmente incastrare i responsabili una volta per tutte",
                                                            "Entrare nel nascondiglio",
                                                            "Nascondiglio Rivelato",
                                                            "Entrare attraverso"
                                                        ],
                                                        EN:[
                                                            "there is something that could lead to the Hell Realm",
                                                            "We could finally be able to stop those responsible once and for all",
                                                            "Entering the Hideout",
                                                            "Revealed Hideout",
                                                            "Enter"
                                                        ],
                                                        PL:[
                                                            "jest coś, co mogłoby zaprowadzić nas do Piekielnej Krainy",
                                                            "Moglibyśmy wreszcie powstrzymać winnych raz na zawsze",
                                                            "Wkroczenie do Kryjówki",
                                                            "Odsłonięta Kryjówka",
                                                            "Wejdź"
                                                        ]
                                                    },{
                                                        IT:[
                                                            "potremmo scoprire la verit&agrave;",
                                                            "Potremmo svelare il mistero",
                                                            "Scoprire la Verit&agrave;",
                                                            "Verit&agrave; Rivelata",
                                                            "Analizzare"
                                                        ],
                                                        EN:[
                                                            "we could discover the truth",
                                                            "We could reveal this mystery",
                                                            "Uncovering the Truth",
                                                            "Truth Revealed",
                                                            "Investigate"
                                                        ]
                                                        ,
                                                        PL:[
                                                            "moglibyśmy odkryć prawdę",
                                                            "Moglibyśmy rozwikłać tę tajemnicę",
                                                            "Odkrywanie Prawdy",
                                                            "Odsłonięta Prawda",
                                                            "Zbadaj"
                                                        ]
                                                    }
                                                ],
                                                block:[
                                                    {
                                                        IT:"il Cancello",
                                                        EN:"the Gate",
                                                        PL:"Brama"
                                                    },{
                                                        IT:"il Passaggio",
                                                        EN:"the Passage",
                                                        PL:"Przejście"
                                                    },{
                                                        IT:"l'Inferriata",
                                                        EN:"the Railing",
                                                        PL:"Krata"
                                                    }
                                                ],
                                                unblock:[
                                                    {
                                                        IT:[ "interruttore", "interruttori", "gli interruttori sono rappresentati", "attivare", "attivare almeno", "ad attivare tutti gli", "attivando" ],
                                                        EN:[ "switch", "switches", "the switches are represented", "activate", "activate at least", "to activate all the", "activating" ],
                                                        PL:[ "przełącznik", "przełączniki", "przełączniki są przedstawione", "aktywować", "aktywować co najmniej", "aktywować wszystkie", "aktywując" ],
                                                    },{
                                                        IT:[ "candela", "candele", "le candele sono rappresentate", "accendere", "accendere almeno", "ad accendere tutte le", "accendendo" ],
                                                        EN:[ "candle", "candles", "the candles are represented", "light", "light at least", "to light all the", "lighting" ],
                                                        PL:[ "świeca", "świece", "świece są przedstawione", "zapalić", "zapalić co najmniej", "zapalić wszystkie", "zapalając" ],
                                                    },{
                                                        IT:[ "leva", "leve", "le leve sono rappresentate", "tirare", "tirare almeno", "a tirare tutte le", "tirando" ],
                                                        EN:[ "lever", "levers", "the levers are represented", "pull", "pull at least", "to pull all the", "pulling" ],
                                                        PL:[ "dźwignia", "dźwignie", "dźwignie są przedstawione", "pociągnąć", "pociągnąć co najmniej", "pociągnąć wszystkie", "pociągając" ]
                                                    }
                                                ],
                                                escapeTo:[
                                                    {
                                                        IT:[ "il portale", "Il Portale" ],
                                                        EN:[ "the portal", "The Portal" ],
                                                        PL:[ "przez portal", "Portal" ]
                                                    },{
                                                        IT:[ "la botola", "Il Passaggio" ],
                                                        EN:[ "the trapdoor", "The Passage" ],
                                                        PL:[ "przez właz", "Przejście" ]
                                                    },{
                                                        IT:[ "la galleria", "La Galleria" ],
                                                        EN:[ "the tunnel", "The Tunnel" ],
                                                        PL:[ "przez tunel", "Tunel" ]
                                                    }
                                                ],
                                                crazy:[
                                                    {
                                                        IT:[ "per quanto l'idea possa sembrare folle." ],
                                                        EN:[ "as crazy as it may sound."],
                                                        PL:[ "choć pomysł może wydawać się szalony."]
                                                    },{
                                                        IT:[ "anche se potrebbe costarci caro." ],
                                                        EN:[ "even if it could cost us dearly."],
                                                        PL:[ "nawet jeśli miałoby nas to drogo kosztować."]
                                                    },{
                                                        IT:[ "anche se non crediamo ci sia molta altra scelta." ],
                                                        EN:[ "although we don't think there is much choice."],
                                                        PL:[ "choć nie sądzimy, byśmy mieli duży wybór."]
                                                    }
                                                ],
                                                somewhere:[
                                                    {
                                                        IT:[ "Forse da queste parti" ],
                                                        EN:[ "Maybe around here," ],
                                                        PL:[ "Być może gdzieś tutaj" ]
                                                    },{
                                                        IT:[ "Siamo sicuri che qui in giro" ],
                                                        EN:[ "We're sure around here" ],
                                                        PL:[ "Jesteśmy pewni, że gdzieś tutaj" ]
                                                    },{
                                                        IT:[ "Ci &egrave; stato detto che qui intorno" ],
                                                        EN:[ "We've been told that around here" ],
                                                        PL:[ "Powiedziano nam, że gdzieś tutaj" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                actionSameTime:[
                                                    {
                                                        IT:[ "{label.unblock:capital@4} 2 {label.unblock@1}" ],
                                                        EN:[ "{label.unblock:capital@4} 2 {label.unblock@1}" ]
                                                    }
                                                ],
                                                collectOptionalItems:[
                                                    {
                                                        IT:[ "{label.unblock@5} {label.unblock@1}", "{label.unblock@6} {label.collectOptionalItems@3} {label.unblock@1}", "{tokensCount.objective}" ],
                                                        EN:[ "{label.unblock@5} {label.unblock@1}", "{label.unblock@6} {label.collectOptionalItems@3} {label.unblock@1}", "{tokensCount.objective}"]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.solution:capital@2}"
                                        },{
                                            IT:"{label.escapeTo:capital@0} Dietro {label.block:capital}",
                                            EN:"{label.escapeTo:capital@0} Behind {label.block:capital}",
                                            PL:"{label.escapeTo:capital@0} za {label.block:capital}"
                                        },{
                                            EN:"{label.solution:capital@3}"
                                        }
                                    ],
                                    story:[
                                        {
                                            IT:"{label.reason} che {label.event}. {label.planb} {label.somewhere@0} {label.solution@0}. {label.solution@1}, {label.crazy@0}",
                                            EN:"{label.reason} that {label.event}. {label.planb} {label.somewhere@0} {label.solution@0}. {label.solution@1}, {label.crazy@0}",
                                            PL:"{label.reason}, {label.event}. {label.planb} {label.somewhere@0} {label.solution@0}. {label.solution@1}, {label.crazy@0}"
                                        }
                                    ],
                                    objectivesHeader:[
                                        {
                                            IT:"Completate gli obiettivi nell'ordine indicato:",
                                            EN:"Complete the objectives in order:",
                                            PL:"Wykonajcie cele w podanej kolejności:"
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
                                                        IT:"Aprire {label.block}",
                                                        EN:"Open {label.block}"
                                                        ,PL:"Otwórz {label.block}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        EN:"{label.unblock:capital@3} {label.collectOptionalItems@2} {label.unblock@1}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        EN:"{label.solution@2}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        EN:"{label.solution@4} {label.escapeTo@0}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.block:capital}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"{label.block:capital} (la porta con il bordo rosso) consente ai Nemici di passare: i Nemici possono muoversi liberamente attraverso questa porta. Al fine di aprire {label.block}, gli Eroi devono {label.unblock@3} {label.collectOptionalItems@2} {label.unblock@1}. {label.block:capital} blocca la Linea di Vista.",
                                                        EN:"{label.block:capital} (the door with the red outline) allows the Enemies to pass through: Enemies can move freely through this door. To open {label.block}, Heroes must {label.unblock@3} {label.collectOptionalItems@2} {label.unblock@1}. {label.block:capital} blocks the Line of Sight.",
                                                        PL:"{label.block:capital} (drzwi z czerwonym obramowaniem) pozwala Wrogom przejść: Wrogowie mogą swobodnie poruszać się przez te drzwi. Aby otworzyć {label.block}, Bohaterowie muszą {label.unblock@3} {label.collectOptionalItems@2} {label.unblock@1}. {label.block:capital} blokuje Linię Wzroku.",
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Aprire {label.block}",
                                                        EN:"Open {label.block}"
                                                        ,PL:"Otwórz {label.block}",
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"{label.unblock:capital@2} dai segnalini Obiettivo con il lato colorato a faccia in su. Un qualsiasi Eroe che si trovi in una Zona con uno di questi segnalini Obiettivo pu&ograve; spendere 1 PM per interagire con il segnalino Obiettivo e rimuoverlo dal Dungeon. L'Eroe che lo fa ottiene 3 PE.",
                                                        EN:"{label.unblock:capital@2} by Objective tokens with the colored side up. Any Hero in a Zone with one of these Objective tokens can spend 1 MP to interact with the Objective token and remove it from the Dungeon. The Hero who does so gains 3 XP.",
                                                        PL:"{label.unblock:capital@2} przez żetony Celu z kolorową stroną do góry. Każdy Bohater w Strefie z jednym z tych żetonów Celu może wydać 1 PR, aby wejść w interakcję z żetonem Celu i usunąć go z Podziemi. Bohater, który to zrobi, otrzymuje 3 PD."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"{label.unblock:capital@2} dai segnalini Obiettivo con il lato colorato a faccia in su. Un qualsiasi Eroe che si trovi in una Zona con uno di questi segnalini Obiettivo pu&ograve; spendere 1 PM per interagire con il segnalino Obiettivo e rimuoverlo dal Dungeon.",
                                                        EN:"{label.unblock:capital@2} by Objective tokens with the colored side up. Any Hero in a Zone with one of these Objective tokens can spend 1 MP to interact with the Objective token and remove it from the Dungeon.",
                                                        PL:"{label.unblock:capital@2} przez żetony Celu z kolorową stroną do góry. Każdy Bohater w Strefie z jednym z tych żetonów Celu może wydać 1 PR, aby wejść w interakcję z żetonem Celu i usunąć go z Podziemi."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"{label.unblock:capital@2} dai segnalini Obiettivo con il lato colorato a faccia in su. Un qualsiasi Eroe che si trovi in una Zona con uno di questi segnalini Obiettivo pu&ograve; spendere 1 PM per interagire con il segnalino Obiettivo per rimuoverlo dal Dungeon e ogni Eroe ottiene {label.miniCampaignObjectivesXp:split:tokensCount.objective} PE.",
                                                        EN:"{label.unblock:capital@2} by Objective tokens with the colored side up. Any Hero in a Zone with one of these Objective tokens can spend 1 MP to interact with the Objective token, remove it from the Dungeon, and all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.objective} XP",
                                                        PL:"{label.unblock:capital@2} przez żetony Celu z kolorową stroną do góry. Każdy Bohater w Strefie z jednym z tych żetonów Celu może wydać 1 PR, aby wejść w interakcję z żetonem Celu i usunąć go z Podziemi, a każdy Bohater otrzymuje {label.miniCampaignObjectivesXp:split:tokensCount.objective} PD"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.solution@3}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Non appena {label.collectOptionalItems@2} segnalini Obiettivo con il lato colorato a faccia in su vengono rimossi, {label.block} si apre. Girare il segnalino Porta evidenziato con il bordo rosso sul lato aperto e rivelare la Camera come di consueto.",
                                                        EN:"As soon as {label.collectOptionalItems@2} Objective tokens with the colored side up are removed, {label.block} opens. Flip the Door token highlighted with the red outline to its open side and reveal the Chamber as normal.",
                                                        PL:"Gdy tylko {label.collectOptionalItems@2} żetony Celu z kolorową stroną do góry zostaną usunięte, {label.block} się otwiera. Odwróćcie żeton Drzwi oznaczony czerwonym obramowaniem na stronę otwartą i odkryjcie Komnatę jak zwykle."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.solution@2}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Qualsiasi Eroe sulla Zona contrassegnata dal segnalino Obiettivo grigio pu&ograve; spendere 1 PM per uscire dal Dungeon. Una volta che tutti gli Eroi sono usciti, {label.questVictory@0}.",
                                                        EN:"Any Hero in the Area marked with the gray Objective token can spend 1 MP to exit the Dungeon. Once all the Heroes have exited, {label.questVictory@0}.",
                                                        PL:"Każdy Bohater w Strefie oznaczonej szarym żetonem Celu może wydać 1 PR, aby opuścić Podziemia. Gdy wszyscy Bohaterowie opuszczą Podziemia, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "pathToRoom-small" ],
                                            gameMode: [ "unlockAndActivate" ],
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
                                                { tags:[
                                                    [ "visitAllRooms", "collectOptionalItems", "actionSameTime" ]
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
                                                    IT:"Eliminare Colui Che Attende Oltre {label.escapeTo@1}",
                                                    EN:"Eliminate The One Who Waits Beyond {label.escapeTo@1}",
                                                    PL:"Wyeliminuj Tego, Który Czeka za {label.escapeTo@1}",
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
                        },
                        {
                            forCampaign:[ "2shots", "full", "mini" ],
                            forActs:[1,2],
                            forMaps:[2],
                            type:"tyrant",
                            objective:{
                                EN:"Use an item to make a Roaming Monster vulnerable and eliminate it to win.",
                                PL:"Użyjcie przedmiotu, aby uczynić Grasującego Potwora podatnym na obrażenia, i wyeliminujcie go, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Hellscape \"La Bestia dell'Orrore\"",
                                EN:"Inspired by the Hellscape quest \"The Horror Beast\"",
                                PL:"Zainspirowane misją z Hellscape \"Bestia Grozy\""
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                incipit:[
                                                    {
                                                        IT:[ "Secondo molte leggende," ],
                                                        EN:[ "According to the legends," ],
                                                        PL:[ "Według legend," ]
                                                    },{
                                                        IT:[ "Abbiamo scoperto che" ],
                                                        EN:[ "We discovered that" ],
                                                        PL:[ "Odkryliśmy, że" ]
                                                    },{
                                                        IT:[ "In citt&agrave; si dice che" ],
                                                        EN:[ "In the city, it is said that" ],
                                                        PL:[ "W mieście mówi się, że" ]
                                                    }
                                                ],
                                                enemy:[
                                                    {
                                                        IT: [ "una", "Bestia Arcana", "la", "Bestia", "della", "sulla", "alla", "ucciderla", "ucciderla", "uccisa" ],
                                                        EN: [ "an", "Arcane Beast", "the", "Beast", "the", "on the", "on the", "killing it", "kill it", "killed" ],
                                                        PL: [ "", "Arkaniczna Bestia", "", "Bestia", "", "na", "", "zabić tę Bestię", "zabić tę Bestię", "zabita" ]
                                                    },{
                                                        IT: [ "una", "Creatura Corrotta", "la", "Creatura", "della", "sulla", "alla", "ucciderla", "ucciderla", "uccisa" ],
                                                        EN: [ "a", "Corrupted Creature", "the", "Creature", "the", "on the", "on the", "killing it", "kill it", "killed" ],
                                                        PL: [ "", "Skażona Istota", "", "Istota", "", "na", "", "zabić tę Istotę", "zabić tę Istotę", "zabita" ]
                                                    },{
                                                        IT: [ "un", "Essere Perduto", "l'", "Essere", "dell'", "sull'", "all'", "ucciderlo", "ucciderlo", "ucciso" ],
                                                        EN: [ "a", "Lost Being", "the", "Being", "the", "on the", "on the", "killing it", "kill it", "killed" ],
                                                        PL: [ "", "Zagubiony Byt", "", "Byt", "", "na", "", "zabić ten Byt", "zabić ten Byt", "zabity" ]
                                                    }
                                                ],
                                                doing:[
                                                    {
                                                        IT:[ "si aggira nei meandri del Regno Oscuro" ],
                                                        EN:[ "wanders in the depths of the Dark Realm" ],
                                                        PL:[ "przemierza głębiny Mrocznej Krainy" ]
                                                    },{
                                                        IT:[ "ha cominciato a cacciare nei foreste dei dintorni" ],
                                                        EN:[ "began hunting in the surrounding forests" ],
                                                        PL:[ "zaczęła polować w okolicznych lasach" ]
                                                    },{
                                                        IT:[ "si sta pericolosamente avvicinando al villaggio" ],
                                                        EN:[ "is getting dangerously close to the village" ],
                                                        PL:[ "niebezpiecznie zbliża się do wioski" ]
                                                    }
                                                ],
                                                impossible:[
                                                    {
                                                        IT:[ "non esiste alcun mezzo mortale in grado di {label.enemy@7}" ],
                                                        EN:[ "there is no mortal means capable of {label.enemy@7}" ],
                                                        PL:[ "nie istnieje żaden śmiertelny sposób, by {label.enemy@7}" ]
                                                    },{
                                                        IT:[ "non sembra esistere alcun modo per {label.enemy@8}" ],
                                                        EN:[ "there doesn't seem to be any way to {label.enemy@8}" ],
                                                        PL:[ "wydaje się, że nie ma sposobu, by {label.enemy@8}" ]
                                                    },{
                                                        IT:[ "sembra essere invulnerabile" ],
                                                        EN:[ "appears to be invulnerable" ],
                                                        PL:[ "wydaje się niewrażliwa na obrażenia" ]
                                                    }
                                                ],
                                                fear:[
                                                    {
                                                        IT:[ "si tiene alla larga da alcune aree del suo territorio" ],
                                                        EN:[ "stays away from some areas of its territory" ],
                                                        PL:[ "trzyma się z dala od pewnych obszarów swojego terytorium" ]
                                                    },{
                                                        IT:[ "sembra fugga da alcune aree" ],
                                                        EN:[ "seemed to escape from some areas" ],
                                                        PL:[ "zdawała się uciekać z pewnych obszarów" ]
                                                    },{
                                                        IT:[ "sta evitando alcune zone specifiche" ],
                                                        EN:[ "avoids some specific areas" ],
                                                        PL:[ "unika pewnych konkretnych obszarów" ]
                                                    },
                                                ],
                                                investigate:[
                                                    {
                                                        IT:[ "Indagando, abbiamo scoperto che queste aree sono disseminate di" ],
                                                        EN:[ "Upon investigation, we discovered that these areas are littered with" ],
                                                        PL:[ "Po zbadaniu odkryliśmy, że obszary te są usiane" ]
                                                    },{
                                                        IT:[ "In queste aree, alcune pattuglie hanno trovato mucchi di" ],
                                                        EN:[ "There, some patrols found piles of" ],
                                                        PL:[ "Tam kilka patroli znalazło sterty" ]
                                                    },{
                                                        IT:[ "Queste zone sono rinomate per avere una grande concentrazione di" ],
                                                        EN:[ "These areas are renowned for having a large concentration of" ],
                                                        PL:[ "Obszary te słyną z dużego nagromadzenia" ]
                                                    }
                                                ],
                                                but:[
                                                    {
                                                        IT:[ "Anche se non abbiamo tempo per risolvere l'enigma della loro presenza" ],
                                                        EN:[ "Even if we don't have time to solve the riddle of their presence" ],
                                                        PL:[ "Nawet jeśli nie mamy czasu, by rozwikłać zagadkę ich obecności" ]
                                                    },{
                                                        IT:[ "I Saggi stanno indagando sulla questione ma non abbiamo tempo da pedere" ],
                                                        EN:[ "The Sages are investigating the matter but we have no time to waste" ],
                                                        PL:[ "Mędrcy badają tę sprawę, ale nie mamy czasu do stracenia" ]
                                                    },{
                                                        IT:[ "Non abbiamo abbastanza tempo per scoprire il motivo" ],
                                                        EN:[ "We don't have enough time to find out why" ],
                                                        PL:[ "Nie mamy dość czasu, by odkryć dlaczego" ]
                                                    }
                                                ],
                                                item:[
                                                    {
                                                        IT:[ "Piuma Angeliche", "Piume Angeliche", "le", "una", "forse possiamo usare questi resti per indebolire la creatura" ],
                                                        EN:[ "Angelic Feather", "Angelic Feathers", "the", "an", "perhaps we can use these remains to weaken the hideous creature" ],
                                                        PL:[ "Anielskie Pióro", "Anielskie Pióra", "", "", "być może zdołamy wykorzystać te szczątki, by osłabić tę ohydną istotę" ]
                                                    },{
                                                        IT:[ "Scaglia Draconiche", "Scaglie Draconiche", "le", "una", "forse possiamo usarle a nostro vantaggio" ],
                                                        EN:[ "Draconic Scale", "Draconic Scales", "the", "a", "perhaps we can use them to our advantage" ],
                                                        PL:[ "Smocza Łuska", "Smocze Łuski", "", "", "być może zdołamy wykorzystać je na naszą korzyść" ]
                                                    },{
                                                        IT:[ "Pietra Cinerea", "Pietre Cineree", "le", "una", "forse possiamo incendiarle per rendere vulnerabile la creature" ],
                                                        EN:[ "Ashen Stone", "Ashen Stones", "the", "an", "perhaps we can set them on fire to make the creature vulnerable" ],
                                                        PL:[ "Popielny Kamień", "Popielne Kamienie", "", "", "być może zdołamy je podpalić, by uczynić istotę podatną na obrażenia" ]
                                                    }
                                                ],
                                                luckily:[
                                                    {
                                                        IT:[ "Fortunatamente," ],
                                                        EN:[ "Luckily," ],
                                                        PL:[ "Na szczęście," ]
                                                    },{
                                                        IT:[ "Ma non tutto &egrave; perduto:" ],
                                                        EN:[ "But not everything is lost:" ],
                                                        PL:[ "Ale nie wszystko stracone:" ]
                                                    },{
                                                        IT:[ "I ranger, per&ograve;, hanno scoperto uno strano comportamento:" ],
                                                        EN:[ "The rangers, however, discovered strange behavior:" ],
                                                        PL:[ "Zwiadowcy odkryli jednak dziwne zachowanie:" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                collectLessItems:[
                                                    {
                                                        IT:[ "a usare meno {label.item@1}", "collocando solo {label.collectLessItems@2} {label.item@1}" ],
                                                        EN:[ "to place less {label.item@1}", "placing {label.collectLessItems@2} {label.item@1} only" ],
                                                        PL:[ "umieścić mniej {label.item@1}", "umieszczając tylko {label.collectLessItems@2} {label.item@1}" ],
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            IT: "{label.enemy@2} {label.enemy@3} dell'Orrore",
                                            EN: "The Horror {label.enemy@3}",
                                            PL: "{label.enemy@3} Grozy"
                                        },{
                                            EN: "{label.item@2} {label.item@1}"
                                        },{
                                            IT: "{label.enemy@2} {label.enemy@3} e {label.item@2} {label.item@1}",
                                            EN: "{label.enemy@2} {label.enemy@3} and {label.item@2} {label.item@1}",
                                            PL: "{label.enemy@2} {label.enemy@3} i {label.item@2} {label.item@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            IT:"{label.incipit@0} {label.enemy@0} {label.enemy@1} {label.doing@0} e {label.impossible@0}. {label.luckily@0} {label.enemy@2} {label.enemy@3} {label.fear@0}. {label.investigate@0} {label.item@1}! {label.but@0}, {label.item@4}.",
                                            EN:"{label.incipit@0} {label.enemy@0} {label.enemy@1} {label.doing@0} and {label.impossible@0}. {label.luckily@0} {label.enemy@2} {label.enemy@3} {label.fear@0}. {label.investigate@0} {label.item@1}! {label.but@0}, {label.item@4}.",
                                            PL:"{label.incipit@0} {label.enemy@0} {label.enemy@1} {label.doing@0} i {label.impossible@0}. {label.luckily@0} {label.enemy@2} {label.enemy@3} {label.fear@0}. {label.investigate@0} {label.item@1}! {label.but@0}, {label.item@4}.",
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
                                                        IT:"Sconfiggere {label.enemy@2} {label.enemy@3}",
                                                        EN:"Defeat {label.enemy@2} {label.enemy@3}",
                                                        PL:"Pokonaj {label.enemy@2} {label.enemy@3}",
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Usare {label.item@2} {label.item@1} per rendere {label.enemy@2} {label.enemy@3} vulnerabile, e poi ucciderla.",
                                                        EN:"Use {label.item@2} {label.item@1} to make {label.enemy@2} {label.enemy@3} vulnerable, and then kill it.",
                                                        PL:"Użyjcie {label.item@2} {label.item@1}, aby uczynić {label.enemy@2} {label.enemy@3} podatną na obrażenia, a następnie ją zabijcie."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.enemy:capital@2} {label.enemy@3}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Durante la preparazione, generate un Mostro Errante casuale di Livello 5 nella Zona indicata: si tratta {label.enemy@4} {label.enemy@3}. {label.enemy:capital@2} {label.enemy@3} viene attivata normalmente durante ogni Fase dei Nemici, ma &egrave; invulnerabile: non pu&ograve; essere bersagliata da nessun attacco, abilit&agrave; o capacit&agrave; e non pu&ograve; subire Ferite.",
                                                        EN:"During setup, spawn a random Level 5 Roaming Monster in the indicated Area: it is {label.enemy@4} {label.enemy@3}. {label.enemy:capital@2} {label.enemy@3} is activated normally during each Enemy Phase, but is invulnerable: it cannot be targeted by any attack, ability, or capability and cannot suffer Wounds.",
                                                        PL:"Podczas przygotowania wygenerujcie losowego Grasującego Potwora Poziomu 5 we wskazanej Strefie: to {label.enemy@4} {label.enemy@3}. {label.enemy:capital@2} {label.enemy@3} jest aktywowana normalnie podczas każdej Fazy Wrogów, lecz jest niewrażliwa: nie może być celem żadnego ataku, umiejętności ani zdolności i nie może otrzymywać Ran."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Durante la preparazione, generate {label.campaignBoss@0} nella Zona indicata: si tratta {label.enemy@4} {label.enemy@3}. {label.enemy:capital@2} {label.enemy@3} viene attivata normalmente durante ogni Fase dei Nemici, ma &egrave; invulnerabile: non pu&ograve; essere bersagliata da nessun attacco, abilit&agrave; o capacit&agrave; e non pu&ograve; subire Ferite.",
                                                        EN:"During setup, spawn {label.campaignBoss@0} in the indicated Area: it is {label.enemy@4} {label.enemy@3}. {label.enemy:capital@2} {label.enemy@3} is activated normally during each Enemy Phase, but is invulnerable: it cannot be targeted by any attack, ability, or capability and cannot suffer Wounds.",
                                                        PL:"Podczas przygotowania wygenerujcie {label.campaignBoss@0} we wskazanej Strefie: to {label.enemy@4} {label.enemy@3}. {label.enemy:capital@2} {label.enemy@3} jest aktywowana normalnie podczas każdej Fazy Wrogów, lecz jest niewrażliwa: nie może być celem żadnego ataku, umiejętności ani zdolności i nie może otrzymywać Ran."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.item@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"{label.item:capital@2} {label.item:capital@1} sono rappresentate dai segnalini Obiettivo. Qualsiasi Eroe che si trovi in una Zona con un segnalino Obiettivo pu&ograve; spendere 1 PM per interagire con quel segnalino e raccoglierlo (un Eroe pu&ograve; trasportarne pi&ugrave; di 1). Un Eroe che trasporta {label.item@3} {label.item@0} mentre si trova nella Zona {label.enemy@4} {label.enemy@3} pu&ograve; spendere 1 PM per collocare 1 {label.item@0} {label.enemy@5} {label.enemy@3}. {label.enemy:capital@2} {label.enemy@3} &egrave; vulnerabile fintanto che su di essa c'&egrave; {label.item@3} {label.item@0}: gli Eroi possono attaccarla, usare le abilit&agrave; e le capacit&agrave; e infliggere Ferite {label.enemy@6} {label.enemy@3}. All'inizio di ogni round, rimuovete tutte {label.item@2} {label.item:capital@1} {label.enemy@5} {label.enemy@3}, che diventa di nuovo invulnerabile.",
                                                        EN:"{label.item:capital@2} {label.item:capital@1} are represented by Objective tokens. Any Hero in a Zone with an Objective token can spend 1 MP to interact with that token and collect it (a Hero can carry more than 1). A Hero carrying {label.item@3} {label.item@0} while in {label.enemy@4} {label.enemy@3} Zone can spend 1 MP to place 1 {label.item@0} {label.enemy@5} {label.enemy@3}. {label.enemy:capital@2} {label.enemy@3} is vulnerable as long as there is {label.item@3} {label.item@0}: Heroes can attack it, use skills and abilities, and inflict Wounds {label.enemy@6} {label.enemy@3}. At the start of each round, remove all {label.item@2} {label.item:capital@1} {label.enemy@5} {label.enemy@3}, which becomes invulnerable again.",
                                                        PL:"{label.item:capital@2} {label.item:capital@1} są przedstawione przez żetony Celu. Każdy Bohater w Strefie z żetonem Celu może wydać 1 PR, aby wejść w interakcję z tym żetonem i go zebrać (Bohater może nieść więcej niż 1). Bohater niosący {label.item@3} {label.item@0}, znajdując się w Strefie {label.enemy@4} {label.enemy@3}, może wydać 1 PR, aby umieścić 1 {label.item@0} {label.enemy@5} {label.enemy@3}. {label.enemy:capital@2} {label.enemy@3} jest podatna na obrażenia tak długo, jak znajduje się na niej {label.item@3} {label.item@0}: Bohaterowie mogą ją atakować, używać umiejętności i zdolności oraz zadawać Rany {label.enemy@6} {label.enemy@3}. Na początku każdej rundy usuńcie wszystkie {label.item@2} {label.item:capital@1} {label.enemy@5} {label.enemy@3}, która ponownie staje się niewrażliwa."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"{label.item:capital@2} {label.item:capital@1} sono rappresentate dai segnalini Obiettivo. Qualsiasi Eroe che si trovi in una Zona con un segnalino Obiettivo pu&ograve; spendere 1 PM per interagire con quel segnalino, raccoglierlo (un Eroe pu&ograve; trasportarne pi&ugrave; di 1) e Tutti gli Eroi guadagnano {label.miniCampaignObjectivesXp:split:tokensCount.objective} PE. Un Eroe che trasporta {label.item@3} {label.item@0} mentre si trova nella Zona {label.enemy@4} {label.enemy@3} pu&ograve; spendere 1 PM per collocare 1 {label.item@0} {label.enemy@5} {label.enemy@3}. {label.enemy:capital@2} {label.enemy@3} &egrave; vulnerabile fintanto che su di essa c'&egrave; {label.item@3} {label.item@0}: gli Eroi possono attaccarla, usare le abilit&agrave; e le capacit&agrave; e infliggere Ferite {label.enemy@6} {label.enemy@3}. All'inizio di ogni round, rimuovete tutte {label.item@2} {label.item:capital@1} {label.enemy@5} {label.enemy@3}, che diventa di nuovo invulnerabile.",
                                                        EN:"{label.item:capital@2} {label.item:capital@1} are represented by Objective tokens. Any Hero in a Zone with an Objective token can spend 1 MP to interact with that token, collect it (a Hero can carry more than 1), and All Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.objective} XP. A Hero carrying {label.item@3} {label.item@0} while in {label.enemy@4} {label.enemy@3} Zone can spend 1 MP to place 1 {label.item@0} {label.enemy@5} {label.enemy@3}. {label.enemy:capital@2} {label.enemy@3} is vulnerable as long as there is {label.item@3} {label.item@0}: Heroes can attack it, use skills and abilities, and inflict Wounds {label.enemy@6} {label.enemy@3}. At the start of each round, remove all {label.item@2} {label.item:capital@1} {label.enemy@5} {label.enemy@3}, which becomes invulnerable again.",
                                                        PL:"{label.item:capital@2} {label.item:capital@1} są przedstawione przez żetony Celu. Każdy Bohater w Strefie z żetonem Celu może wydać 1 PR, aby wejść w interakcję z tym żetonem, zebrać go (Bohater może nieść więcej niż 1), a wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.objective} PD. Bohater niosący {label.item@3} {label.item@0}, znajdując się w Strefie {label.enemy@4} {label.enemy@3}, może wydać 1 PR, aby umieścić 1 {label.item@0} {label.enemy@5} {label.enemy@3}. {label.enemy:capital@2} {label.enemy@3} jest podatna na obrażenia tak długo, jak znajduje się na niej {label.item@3} {label.item@0}: Bohaterowie mogą ją atakować, używać umiejętności i zdolności oraz zadawać Rany {label.enemy@6} {label.enemy@3}. Na początku każdej rundy usuńcie wszystkie {label.item@2} {label.item:capital@1} {label.enemy@5} {label.enemy@3}, która ponownie staje się niewrażliwa."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Sconfiggere {label.enemy@2} {label.enemy@3}",
                                                        EN:"Defeat {label.enemy@2} {label.enemy@3}",
                                                        PL:"Pokonaj {label.enemy@2} {label.enemy@3}",
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Non appena {label.enemy@2} {label.enemy@3} viene {label.enemy@9}, {label.questVictory@0}.",
                                                        EN:"As soon as {label.enemy@2} {label.enemy@3} is {label.enemy@9}, {label.questVictory@0}.",
                                                        PL:"Gdy tylko {label.enemy@2} {label.enemy@3} zostanie {label.enemy@9}, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "path" ],
                                            gameMode: [ "targets" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "tyrant" ]
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full", "mini" ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms", "collectLessItems" ]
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
                                                    IT:"Eliminare {boss.bossBadName@0}, mandante {label.enemy@4} {label.enemy@3}",
                                                    EN:"Eliminate {boss.bossBadName@0}, {label.enemy@4} {label.enemy@3} instigator",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, zleceniodawcę {label.enemy@4} {label.enemy@3}",
                                                }
                                            }
                                        ],
                                        preparation:{
                                            IT:"<p>Rimuovere tutti i segnalini Obiettivo dall'inventario degli Eroi.</p>",
                                            EN:"<p>Remove all Objective tokens from the Heroes' inventories.</p>",
                                            PL:"<p>Usuńcie wszystkie żetony Celu z ekwipunku Bohaterów.</p>"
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
                        },
                        {
                            forCampaign:[ "2shots", "full", "mini" ],
                            forMaps:[1],
                            type:"hunt",
                            objective:{
                                EN:"Eliminate all special Roaming Monsters to win.",
                                PL:"Wyeliminujcie wszystkie specjalne Grasujące Potwory, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Hellscape \"Il Labirinto Infernale\"",
                                EN:"Inspired by the Hellscape quest \"Hellish Maze\"",
                                PL:"Zainspirowane misją z Hellscape \"Piekielny Labirynt\""
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                incipit:[
                                                    {
                                                        IT:[ "Stando alle leggende," ],
                                                        EN:[ "According to legends,"],
                                                        PL:[ "Według legend,"]
                                                    },{
                                                        IT:[ "Si narra che" ],
                                                        EN:[ "It is said that"],
                                                        PL:[ "Powiada się, że"]
                                                    },{
                                                        IT:[ "Nei testi sacri si dice che" ],
                                                        EN:[ "In the sacred texts, it is said that"],
                                                        PL:[ "W świętych tekstach powiada się, że"]
                                                    }
                                                ],
                                                monsters:[
                                                    {
                                                        IT:[ "le", "Bestie Oscure", "delle", "le", "delle" ],
                                                        EN:[ "the", "Dark Beasts", "of the", "the", "of the" ],
                                                        PL:[ "", "Mroczne Bestie", "spośród", "", "spośród" ]
                                                    },{
                                                        IT:[ "gli", "Esseri Corrotti", "degli", "i", "dei" ],
                                                        EN:[ "the", "Corrupted Ones", "of the", "the", "of the" ],
                                                        PL:[ "", "Skażeni", "spośród", "", "spośród" ]
                                                    },{
                                                        IT:[ "gli", "Eroi Caduti", "degli", "i", "dei" ],
                                                        EN:[ "the", "Fallen Heroes", "of the", "the", "of the" ],
                                                        PL:[ "", "Polegli Bohaterowie", "spośród", "", "spośród" ]
                                                    }
                                                ],
                                                roamingWay:[
                                                    {
                                                        IT:[ "vagano per" ],
                                                        EN:[ "wander" ],
                                                        PL:[ "przemierzają" ]
                                                    },{
                                                        IT:[ "pattugliano" ],
                                                        EN:[ "patrol" ],
                                                        PL:[ "patrolują" ]
                                                    },{
                                                        IT:[ "controllano" ],
                                                        EN:[ "control" ],
                                                        PL:[ "kontrolują" ]
                                                    }
                                                ],
                                                roamingPlace:[
                                                    {
                                                        IT:[ "un angolo oscuro del", "Reame della Morte" ],
                                                        EN:[ "in a dark corner of the", "Death Realm" ],
                                                        PL:[ "mroczny zakątek", "Krainy Śmierci" ],
                                                    },{
                                                        IT:[ "le stanze delle", "Segrete Proibite" ],
                                                        EN:[ "the rooms of the", "Forbidden Dungeons" ],
                                                        PL:[ "komnaty", "Zakazanych Lochów" ],
                                                    },{
                                                        IT:[ "i corridoi del", "Chiostro Maledetto" ],
                                                        EN:[ "among the corridors of the", "Cursed Cloister" ],
                                                        PL:[ "korytarze", "Przeklętego Krużganku" ],
                                                    }
                                                ],
                                                objective:[
                                                    {
                                                        IT:[ "Si dice che chiunque riesca a sconfiggerle tutte" ],
                                                        EN:[ "It is said that anyone who can defeat them all" ],
                                                        PL:[ "Powiada się, że każdy, kto zdoła pokonać je wszystkie," ]
                                                    },{
                                                        IT:[ "Nessuno &egrave; mai riuscito a sconfiggerle tutte ma, nei testi antichi, si racconta che chi riuscir&agrave; a sconfiggerle" ],
                                                        EN:[ "No one has ever managed to defeat them all but, in ancient texts, it is said that those who will be able to defeat them all" ],
                                                        PL:[ "Nikomu nigdy nie udało się pokonać ich wszystkich, lecz starożytne teksty głoszą, że ten, kto zdoła je pokonać," ]
                                                    },{
                                                        IT:[ "Chi riuscir&agrave; a porre fine alla loro tormento" ],
                                                        EN:[ "Those who will be able to put an end to their torment" ],
                                                        PL:[ "Ten, kto zdoła położyć kres ich udręce," ]
                                                    }
                                                ],
                                                prize:[
                                                    {
                                                        IT:[ "ricever&agrave; in dono un potere supremo" ],
                                                        EN:[ "will receive a gift of supreme power" ],
                                                        PL:[ "otrzyma w darze najwyższą moc" ]
                                                    },{
                                                        IT:[ "sar&agrave; premiato con grandi fortune" ],
                                                        EN:[ "will be rewarded with great fortunes" ],
                                                        PL:[ "zostanie nagrodzony wielkimi bogactwami" ]
                                                    },{
                                                        IT:[ "sar&agrave; benedetto dagli dei" ],
                                                        EN:[ "will be blessed by the gods" ],
                                                        PL:[ "zostanie pobłogosławiony przez bogów" ]
                                                    }
                                                ],
                                                mystery:[
                                                    {
                                                        IT:[ "Ovviamente qui niente &egrave; mai quello che sembra..." ],
                                                        EN:[ "Obviously, nothing here is ever what it seems..." ],
                                                        PL:[ "Oczywiście nic tutaj nigdy nie jest tym, czym się wydaje..." ],
                                                    },{
                                                        IT:[ "Ma, di sicuro, non sar&agrave; cos&igrave; semplice..." ],
                                                        EN:[ "But it certainly won't be that simple..." ],
                                                        PL:[ "Ale z pewnością nie będzie to takie proste..." ],
                                                    },{
                                                        IT:[ "Ma sembra tutto troppo semplice per essere vero..." ],
                                                        EN:[ "But it all seems too simple to be true..." ],
                                                        PL:[ "Ale to wszystko wydaje się zbyt proste, by było prawdziwe..." ],
                                                    }
                                                ],
                                                maze:[
                                                    {
                                                        IT:[ "Il Labirinto", "i passaggi magici", "Il Labirinto Incantato", "Magia" ],
                                                        EN:[ "The Maze", "the magic passages", "The Enchanted Maze", "Magic" ],
                                                        PL:[ "Labirynt", "magiczne przejścia", "Zaczarowany Labirynt", "Magia" ]
                                                    },{
                                                        IT:[ "Le Segrete", "i teletrasporti", "Le Segrete Sconnesse", "Teletrasporti" ],
                                                        EN:[ "The Dungeons", "the teleporters", "The Disconnected Dungeons", "Teleports" ],
                                                        PL:[ "Lochy", "teleporty", "Nieciągłe Lochy", "Teleporty" ]
                                                    },{
                                                        IT:[ "I Piani", "le scale", "Il Palazzo", "Scale" ],
                                                        EN:[ "The Floors", "the stairs", "The Palace", "Stairs" ],
                                                        PL:[ "Piętra", "schody", "Pałac", "Schody" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                eliminateEnemy:[
                                                    {
                                                        IT:[ "2 o pi&ugrave; {label.monsters@1}" ],
                                                        EN:[ "2 or more {label.monsters@1}" ],
                                                        PL:[ "2 lub więcej {label.monsters@1}" ]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN: "{label.maze@2}"
                                        },{
                                            EN: "{label.monsters:capital@0} {label.monsters:capital@1}"
                                        },{
                                            EN: "{label.roamingPlace:capital@0} {label.roamingPlace:capital@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.incipit@0} {label.monsters@3} {tokensCount.corruption} {label.monsters@1} {label.roamingWay@0} {label.roamingPlace@0} {label.roamingPlace@1}. {label.objective@0} {label.prize@0}. {label.mystery@0}"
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
                                                        IT:"Uccidere {label.monsters@0} {label.monsters@1}",
                                                        EN:"Kill {label.monsters@0} {label.monsters@1}",
                                                        PL:"Zabij {label.monsters@0} {label.monsters@1}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Uccidere i {tokensCount.corruption} Mostri Erranti Speciali",
                                                        EN:"Kill the {tokensCount.corruption} Special Roaming Monsters",
                                                        PL:"Zabijcie {tokensCount.corruption} Specjalne Grasujące Potwory"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.monsters:capital@0} {label.monsters:capital@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Ogni volta che una delle Camere con un segnalino Corruzione {symbol.corruptionToken} viene rivelata, in aggiunta ai consueti passi di rivelazione di una Camera, generate anche un Mostro Errante nella Zona indicata dal segnalino Corruzione in quella Camera. Questo Mostro Errante &egrave; 1 {label.monsters@2} {label.monsters@1}. Una volta che tutte e {tokensCount.corruption} {label.monsters@0} {label.monsters@1} sono state uccise, {label.questVictory@0}.",
                                                        EN:"Whenever one of the Chambers with a Corruption token {symbol.corruptionToken} is revealed, in addition to the usual steps of revealing a Chamber, you also spawn a Roaming Monster in the Zone indicated by the Corruption token in that Chamber. This Roaming Monster is 1 {label.monsters@2} {label.monsters@1}. Once all {tokensCount.corruption} {label.monsters@1} have been killed, {label.questVictory@0}.",
                                                        PL:"Za każdym razem, gdy odkryta zostaje jedna z Komnat z żetonem Spaczenia {symbol.corruptionToken}, oprócz zwykłych kroków odkrywania Komnaty generujecie także Grasującego Potwora w Strefie wskazanej przez żeton Spaczenia w tej Komnacie. Ten Grasujący Potwór to 1 {label.monsters@2} {label.monsters@1}. Gdy wszystkie {tokensCount.corruption} {label.monsters@1} zostaną zabite, {label.questVictory@0}."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"Ogni volta che una delle Camere con un segnalino Corruzione {symbol.corruptionToken} viene rivelata, in aggiunta ai consueti passi di rivelazione di una Camera, generate anche un Mostro Errante nella Zona indicata dal segnalino Corruzione in quella Camera. Questo Mostro Errante &egrave; 1 {label.monsters@2} {label.monsters@1} e, quando viene sconfitto, tutti gli Eroi guadagnano {label.miniCampaignObjectivesXp:split:tokensCount.corruption} PE. Una volta che tutte e {tokensCount.corruption} {label.monsters@0} {label.monsters@1} sono state uccise, {label.questVictory@0}.",
                                                        EN:"Whenever one of the Chambers with a Corruption token {symbol.corruptionToken} is revealed, in addition to the usual steps of revealing a Chamber, you also spawn a Roaming Monster in the Zone indicated by the Corruption token in that Chamber. This Roaming Monster is 1 {label.monsters@2} {label.monsters@1}. When it is defeated all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.corruption} XP. Once all {tokensCount.corruption} {label.monsters@1} have been killed, {label.questVictory@0}.",
                                                        PL:"Za każdym razem, gdy odkryta zostaje jedna z Komnat z żetonem Spaczenia {symbol.corruptionToken}, oprócz zwykłych kroków odkrywania Komnaty generujecie także Grasującego Potwora w Strefie wskazanej przez żeton Spaczenia w tej Komnacie. Ten Grasujący Potwór to 1 {label.monsters@2} {label.monsters@1}. Gdy zostanie pokonany, wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.corruption} PD. Gdy wszystkie {tokensCount.corruption} {label.monsters@1} zostaną zabite, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.maze@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Le tessere non sono collegate in questa Missione ed &egrave; possibile accedervi soltanto usando {label.maze@1} rappresentati dai segnalini Obiettivo. Qualsiasi Eroe pu&ograve; spendere 1 PM mentre si trova in una Zona con un segnalino Obiettivo per muoversi fino a una qualsiasi altra zona con un segnalino Obiettivo.",
                                                        EN:"The tiles are not linked in this Mission and can only be accessed using {label.maze@1} represented by Objective tokens. Any Hero can spend 1 MP while in a Zone with an Objective token to move to any other area with an Objective token.",
                                                        PL:"Kafelki w tej Misji nie są połączone i można się między nimi przemieszczać wyłącznie za pomocą {label.maze@1} przedstawionych przez żetony Celu. Każdy Bohater może wydać 1 PR, gdy znajduje się w Strefie z żetonem Celu, aby przemieścić się do dowolnej innej strefy z żetonem Celu.",
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Mostri e {label.maze@3}",
                                                        EN:"Monsters and {label.maze@3}",
                                                        PL:"Potwory i {label.maze@3}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Anche le Orde e i Mostri Erranti possono usare {label.maze@1}. Durante la Fase dei Nemici, se non ci sono Eroi su una Tessera, qualsiasi Orda e Mostro Errante su quella Tessera si muove verso la Zona pi&ugrave; vicina con un segnalino Obiettivo. Tutte le Zone con i segnalini Obiettivo sono considerate adiacenti l'una all'altra per le Orde e i Mostri Erranti (ma non permettono Linea di Vista dall'una all'altra).",
                                                        EN:"Mobs and Roaming Monsters can also use {label.maze@1}. During the Enemies Phase, if there are no Heroes on a tile, any Mob and Roaming Monsters on that tile move to the nearest Zone with an Objective token. All Zones with Objective tokens are considered adjacent to each other for Mobs and Roaming Monsters (but do not allow Line of Sight from one to the other).",
                                                        PL:"Zgraje i Grasujące Potwory również mogą korzystać z {label.maze@1}. Podczas Fazy Wrogów, jeśli na Kafelku nie ma Bohaterów, każda Zgraja i Grasujący Potwór na tym Kafelku przemieszcza się do najbliższej Strefy z żetonem Celu. Wszystkie Strefy z żetonami Celu są uznawane za przylegające do siebie w przypadku Zgraj i Grasujących Potworów (ale nie zapewniają między sobą Linii Wzroku).",
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "magicMaze" ],
                                            gameMode: [ "magicMazeHunt" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "none" ],
                                            skin:[ "default" ],
                                            size: [ "square" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "magicMaze" ]
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full", "mini" ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms", "eliminateEnemy" ]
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
                                                    IT:"Eliminare {boss.bossBadName@0}, Signore {label.monsters@4} {tokensCount.corruption} {label.monsters@1}",
                                                    EN:"Eliminate {boss.bossBadName@0}, Master {label.monsters@4} {tokensCount.corruption} {label.monsters@1}",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, Władcę {label.monsters@4} {tokensCount.corruption} {label.monsters@1}",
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
                        },
                        {
                            forCampaign:[ "2shots", "full", "mini" ],
                            forActs:[0,1],
                            forMaps:[0,1],
                            type:"relay",
                            objective:{
                                EN:"Use a cursed weapon to break some elements to win.",
                                PL:"Użyjcie przeklętej broni, aby zniszczyć pewne elementy, i wygrajcie."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Hellscape \"La Spada Maledetta\"",
                                EN:"Inspired by the Hellscape quest \"The Cursed Sword\"",
                                PL:"Zainspirowane misją z Hellscape \"Przeklęty Miecz\""
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                weapon:[
                                                    {
                                                        IT:[ "la Spada Maledetta", "alla Spada Maledetta", "nel mazzo dei Tesori Comuni", "lo Spadone Davvero Enorme", "la Spada", "Arma Maledetta", "la tiene per s&eacute;" ],
                                                        EN:[ "the Cursed Sword", "the Cursed Sword", "in the Common Treasure deck", "the Big Freakin' Greatsword", "the Sword", "Cursed Weapon", "keeps it to himself" ],
                                                        PL:[ "Przeklęty Miecz", "Przeklęty Miecz", "w talii Zwykłych Skarbów", "Naprawdę Wielki Miecz", "Miecz", "Przeklętą Broń", "zatrzymuje go dla siebie" ]
                                                    }
                                                ],
                                                toBreak:[
                                                    {
                                                        IT:[ "i", "Cristalli del Vuoto", "un", "Cristallo del Vuoto", "intaccarli", "rimuovendolo", "scalfirli" ],
                                                        EN:[ "the", "Void Crystals", "the", "Void Crystals" ],
                                                        PL:[ "", "Kryształy Pustki", "", "Kryształ Pustki", "naruszyć je", "usuwając go", "uszkodzić je" ]
                                                    },{
                                                        IT:[ "i", "Monoliti dell'Odio", "un", "Monolite dell'Odio", "intaccarli", "rimuovendolo", "scalfirli" ],
                                                        EN:[ "the", "Monoliths of Hatred", "the", "Monolith of Hatred" ],
                                                        PL:[ "", "Monolity Nienawiści", "", "Monolit Nienawiści", "naruszyć je", "usuwając go", "uszkodzić je" ]
                                                    },{
                                                        IT:[ "le", "Statue della Morte", "una", "Statua della Morte", "intaccarle", "rimuovendola", "scalfirle" ],
                                                        EN:[ "the", "Statues of Death", "the", "Statue of Death" ],
                                                        PL:[ "", "Posągi Śmierci", "", "Posąg Śmierci", "naruszyć je", "usuwając go", "uszkodzić je" ]
                                                    }
                                                ],
                                                purpose:[
                                                    {
                                                        IT:[ "indeboliremo il legame tra il Reame Oscuro e il nostro mondo" ],
                                                        EN:[ "we will weaken the bond between the Dark Realm and our world" ],
                                                        PL:[ "osłabimy więź między Mroczną Krainą a naszym światem" ]
                                                    },{
                                                        IT:[ "impediremo al Grande Antico di tornare sulla Terra" ],
                                                        EN:[ "we will prevent the Great Old One from returning to Earth" ],
                                                        PL:[ "powstrzymamy Wielkiego Przedwiecznego przed powrotem na Ziemię" ]
                                                    },{
                                                        IT:[ "porremo fine alla piaga che tiene in ginocchio il regno da troppo tempo" ],
                                                        EN:[ "we will put an end to the plague that has brought the kingdom to its knees for too long" ],
                                                        PL:[ "położymy kres pladze, która od zbyt dawna trzyma królestwo w uścisku" ]
                                                    }
                                                ],
                                                but:[
                                                    {
                                                        IT:[ "Ma c'&egrave; soltanto un artefatto che riesce quanto meno a {label.toBreak@4}, ed &egrave; maledetto" ],
                                                        EN:[ "But there's only one artifact that can at least affect them, and it's cursed" ],
                                                        PL:[ "Ale istnieje tylko jeden artefakt, który potrafi je choćby naruszyć — i jest przeklęty" ]
                                                    },{
                                                        IT:[ "Ma l'unico modo per {label.toBreak@6} &egrave; impugnando un'{label.weapon@5}" ],
                                                        EN:[ "But the only way to defeat them is by holding a {label.weapon@5}" ],
                                                        PL:[ "Ale jedynym sposobem, by je pokonać, jest dzierżenie {label.weapon@5}" ]
                                                    },{
                                                        IT:[ "Purtroppo, il solo artefatto in grado di {label.toBreak@6} potrebbe ucciderci tutti" ],
                                                        EN:[ "Unfortunately, the one artifact that may help us also could kill us all" ],
                                                        PL:[ "Niestety, jedyny artefakt, który może nam pomóc, może też zabić nas wszystkich" ]
                                                    }
                                                ],
                                                consequence:[
                                                    {
                                                        IT:[ "chiunque lo impugni troppo a lungo soccomber&agrave;!", "ogni forza dell'Eroe verr&agrave; prosciugata" ],
                                                        EN:[ "anyone who holds it for too long will succumb!", "all the Hero's strength will be drained" ],
                                                        PL:[ "każdy, kto dzierży go zbyt długo, ulegnie!", "cała siła Bohatera zostanie wyssana" ]
                                                    },{
                                                        IT:[ "chiunque ne faccia uso per troppo tempo perder&agrave; la sua anima!", "l'arma reclamer&agrave; l'anima dell'Eroe" ],
                                                        EN:[ "anyone who uses it for too long will lose their soul!", "the weapon will claim the Hero's soul" ],
                                                        PL:[ "każdy, kto używa go zbyt długo, straci duszę!", "broń pochłonie duszę Bohatera" ]
                                                    },{
                                                        IT:[ "di chi ne abbia fatto uso per troppo tempo si dice rimanga soltanto un mucchio di cenere!", "il corpo dell'Eroe verr&agrave; ridotto in polvere" ],
                                                        EN:[ "of those who have held it for too long, it is said that only a pile of ashes remains!", "the Hero's body will be reduced to dust" ],
                                                        PL:[ "o tych, którzy dzierżyli go zbyt długo, mówi się, że został po nich jedynie stos popiołu!", "ciało Bohatera obróci się w proch" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                keepItem:[
                                                    {
                                                        IT:[ "{label.weapon@0} {label.weapon@6}", "{label.weapon@0}" ],
                                                        EN:[ "{label.weapon@0} {label.weapon@6}", "{label.weapon@0}" ]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN: "{label.weapon@0}"
                                        },{
                                            EN:"{label.toBreak@0} {label.toBreak@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            IT:"Distruggendo {label.toBreak@0} {label.toBreak@1} {label.purpose@0}. {label.but@0}: {label.consequence@0}",
                                            EN:"Breaking {label.toBreak@0} {label.toBreak@1} {label.purpose@0}. {label.but@0}: {label.consequence@0}",
                                            PL:"Niszcząc {label.toBreak@0} {label.toBreak@1} {label.purpose@0}. {label.but@0}: {label.consequence@0}"
                                        }
                                    ],
                                    objectivesHeader:[
                                        {
                                            IT:"Completate gli obiettivi nell'ordine indicato:",
                                            EN:"Complete the objectives in order:",
                                            PL:"Wykonajcie cele w podanej kolejności:"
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
                                                        IT:"Distruggere {label.toBreak@0} {label.toBreak@1}",
                                                        EN:"Destroy {label.toBreak@0} {label.toBreak@1}",
                                                        PL:"Zniszcz {label.toBreak@0} {label.toBreak@1}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Usare {label.weapon@0} per distruggere {label.toBreak@0} {tokensCount.objective} {label.toBreak@1}",
                                                        EN:"Use {label.weapon@0} to destroy {label.toBreak@0} {tokensCount.objective} {label.toBreak@1}",
                                                        PL:"Użyjcie {label.weapon@0}, aby zniszczyć {label.toBreak@0} {tokensCount.objective} {label.toBreak@1}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Condividere il Fardello",
                                                        EN:"Sharing the Burden",
                                                        PL:"Dzielenie Brzemienia"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Non consentire {label.weapon@1} di sconfiggere nessun Eroe",
                                                        EN:"Don't allow {label.weapon@1} to defeat any Hero",
                                                        PL:"Nie pozwól, aby {label.weapon@1} pokonał któregokolwiek Bohatera"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.weapon:capital@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Durante la preparazione, cercate {label.weapon@2} {label.weapon@3} e scegliete un Eroe che prenda questo oggetto come sua arma di partenza al posto di un'arma regolare: questa &egrave; {label.weapon@0}.",
                                                        EN:"During setup, look for {label.weapon@2} {label.weapon@3} and choose a Hero to take this item as his starting weapon instead of a regular weapon: this is {label.weapon@0}.",
                                                        PL:"Podczas przygotowania odszukajcie {label.weapon@2} {label.weapon@3} i wybierzcie Bohatera, który weźmie ten przedmiot jako swoją broń startową zamiast zwykłej broni: to jest {label.weapon@0}."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Durante la preparazione, pescate la carta Campagna 20 di Heavenfall e scegliete un Eroe che prenda questo oggetto come sua arma: questa &egrave; {label.weapon@0}.",
                                                        EN:"During setup, draw the Heavenfall Campaign card 20 and choose a Hero to take this item as his weapon: this is {label.weapon@0}.",
                                                        PL:"Podczas przygotowania dobierzcie kartę Kampanii 20 z Heavenfall i wybierzcie Bohatera, który weźmie ten przedmiot jako swoją broń: to jest {label.weapon@0}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Condividere il Fardello",
                                                        EN:"Sharing the Burden",
                                                        PL:"Dzielenie Brzemienia"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Un Eroe che impugna {label.weapon@0} subisce all'inizio di ogni Fase degli Eroi un ammontare di Ferite che dipende da quanto a lungo ha impugnato {label.weapon@4}.<p>Queste Ferite si applicano prima che qualsiasi segnalino Latore di Vita abbia effetto:</p><ul>"+
                                                        "<li><b>1&deg; round</b>: 1 Ferita</li>"+
                                                        "<li><b>2&deg; round consecutivo</b>: 2 Ferite</li>"+
                                                        "<li><b>3&deg; round consecutivo</b>: 3 Ferite</li>"+
                                                        "<li><b>4&deg; round consecutivo</b>: Sconfitta! Se un Eroe inizia il suo 4&deg; round consecutivo impugnando {label.weapon@0}, {label.consequence@1} e la Missione termina con una sconfitta.</li>"+
                                                        "</ul><p>Usate i segnalini Corruzione {symbol.corruptionToken} per tenere il conto del numero di round in cui un singolo Eroe ha impugnato {label.weapon@0}. Non appena un Eroe passa {label.weapon@0} a un altro Eroe attraverso un'azione di Scambiare, scartate i segnalini e ricominciate da capo il conteggio. {label.weapon:capital@0} non pu&ograve; essere custodita nell'Inventario di un Eroe.</p>",
                                                        EN:"A Hero holding {label.weapon@0} suffers a number of Wounds at the start of each Hero Phase depending on how long he has held {label.weapon@4}.<p>These Wounds apply before any Lifebringer token takes effect:</p><ul>"+
                                                        "<li><b>1st round</b>: 1 Wound</li>"+
                                                        "<li><b>2nd consecutive round</b>: 2 Wounds</li>"+
                                                        "<li><b>3rd consecutive round</b>: 3 Wounds</li>"+
                                                        "<li><b>4th consecutive round</b>: Defeated! If a Hero begins his 4th consecutive round holding {label.weapon@0}, {label.consequence@1} and the Mission ends in defeat.</li>"+
                                                        "</ul><p>Use Corruption tokens {symbol.corruptionToken} to keep track of the number of rounds a single Hero has wielded {label.weapon@0}. As soon as a Hero passes {label.weapon@0} to another Hero through a Trade action, discard the tokens and start counting again. {label.weapon:capital@0} cannot be stored in a Hero's Inventory.</p>",
                                                        PL:"Bohater dzierżący {label.weapon@0} otrzymuje na początku każdej Fazy Bohaterów pewną liczbę Ran, zależną od tego, jak długo dzierżył {label.weapon@4}.<p>Rany te otrzymuje przed zadziałaniem jakiegokolwiek żetonu Dawcy Życia:</p><ul>"+
                                                        "<li><b>1. runda</b>: 1 Rana</li>"+
                                                        "<li><b>2. runda z rzędu</b>: 2 Rany</li>"+
                                                        "<li><b>3. runda z rzędu</b>: 3 Rany</li>"+
                                                        "<li><b>4. runda z rzędu</b>: Porażka! Jeśli Bohater rozpoczyna 4. rundę z rzędu, dzierżąc {label.weapon@0}, {label.consequence@1}, a Misja kończy się porażką.</li>"+
                                                        "</ul><p>Używajcie żetonów Spaczenia {symbol.corruptionToken}, aby śledzić liczbę rund, przez które dany Bohater dzierżył {label.weapon@0}. Gdy tylko Bohater przekaże {label.weapon@0} innemu Bohaterowi za pomocą akcji Wymiany, odrzućcie żetony i zacznijcie liczyć od nowa. {label.weapon:capital@0} nie może być przechowywany w Ekwipunku Bohatera.</p>"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Distruggere {label.toBreak@0} {label.toBreak@1}",
                                                        EN:"Destroy {label.toBreak@0} {label.toBreak@1}",
                                                        PL:"Zniszcz {label.toBreak@0} {label.toBreak@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"{label.toBreak:capital@0} {label.toBreak@1} sono rappresentati dai segnalini Obiettivo. Un Eroe che abbia equipaggiato {label.weapon@0} e si trovi nella stessa Zona di un segnalino Obiettivo pu&ograve; spendere 1 azione per distruggere {label.toBreak@2} {label.toBreak@3}, {label.toBreak@5} dal Dungeon e ottenendo 5 PE. Una volta che tutti i segnalini sono stati rimossi, {label.questVictory@0}.",
                                                        EN:"{label.toBreak:capital@0} {label.toBreak@1} are represented by Objective tokens. A Hero who has {label.weapon@0} equipped and is in the same Zone as an Objective token can spend 1 action to destroy {label.toBreak@2} {label.toBreak@3}, removing it from the Dungeon and gaining 5 XP. Once all tokens have been removed, {label.questVictory@0}.",
                                                        PL:"{label.toBreak:capital@0} {label.toBreak@1} są przedstawione przez żetony Celu. Bohater, który ma wyposażony {label.weapon@0} i znajduje się w tej samej Strefie co żeton Celu, może wydać 1 akcję, aby zniszczyć {label.toBreak@2} {label.toBreak@3}, usuwając go z Podziemi i zdobywając 5 PD. Gdy wszystkie żetony zostaną usunięte, {label.questVictory@0}."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"{label.toBreak:capital@0} {label.toBreak@1} sono rappresentati dai segnalini Obiettivo. Un Eroe che abbia equipaggiato {label.weapon@0} e si trovi nella stessa Zona di un segnalino Obiettivo pu&ograve; spendere 1 azione per distruggere {label.toBreak@2} {label.toBreak@3}, {label.toBreak@5} dal Dungeon. Una volta che tutti i segnalini sono stati rimossi, {label.questVictory@0}.",
                                                        EN:"{label.toBreak:capital@0} {label.toBreak@1} are represented by Objective tokens. A Hero who has {label.weapon@0} equipped and is in the same Zone as an Objective token can spend 1 action to destroy {label.toBreak@2} {label.toBreak@3}, removing it from the Dungeon. Once all tokens have been removed, {label.questVictory@0}.",
                                                        PL:"{label.toBreak:capital@0} {label.toBreak@1} są przedstawione przez żetony Celu. Bohater, który ma wyposażony {label.weapon@0} i znajduje się w tej samej Strefie co żeton Celu, może wydać 1 akcję, aby zniszczyć {label.toBreak@2} {label.toBreak@3}, usuwając go z Podziemi. Gdy wszystkie żetony zostaną usunięte, {label.questVictory@0}."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"{label.toBreak:capital@0} {label.toBreak@1} sono rappresentati dai segnalini Obiettivo. Un Eroe che abbia equipaggiato {label.weapon@0} e si trovi nella stessa Zona di un segnalino Obiettivo pu&ograve; spendere 1 azione per distruggere {label.toBreak@2} {label.toBreak@3}, {label.toBreak@5} dal Dungeon e tutti gli Eroi ottengono {label.miniCampaignObjectivesXp:split:tokensCount.objective} PE. Una volta che tutti i segnalini sono stati rimossi, {label.questVictory@0}.",
                                                        EN:"{label.toBreak:capital@0} {label.toBreak@1} are represented by Objective tokens. A Hero who has {label.weapon@0} equipped and is in the same Zone as an Objective token can spend 1 action to destroy {label.toBreak@2} {label.toBreak@3}, removing it from the Dungeon and all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.objective} XP. Once all tokens have been removed, {label.questVictory@0}.",
                                                        PL:"{label.toBreak:capital@0} {label.toBreak@1} są przedstawione przez żetony Celu. Bohater, który ma wyposażony {label.weapon@0} i znajduje się w tej samej Strefie co żeton Celu, może wydać 1 akcję, aby zniszczyć {label.toBreak@2} {label.toBreak@3}, usuwając go z Podziemi, a wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.objective} PD. Gdy wszystkie żetony zostaną usunięte, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Il Potere della Distruzione",
                                                        EN:"The Power of Destruction",
                                                        PL:"Potęga Zniszczenia"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"{label.weapon:capital@0} si fa pi&ugrave; forte man mano che {label.toBreak@0} {label.toBreak@1} vengono distrutti. {label.weapon:capital@0} ottiene i dadi di Attacco seguenti in base al numero di segnalini Obiettivo che sono stati rimossi dal Dungeon:<ul>"+
                                                        "<li>1 Segnalino: +1 {symbol.yellowDie}</li>"+
                                                        "<li>2 Segnalino: +2 {symbol.yellowDie}</li>"+
                                                        "<li>3 Segnalino: +2 {symbol.yellowDie} +1 {symbol.orangeDie}</li>"+
                                                        "<li>4 Segnalino: +2 {symbol.yellowDie} +2 {symbol.orangeDie}</li>"+
                                                        "</ul>",
                                                        EN:"{label.weapon:capital@0} grows stronger as {label.toBreak@0} {label.toBreak@1} are destroyed. {label.weapon:capital@0} gains the following Attack dice based on the number of Objective tokens that were removed from the Dungeon:<ul>"+
                                                        "<li>1 Token: +1 {symbol.yellowDie}</li>"+
                                                        "<li>2 Tokens: +2 {symbol.yellowDie}</li>"+
                                                        "<li>3 Tokens: +2 {symbol.yellowDie} +1 {symbol.orangeDie}</li>"+
                                                        "<li>4 Tokens: +2 {symbol.yellowDie} +2 {symbol.orangeDie}</li>"+
                                                        "</ul>",
                                                        PL:"{label.weapon:capital@0} staje się coraz potężniejszy w miarę niszczenia {label.toBreak@0} {label.toBreak@1}. {label.weapon:capital@0} zyskuje następujące kości Ataku w zależności od liczby żetonów Celu usuniętych z Podziemi:<ul>"+
                                                        "<li>1 żeton: +1 {symbol.yellowDie}</li>"+
                                                        "<li>2 żetony: +2 {symbol.yellowDie}</li>"+
                                                        "<li>3 żetony: +2 {symbol.yellowDie} +1 {symbol.orangeDie}</li>"+
                                                        "<li>4 żetony: +2 {symbol.yellowDie} +2 {symbol.orangeDie}</li>"+
                                                        "</ul>"
                                                    }
                                                ],
                                                campaignExplanation:[]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"In Solitario",
                                                        EN:"Single Player rules",
                                                        PL:"Zasady dla jednego gracza"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"L'Eroe non subisce Ferite cumulative (subisce invece 1 Ferita per round). L'Eroe non viene sconfitto se impugna {label.weapon@0} per 4 round consecutivi e pu&ograve; scegliere di usare qualsiasi arma di partenza come \"{label.weapon@5}\".",
                                                        EN:"The Hero suffers no cumulative Wounds (instead he suffers 1 Wound per round). The Hero is not defeated if he holds {label.weapon@0} for 4 consecutive rounds and can choose to use any starting weapon as a \"{label.weapon@5}\".",
                                                        PL:"Bohater nie otrzymuje kumulujących się Ran (zamiast tego otrzymuje 1 Ranę na rundę). Bohater nie zostaje pokonany, jeśli dzierży {label.weapon@0} przez 4 rundy z rzędu, i może wybrać dowolną broń startową jako \"{label.weapon@5}\"."
                                                    }
                                                ],
                                                campaignExplanation:[]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "maze" ],
                                            gameMode: [ "targets" ],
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
                                            rewards:[
                                                {
                                                    IT:"Rimettere la carta Campagna 20 di Heavenfall con le altre carte Missione e pescare 1 carta dal mazzo dei Tesori Epici.",
                                                    EN:"Put the Heavenfall Campaign card 20 back with the other Mission cards and draw 1 card from the Epic Treasures deck.",
                                                    PL:"Odłóżcie kartę Kampanii 20 z Heavenfall z powrotem do pozostałych kart Misji i dobierzcie 1 kartę z talii Epickich Skarbów."
                                                }
                                            ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms", "noLifebringer", "keepItem" ]
                                                ] }
                                            ]
                                        },{
                                            forCampaign:[ "2shots" ]
                                        }
                                    ],
                                    boss:{
                                        preparation:{
                                            IT:"<p>Da adesso in poi {label.weapon@0} si comporta come un'arma regolare. L'Eroe che la impugna pu&ograve; rimuoverla o sostituirla con un'altra arma nel proprio inventario prima dello Scontro con il Boss.</p>",
                                            EN:"<p>From now on {label.weapon@0} behaves like a regular weapon. The Hero who wields it can remove it or replace it with another weapon in their inventory before the Boss Fight.</p>",
                                            PL:"<p>Od tej chwili {label.weapon@0} zachowuje się jak zwykła broń. Bohater, który go dzierży, może go usunąć lub zastąpić inną bronią ze swojego ekwipunku przed Walką z Bossem.</p>"
                                        },
                                        rules:[
                                            {
                                                type:"objective",
                                                name:{
                                                    IT:"Sconfiggere {boss.bossBadName@0}",
                                                    EN:"Defeat {boss.bossBadName@0}",
                                                    PL:"Pokonaj {boss.bossBadName@0}",
                                                },
                                                summary:{
                                                    IT:"Eliminare {boss.bossBadName@0}, che ha creato {label.weapon@0}",
                                                    EN:"Eliminate {boss.bossBadName@0}, creator of {label.weapon@0}",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, twórcę {label.weapon@0}",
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
                        },
                        {
                            forCampaign:[ "2shots", "full", "nomini" ], // Not enough objectives for mini-campaign
                            forMaps:[1],
                            type:"escort",
                            objective:{
                                EN:"Escort an NPC to a zone to win.",
                                PL:"Eskortujcie BN do strefy, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Hellscape \"Il Passaggio\"",
                                EN:"Inspired by the Hellscape quest \"The Passage\"",
                                PL:"Zainspirowane misją z Hellscape \"Przejście\""
                            },
                            suggestedTilesCount:3,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                escorting:[
                                                    {
                                                        IT:[ "un evocatore", "l'evocatore", "l'Evocatore", "Statistiche dell'Evocatore", "un sacerdote" ],
                                                        EN:[ "a summoner", "the summoner", "the Summoner", "Summoner Statistics", "a priest" ],
                                                        PL:[ "przywoływacz", "przywoływacz", "Przywoływacz", "Statystyki Przywoływacza", "kapłana" ]
                                                    },
                                                    {
                                                        IT:[ "un incantatore", "l'incantatore", "l'Incantatore", "Statistiche dell'Incantatore", "un mago" ],
                                                        EN:[ "an enchanter", "the enchanter", "the Enchanter", "Enchanter Statistics", "a wizard" ],
                                                        PL:[ "zaklinacz", "zaklinacz", "Zaklinacz", "Statystyki Zaklinacza", "maga" ],
                                                    },
                                                    {
                                                        IT:[ "un apprendista mago", "l'apprendista mago", "l'Apprendista", "Statistiche dell'Apprendista Mago", "qualcuno disposto a rischiare" ],
                                                        EN:[ "an apprentice wizard", "the apprentice wizard", "the Apprentice", "Apprentice Statistics", "someone willing to take a risk" ],
                                                        PL:[ "uczeń maga", "uczeń maga", "Uczeń", "Statystyki Ucznia Maga", "kogoś gotowego zaryzykować" ]
                                                    }
                                                ],
                                                destination:[
                                                    {
                                                        IT:[ "inferno", "all'Inferno", "laggi&ugrave;" ],
                                                        EN:[ "hell", "the Hell", "into the depths" ],
                                                        PL:[ "piekło", "Piekła", "w głębiny" ]
                                                    },
                                                    {
                                                        IT:[ "aldil&egrave;", "nell'Aldil&agrave;", "oltre" ],
                                                        EN:[ "afterlife", "the Afterlife", "beyond life" ],
                                                        PL:[ "zaświaty", "Zaświatów", "poza życie" ]
                                                    },
                                                    {
                                                        IT:[ "segrete", "nelle Segrete", "la sotto" ],
                                                        EN:[ "dungeon", "the Dungeon", "down there" ],
                                                        PL:[ "podziemia", "Podziemi", "tam na dole" ]
                                                    }
                                                ],
                                                door:[
                                                    {
                                                        IT:[ "al Varco", "il Varco", "Zona del Varco", "del Varco", "nel Varco", "incanala con successo l'energia del Varco", "usare l'energia del portale" ],
                                                        EN:[ "to the Rift", "the Rift", "Zone of the Rift", "of the Rift", "the Rift", "channel the Rift energy", "use the Rift energy" ],
                                                        PL:[ "do Wyrwy", "Wyrwa", "Strefa Wyrwy", "Wyrwy", "w Wyrwie", "skanalizować energię Wyrwy", "wykorzystać energię portalu" ]
                                                    },
                                                    {
                                                        IT:[ "al Cancello", "il Cancello", "Zona del Cancello", "del Cancello", "nel Cancello", "rimuovere la maledizione dal Cancello", "annullarne l'incantesimo" ],
                                                        EN:[ "to the Gate", "the Gate", "Zone of the Gate", "of the Gate", "the Gate", "lift the Gate's curse", "remove its curse" ],
                                                        PL:[ "do Bramy", "Brama", "Strefa Bramy", "Bramy", "w Bramie", "zdjąć klątwę z Bramy", "zdjąć jej klątwę" ]
                                                    },
                                                    {
                                                        IT:[ "al Passaggio", "il Passaggio", "Zona del Passaggio", "del Passaggio", "nel Passaggio", "rivelare la posizione del Passaggio", "svelarne la posizione esatta" ],
                                                        EN:[ "to the Passage", "the Passage", "Zone of the Passage", "of the Passage", "the Passage", "reveal the Passage position", "discover its exact position" ],
                                                        PL:[ "do Przejścia", "Przejście", "Strefa Przejścia", "Przejścia", "w Przejściu", "odkryć położenie Przejścia", "odkryć jego dokładne położenie" ]
                                                    }
                                                ],
                                                intro1:[
                                                    {
                                                        IT:[ "Erano giorni che cercavamo informazioni su come infiltrarci {label.destination@1}." ],
                                                        EN:[ "We had been looking for information on how to infiltrate {label.destination@1} for days." ],
                                                        PL:[ "Od wielu dni szukaliśmy informacji, jak przedostać się do {label.destination@1}." ]
                                                    },
                                                    {
                                                        IT:[ "Sapevamo dove fosse {label.door@1} ma non conoscevamo alcun modo per {label.door@6}." ],
                                                        EN:[ "We knew where {label.door@1} was but we didn't know any way to {label.door@6}." ],
                                                        PL:[ "Wiedzieliśmy, gdzie znajduje się {label.door@1}, ale nie znaliśmy żadnego sposobu, aby {label.door@6}." ]
                                                    },
                                                    {
                                                        IT:[ "Non c'era altro modo. Ci serviva l'aiuto di {label.escorting@4}..." ],
                                                        EN:[ "There was no other way. We needed the help of {label.escorting@4}..." ],
                                                        PL:[ "Nie było innego sposobu. Potrzebowaliśmy pomocy {label.escorting@4}..." ]
                                                    }
                                                ],
                                                intro2:[
                                                    {
                                                        IT:[ "In una piccola casa nei boschi vicini viveva" ],
                                                        EN:[ "In a small house in the nearby woods, there lived" ],
                                                        PL:[ "W małym domku w pobliskim lesie mieszkał" ]
                                                    },
                                                    {
                                                        IT:[ "In un vicolo nascosto del borgo abitava" ],
                                                        EN:[ "In a hidden alley of the village, there lived" ],
                                                        PL:[ "W ukrytym zaułku miasteczka mieszkał" ]
                                                    },
                                                    {
                                                        IT:[ "Lungo la via verso il mercato incrociammo" ],
                                                        EN:[ "On the way to the market, we came across" ],
                                                        PL:[ "W drodze na targ natknęliśmy się na" ]
                                                    }
                                                ],
                                                lead:[
                                                    {
                                                        IT:[ "per aiutarci a proseguire il nostro viaggio" ],
                                                        EN:[ "to help us continue our journey" ],
                                                        PL:[ "aby pomógł nam kontynuować podróż" ]
                                                    },{
                                                        IT:[ "per poterlo attraversare" ],
                                                        EN:[ "to be able to pass it" ],
                                                        PL:[ "abyśmy mogli je pokonać" ]
                                                    },{
                                                        IT:[ "per condurci alla nostra destinazione finale" ],
                                                        EN:[ "to lead us to our final destination" ],
                                                        PL:[ "aby poprowadził nas do naszego ostatecznego celu" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                noDamage:[
                                                    {
                                                        IT:[ "{label.escorting@2}", "{label.escorting:capital@2}" ],
                                                        EN:[ "{label.escorting@2}", "{label.escorting:capital@2}" ]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN: "{label.door:capital@1}"
                                        },
                                        {
                                            IT: "Scorta {label.destination:capital@1}",
                                            EN: "Escort to {label.destination:capital@1}",
                                            PL: "Eskorta do {label.destination:capital@1}"
                                        },
                                        {
                                            EN: "{label.escorting:capital@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            IT:"{label.intro1@0} {label.intro2@0} {label.escorting@0} disposto a portarci fino {label.door@0} e {label.door@6} {label.lead@0}. Dobbiamo solo mantenere in vita {label.escorting@1} durante il cammino che ci porter&agrave; {label.destination@2}...",
                                            EN:"{label.intro1@0} {label.intro2@0} {label.escorting@0} who was willing to take us {label.door@0} and {label.door@6} {label.lead@0}. We just have to keep {label.escorting@1} alive during the journey that will take us {label.destination@2}...",
                                            PL:"{label.intro1@0} {label.intro2@0} {label.escorting@0}, który zgodził się zaprowadzić nas {label.door@0} i {label.door@6} {label.lead@0}. Musimy tylko utrzymać {label.escorting@1} przy życiu podczas podróży, która zaprowadzi nas {label.destination@2}...",
                                        }
                                    ],
                                    objectivesHeader:[
                                        {
                                            IT:"Completate gli obiettivi nell'ordine indicato:",
                                            EN:"Complete the objectives in order:",
                                            PL:"Wykonajcie cele w podanej kolejności:"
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
                                                        IT:"Proteggere {label.escorting@2}",
                                                        EN:"Protect {label.escorting@2}",
                                                        PL:"Chroń {label.escorting@2}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Mantenere {label.escorting@2} in vita finch&eacute; non raggiunge {label.door@1}",
                                                        EN:"Keep {label.escorting@2} alive until it reaches {label.door@1}",
                                                        PL:"Utrzymaj {label.escorting@2} przy życiu, aż dotrze do {label.door@1}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Entrare {label.destination@1}",
                                                        EN:"Enter {label.destination@1}",
                                                        PL:"Wejdź do {label.destination@1}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Entrare attraverso {label.door@1}",
                                                        EN:"Enter through {label.door@1}",
                                                        PL:"Wejdź przez {label.door@1}",
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Chi &egrave; questo?",
                                                        EN:"Who's that?",
                                                        PL:"Kto to jest?"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Durante la preparazione, prendete una miniatura Eroe inutilizzata che rappresenti {label.escorting@2} e collocatela nella Zona di Partenza degli Eroi (senza assegnargli una base). Se non rimane nessuna miniatura Eroe disponibile, usate invece un segnalino Obiettivo grigio per rappresentare {label.escorting@2}.",
                                                        EN:"During setup, take an unused Hero miniature representing {label.escorting@2} and place it in the Hero Starting Zone (without assigning it a base). If there are no available Hero figures left, use a gray Objective token to represent {label.escorting@2} instead.",
                                                        PL:"Podczas przygotowania weźcie nieużywaną figurkę Bohatera przedstawiającą {label.escorting@2} i umieśćcie ją w Strefie Startowej Bohaterów (bez przydzielania jej podstawki). Jeśli nie została żadna dostępna figurka Bohatera, użyjcie zamiast tego szarego żetonu Celu, aby przedstawić {label.escorting@2}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.escorting:capital@2}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"A partire dal secondo round, all'inizio di ogni Fase degli Eroi, {label.escorting@2} si muove di 2 Zone verso la porta dal bordo rosso, seguendo sempre il percorso pi&ugrave; breve. {label.escorting:capital@2} non pu&ograve; aprire le Porte. {label.escorting:capital@2} non pu&ograve; mai uscire da una Zona dove ci sono dei Nemici. {label.escorting:capital@2} &egrave; considerato un Eroe ai fini di stabilire se pu&ograve; essere bersagliato da Eroi e Nemici, ma non pu&ograve; effettuare nessuna azione oltre a muoversi nel modo descritto sopra. Non pu&ograve; impugnare oggetti.",
                                                        EN:"Starting from the second round, at the start of each Hero Phase, {label.escorting@2} moves 2 Zones toward the red-edged door, always following the shortest path. {label.escorting:capital@2} cannot open the Doors. {label.escorting:capital@2} cannot never leave a Zone containing Enemies. {label.escorting:capital@2} is considered a Hero when determining whether he can be targeted by Heroes and Enemies, but cannot take any other action than moving as described above. It cannot hold objects.",
                                                        PL:"Począwszy od drugiej rundy, na początku każdej Fazy Bohaterów {label.escorting@2} przemieszcza się o 2 Strefy w kierunku drzwi z czerwonym obramowaniem, zawsze podążając najkrótszą drogą. {label.escorting:capital@2} nie może otwierać Drzwi. {label.escorting:capital@2} nigdy nie może opuścić Strefy, w której znajdują się Wrogowie. {label.escorting:capital@2} jest uznawany za Bohatera przy ustalaniu, czy może być celem Bohaterów i Wrogów, ale nie może wykonywać żadnej innej akcji poza opisanym powyżej ruchem. Nie może dzierżyć przedmiotów."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.door:capital@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Non appena {label.escorting:capital@2} raggiunge la zona con la porta dal bordo rosso, se &egrave; chiusa, termina il suo movimento e apre la porta. Rivelate la Camera come di consueto. Se la porta &egrave; aperta, {label.escorting:capital@2} continua il suo movimento verso {label.door@1}, rappresentato dal segnalino Obiettivo.",
                                                        EN:"As soon as {label.escorting:capital@2} reaches the area with the red-edged door, if it is closed, ends its movement and opens the door. Reveal the Chamber as normal. If the door is open, {label.escorting:capital@2} continues its movement towards {label.door@1}, represented by the Objective token.",
                                                        PL:"Gdy tylko {label.escorting:capital@2} dotrze do strefy z drzwiami o czerwonym obramowaniu, jeśli są zamknięte, kończy swój ruch i otwiera drzwi. Odkryjcie Komnatę jak zwykle. Jeśli drzwi są otwarte, {label.escorting:capital@2} kontynuuje ruch w kierunku {label.door@1}, przedstawionego przez żeton Celu."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Entrare {label.destination@1}",
                                                        EN:"Enter {label.destination@1}",
                                                        PL:"Wejdź do {label.destination@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Non appena {label.escorting:capital@2} raggiunge la {label.door@2}, {label.door@5}. Girate il segnalino Obiettivo e rimuovete {label.escorting@2} dal Dungeon. Fatto questo, qualsiasi Eroe pu&ograve; spendere 1 PM nella {label.door@2} per uscire dal Dungeon. Non appena tutti gli Eroi sono entrati {label.door@4}, {label.questVictory@0}.",
                                                        EN:"As soon as {label.escorting:capital@2} reaches the {label.door@2}, {label.door@5}. Flip the Objective token and remove {label.escorting@2} from the Dungeon. Once this is done, any Hero can spend 1 MP in the {label.door@2} to exit the Dungeon. As soon as all Heroes have entered {label.door@4}, {label.questVictory@0}.",
                                                        PL:"Gdy tylko {label.escorting:capital@2} dotrze do {label.door@2}, {label.door@5}. Odwróćcie żeton Celu i usuńcie {label.escorting@2} z Podziemi. Gdy to nastąpi, każdy Bohater może wydać 1 PR w {label.door@2}, aby opuścić Podziemia. Gdy tylko wszyscy Bohaterowie wejdą {label.door@4}, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.escorting@3}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Salute 8, Difesa: 2 {symbol.blueDie}",
                                                        EN:"Health 8, Defense: 2 {symbol.blueDie}",
                                                        PL:"Zdrowie 8, Obrona: 2 {symbol.blueDie}"
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "pathToRoom-small" ],
                                            gameMode: [ "escort" ],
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
                                            forCampaign:[ "full" ],    
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms", "noDamage" ]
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
                                                    IT:"Eliminare {boss.bossBadName@0}, in attesa oltre {label.door@1}",
                                                    EN:"Eliminate {boss.bossBadName@0}, waiting beyond {label.door@1}",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, który czeka za {label.door@1}",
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
                        },
                        {
                            forCampaign:[ "2shots", "full", "mini" ],
                            forMaps:[0],
                            type:"collect",
                            objective:{
                                EN:"Collect items and bring them to a zone to win.",
                                PL:"Zbierzcie przedmioty i przynieście je do strefy, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Hellscape \"L'Artefatto Demoniaco\"",
                                EN:"Inspired by the Hellscape quest \"The Demon Artifact\"",
                                PL:"Zainspirowane misją z Hellscape \"Demoniczny Artefakt\""
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                object:[
                                                    {
                                                        IT: [ "l'artefatto", "gli artefatti", "artefatti", "artefatto", "forgiare", "degli artefatti" ],
                                                        EN: [ "the artifact", "the artifacts", "artifacts", "artifact", "forge", "of the artifacts" ],
                                                        PL: [ "artefakt", "artefakty", "artefakty", "artefakt", "wykuć", "artefaktów" ]
                                                    },{
                                                        IT: [ "il cristallo", "i cristalli", "cristalli", "cristallo", "ricomporre", "dei cristallo" ],
                                                        EN: [ "the crystal", "the crystals", "crystals", "crystal", "recompose", "of the crystals" ],
                                                        PL: [ "kryształ", "kryształy", "kryształy", "kryształ", "poskładać", "kryształów" ]
                                                    },{
                                                        IT: [ "il sigillo", "i sigilli", "sigilli", "sigillo", "comporre", "dei sigilli" ],
                                                        EN: [ "the seal", "the seals", "seals", "seal", "compose", "of the seals" ],
                                                        PL: [ "pieczęć", "pieczęcie", "pieczęcie", "pieczęć", "złożyć", "pieczęci" ]
                                                    }
                                                ],
                                                objectCategory:[
                                                    {
                                                        IT: "impugna una di queste reliquie",
                                                        EN: "hold one of these relics",
                                                        PL: "dzierży jedną z tych relikwii"
                                                    },{
                                                        IT: "stringe uno di questi oggetti arcani",
                                                        EN: "hold one of these arcane items",
                                                        PL: "dzierży jeden z tych arkanicznych przedmiotów"
                                                    },{
                                                        IT: "ne possiede uno",
                                                        EN: "own one of them",
                                                        PL: "posiada jeden z nich"
                                                    }
                                                ],
                                                realm:[
                                                    {
                                                        IT: "Il Reame Oscuro",
                                                        EN: "The Dark Realm",
                                                        PL: "Mroczna Kraina"
                                                    },{
                                                        IT: "La Rocca Abbandonata",
                                                        EN: "The Abandoned Fortress",
                                                        PL: "Opuszczona Twierdza"
                                                    },{
                                                        IT: "La Torre Demoniaca",
                                                        EN: "The Demon Tower",
                                                        PL: "Demoniczna Wieża"
                                                    }
                                                ],
                                                place:[
                                                    {
                                                        IT: "nasconde nelle sue profondit&agrave; {label.amount} {label.object@2}",
                                                        EN: "hides {label.amount} {label.object@2} in its dark depths",
                                                        PL: "skrywa w swych mrocznych głębinach {label.amount} {label.object@2}"
                                                    },{
                                                        IT: "custodisce nelle sue segrete abbandonate {label.amount} {label.object@2}",
                                                        EN: "keeps {label.amount} {label.object@2} in its abandoned dungeons",
                                                        PL: "przechowuje w swych opuszczonych lochach {label.amount} {label.object@2}"
                                                    },{
                                                        IT: "cela nei suoi meandri {label.amount} {label.object@2}",
                                                        EN: "hides {label.amount} {label.object@2} in its meanders",
                                                        PL: "ukrywa w swych zakamarkach {label.amount} {label.object@2}"
                                                    }
                                                ],
                                                amount:[
                                                    {
                                                        IT: "moltissimi",
                                                        EN: "many",
                                                        PL: "wiele"
                                                    },{
                                                        IT: "rarissimi",
                                                        EN: "very rare",
                                                        PL: "niezwykle rzadkie"
                                                    },{
                                                        IT: "potentissimi",
                                                        EN: "very powerful",
                                                        PL: "niezwykle potężne"
                                                    }
                                                ],
                                                attribute:[
                                                    {
                                                        IT: [ "demoniaco", "demoniaci" ],
                                                        EN: [ "demoniac", "demoniac" ],
                                                        PL: [ "demoniczny", "demoniczne" ]
                                                    },{
                                                        IT: [ "maledetto", "maledetti" ],
                                                        EN: [ "cursed", "cursed" ],
                                                        PL: [ "przeklęty", "przeklęte" ]
                                                    },{
                                                        IT: [ "mortale", "mortali" ],
                                                        EN: [ "deadly", "deadly" ],
                                                        PL: [ "śmiertelny", "śmiertelne" ]
                                                    }
                                                ],
                                                power:[
                                                    {
                                                        IT: [ "di un potere indicibile", "potere indicibile" ],
                                                        EN: [ "unspeakable powers", "unspeakable powers" ],
                                                        PL: [ "niewysłowioną moc", "Niewysłowiona Moc" ],
                                                    },{
                                                        IT: [ "di poteri divini", "poteri divini" ],
                                                        EN: [ "godly powers", "godly powers" ],
                                                        PL: [ "boską moc", "Boska Moc" ],
                                                    },{
                                                        IT: [ "del Sacro Dono", "Il Sacro Dono" ],
                                                        EN: [ "the Sacred Gift", "the Sacred Gift" ],
                                                        PL: [ "Święty Dar", "Święty Dar" ],
                                                    }
                                                ],
                                                risk:[
                                                    {
                                                        IT: "di trasformarsi lentamente in un demone",
                                                        EN: "slowly transforming into a demon",
                                                        PL: "powolna przemiana w demona"
                                                    },{
                                                        IT: "di perdere pian piano la sua umanit&agrave;",
                                                        EN: "slowly losing his humanity",
                                                        PL: "powolna utrata swojego człowieczeństwa"
                                                    },{
                                                        IT: "di accorciare inesorabilmente la durata della propria vita",
                                                        EN: "inexorably shortening his lifespan",
                                                        PL: "nieuchronne skrócenie własnego życia"
                                                    }
                                                ],
                                                part:[
                                                    {
                                                        IT: [ "frammento", "tutti", "i", "frammenti", "rappresentati", "stati raccolti", "Zona del Frammento" ],
                                                        EN: [ "fragment", "", "", "", "", "fragments", "Fragment's Zone"],
                                                        PL: [ "fragment", "", "", "", "", "fragmenty", "Strefa Fragmentu"]
                                                    },{
                                                        IT: [ "componente", "tutti", "i", "componenti", "rappresentati", "stati raccolti", "Zona del Componente" ],
                                                        EN: [ "component", "", "", "", "", "components", "Component's Zone"],
                                                        PL: [ "komponent", "", "", "", "", "komponenty", "Strefa Komponentu"]
                                                    },{
                                                        IT: [ "parte", "tutte", "le", "parti", "rappresentate", "state raccolte", "Zona della Parte" ],
                                                        EN: [ "part", "", "", "", "", "parts", "Part's Zone"],
                                                        PL: [ "część", "", "", "", "", "części", "Strefa Części"]
                                                    }
                                                ],
                                                destination:[
                                                    {
                                                        IT: [ "{label.object@4} {label.object@0} nella Forgia Corrotta", "Zona della Forgia Corrotta", "Forgiarli nel Fuoco Oscuro" ],
                                                        EN: [ "{label.object@4} {label.object@0} in the Corrupted Forge", "Corrupted Forge Zone", "Forge it in the Dark Fire" ],
                                                        PL: [ "{label.object@4} {label.object@0} w Skażonej Kuźni", "Strefa Skażonej Kuźni", "Wykuj go w Mrocznym Ogniu" ]
                                                    },{
                                                        IT: [ "{label.object@4} {label.object@0} nella Sacra Fonte", "Zona della Sacra Fonte", "Ricongiungerli nella Sacra Fonte" ],
                                                        EN: [ "{label.object@4} {label.object@0} in the Sacred Source", "Sacred Source Zone", "Reunite them in the Sacred Source" ],
                                                        PL: [ "{label.object@4} {label.object@0} w Świętym Źródle", "Strefa Świętego Źródła", "Połącz je w Świętym Źródle" ]
                                                    },{
                                                        IT: [ "{label.object@4} {label.object@0} nella Pressa Dorata", "Zona della Pressa Dorata", "Ricomporli nella Pressa Dorata" ],
                                                        EN: [ "{label.object@4} {label.object@0} in the Golden Press", "Golden Press Zone", "Reassemble them in the Golden Press" ],
                                                        PL: [ "{label.object@4} {label.object@0} w Złotej Prasie", "Strefa Złotej Prasy", "Złóż je ponownie w Złotej Prasie" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                collectOptionalItems:[
                                                    {
                                                        IT:[ "a raccogliere {label.part@1} {label.part@2} {label.part@3}", "raccogliendo {label.collectOptionalItems@3} {label.part@3}", "{tokensCount.objective}" ],
                                                        EN:[ "to collect all the {label.part@5}", "collecting {label.collectOptionalItems@3} {label.part@5}", "{tokensCount.objective}"],
                                                        PL:[ "zebrać wszystkie {label.part@5}", "zbierając {label.collectOptionalItems@3} {label.part@5}", "{tokensCount.objective}"]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            IT: "{label.object:capital@0} {label.attribute:capital@0}",
                                            EN: "The {label.attribute:capital@0} {label.object:capital@3}",
                                            PL: "{label.object:capital@3} {label.attribute:capital@0}"
                                        },{
                                            EN: "{label.power:capital@1}"
                                        },{
                                            IT: "{label.realm} e {label.object:capital@0}",
                                            EN: "{label.realm} and {label.object:capital@0}",
                                            PL: "{label.realm} i {label.object:capital@0}"
                                        }
                                    ],
                                    story:[
                                        {
                                            IT:"{label.realm} {label.place}. Colui che {label.objectCategory} sar&agrave; il detentore {label.power@0}, ma rischia {label.risk}!",
                                            EN:"{label.realm} {label.place}. Those who {label.objectCategory} will get {label.power@0}, but it risks {label.risk}!",
                                            PL:"{label.realm} {label.place}. Ten, kto {label.objectCategory}, otrzyma {label.power@0}, lecz grozi mu {label.risk}!",
                                        }
                                    ],
                                    objectivesHeader:[
                                        {
                                            IT:"Completate gli obiettivi nell'ordine indicato:",
                                            EN:"Complete the objectives in order:",
                                            PL:"Wykonajcie cele w podanej kolejności:"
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
                                                        IT:"Raccogliere {label.part@2} {label.part:capital@3}",
                                                        EN:"Collect the {label.part:capital@5}",
                                                        PL:"Zbierzcie {label.part:capital@5}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Raccogliere {label.part@1} e {label.collectOptionalItems@2} {label.part@2} {label.part:capital@3} nel Dungeon",
                                                        EN:"Collect all the {label.collectOptionalItems@2} {label.part:capital@5} in the Dungeon",
                                                        PL:"Zbierzcie wszystkie {label.collectOptionalItems@2} {label.part:capital@5} w Podziemiach",
                                                    }
                                                ],
                                                campaignSummary:[
                                                    {
                                                        IT:"Raccogliere {label.collectOptionalItems@2} {label.part:capital@3} nel Dungeon",
                                                        EN:"Collect {label.collectOptionalItems@2} {label.part:capital@5} in the Dungeon",
                                                        PL:"Zbierzcie {label.collectOptionalItems@2} {label.part:capital@5} w Podziemiach",
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"{label.part:capital@2} {label.part:capital@3} sono {label.part@4} dai segnalini Obiettivo con il lato colorato a faccia in su. Qualsiasi Eroe in una {label.part@6} pu&ograve; interagire con un segnalino Obiettivo con il lato colorato a faccia in su per raccoglierlo. L'Eroe che lo fa ottiene 5 PE.",
                                                        EN:"The color-side-up Objective tokens represent the {label.part:capital@5}. Any Hero standing in the {label.part@6} may interact with it to pick it up and immediately gain 5 XP.",
                                                        PL:"Żetony Celu odkryte kolorową stroną reprezentują {label.part:capital@5}. Każdy Bohater znajdujący się w {label.part@6} może wejść w interakcję z żetonem Celu odkrytym kolorową stroną, aby go podnieść. Bohater, który to zrobi, otrzymuje 5 PD."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"{label.part:capital@2} {label.part:capital@3} sono {label.part@4} dai segnalini Obiettivo con il lato colorato a faccia in su. Qualsiasi Eroe in una {label.part@6} pu&ograve; interagire con un segnalino Obiettivo con il lato colorato a faccia in su per raccoglierlo.",
                                                        EN:"The color-side-up Objective tokens represent the {label.part:capital@5}. Any Hero carrying an Objective token with the colored side up represent the {label.part:capital@5}. Any Hero standing in the {label.part@6} may interact with it to pick it up.",
                                                        PL:"Żetony Celu odkryte kolorową stroną reprezentują {label.part:capital@5}. Każdy Bohater niosący żeton Celu odkryty kolorową stroną reprezentuje {label.part:capital@5}. Każdy Bohater znajdujący się w {label.part@6} może wejść z nim w interakcję, aby go podnieść."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"{label.part:capital@2} {label.part:capital@3} sono {label.part@4} dai segnalini Obiettivo con il lato colorato a faccia in su. Qualsiasi Eroe in una {label.part@6} pu&ograve; interagire con un segnalino Obiettivo con il lato colorato a faccia in su per raccoglierlo e tutti gli Eroi guadagnano {label.miniCampaignObjectivesXp:split:tokensCount.objective} PE.",
                                                        EN:"The color-side-up Objective tokens represent the {label.part:capital@5}. Any Hero carrying an Objective token with the colored side up represent the {label.part:capital@5}. Any Hero standing in the {label.part@6} may interact with it to pick it up and all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.objective} XP.",
                                                        PL:"Żetony Celu odkryte kolorową stroną reprezentują {label.part:capital@5}. Każdy Bohater niosący żeton Celu odkryty kolorową stroną reprezentuje {label.part:capital@5}. Każdy Bohater znajdujący się w {label.part@6} może wejść z nim w interakcję, aby go podnieść, a wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.objective} PD."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        EN:"{label.destination@2}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Usare {label.part@1} e {label.collectOptionalItems@2} {label.part@2} {label.part:capital@3} per {label.destination@0}",
                                                        EN:"Use the {label.collectOptionalItems@2} {label.part:capital@5} to {label.destination@0}",
                                                        PL:"Użyjcie {label.collectOptionalItems@2} {label.part:capital@5}, aby {label.destination@0}",
                                                    }
                                                ],
                                                campaignSummary:[
                                                    {
                                                        IT:"Usare {label.part@2} {label.collectOptionalItems@2} {label.part:capital@3} per {label.destination@0}",
                                                        EN:"Use the {label.collectOptionalItems@2} {label.part:capital@5} to {label.destination@0}",
                                                        PL:"Użyjcie {label.collectOptionalItems@2} {label.part:capital@5}, aby {label.destination@0}",
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Quando {label.part@1} {label.part@2} {label.part:capital@3} sono {label.part@5}, se tutti gli Eroi che possiedono almeno 1 {label.part:capital@0} si trovano nella {label.destination@1} (rappresentata dal segnalino Obiettivo grigio), un qualsiasi Eroe nella stessa Zona pu&ograve; spendere 1 azione per {label.object@4} {label.object@1} e {label.questVictory@1}.",
                                                        EN:"When all of the {label.part:capital@5} have been collected, if all the Heroes with at least 1 {label.part:capital@0} are in the {label.destination@1} (the gray side-up Objective token), any Hero in that Zone may spend 1 action to {label.object@4} {label.object@0} and {label.questVictory@1}.",
                                                        PL:"Gdy zbierzecie wszystkie {label.part:capital@5}, jeśli wszyscy Bohaterowie posiadający co najmniej 1 {label.part:capital@0} znajdują się w {label.destination@1} (żeton Celu odkryty szarą stroną), dowolny Bohater w tej samej Strefie może wydać 1 akcję, aby {label.object@4} {label.object@0} i {label.questVictory@1}."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Quando {label.part@2} {label.collectOptionalItems@2} {label.part:capital@3} sono {label.part@5}, se tutti gli Eroi che possiedono almeno 1 {label.part:capital@0} si trovano nella {label.destination@1} (rappresentata dal segnalino Obiettivo grigio), un qualsiasi Eroe nella stessa Zona pu&ograve; spendere 1 azione per {label.object@4} {label.object@1} e {label.questVictory@1}.",
                                                        EN:"When the {label.collectOptionalItems@2} {label.part:capital@5} have been collected, if all the Heroes with at least 1 {label.part:capital@0} are in the {label.destination@1} (the gray side-up Objective token), any Hero in that Zone may spend 1 action to {label.object@4} {label.object@0} and {label.questVictory@1}.",
                                                        PL:"Gdy zbierzecie {label.collectOptionalItems@2} {label.part:capital@5}, jeśli wszyscy Bohaterowie posiadający co najmniej 1 {label.part:capital@0} znajdują się w {label.destination@1} (żeton Celu odkryty szarą stroną), dowolny Bohater w tej samej Strefie może wydać 1 akcję, aby {label.object@4} {label.object@0} i {label.questVictory@1}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "pathToRoom", "roamingToRoom" ],
                                            gameMode: [ "collectAndDeliver" ],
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
                                                    IT:"Eliminare {boss.bossBadName@0}, guardiano del potere {label.object@5}",
                                                    EN:"Eliminate {boss.bossBadName@0}, guardian {label.object@5} power",
                                                    PL:"Wyeliminujcie {boss.bossBadName@0}, strażnika mocy {label.object@5}",
                                                }
                                            }
                                        ],
                                        preparation:{
                                            IT:"<p>Rimuovere tutti i segnalini Obiettivo dall'inventario degli Eroi.</p>",
                                            EN:"<p>Remove all Objective tokens from the Heroes' inventories.</p>",
                                            PL:"<p>Usuńcie wszystkie żetony Celu z ekwipunku Bohaterów.</p>"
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
                        },
                        {
                            forCampaign:[ "2shots", "full", "mini" ],
                            forActs:[2,3],
                            forMaps:[0,1],
                            type:"collecttimed",
                            objective:{
                                EN:"Collect items within the time limit and reach a zone to win.",
                                PL:"Zbierzcie przedmioty w limicie czasu i dotrzyjcie do strefy, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Hellscape \"Le Chiavi delle Anime\"",
                                EN:"Inspired by the Hellscape quest \"The Soul Keys\"",
                                PL:"Zainspirowane misją z Hellscape \"Klucze Dusz\""
                            },
                            suggestedTilesCount:3,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                intro:[
                                                    {
                                                        IT:[ "A quanto pare, &egrave;" ],
                                                        EN:[ "Apparently, it is" ],
                                                        PL:[ "Najwyraźniej to" ]
                                                    },{
                                                        IT:[ "Non ci sono dubbi: &egrave;" ],
                                                        EN:[ "There is no doubt about it: it is" ],
                                                        PL:[ "Nie ma co do tego wątpliwości: to" ],
                                                    },{
                                                        IT:[ "Finalmente lo abbiamo scoperto. &Egrave;" ],
                                                        EN:[ "We finally found out. It is" ],
                                                        PL:[ "W końcu się dowiedzieliśmy. To" ]
                                                    }
                                                ],
                                                culprit:[
                                                    {
                                                        IT:[ "la Morte", "la", "l'", "incarnata" ],
                                                        EN:[ "the Death", "the", "the", "embodied" ],
                                                        PL:[ "Śmierć", "", "", "wcielona" ]
                                                    },{
                                                        IT:[ "il Male", "il", "l'", "incarnato" ],
                                                        EN:[ "the Evil", "the", "the", "embodied" ],
                                                        PL:[ "Zło", "", "", "wcielone" ]
                                                    },{
                                                        IT:[ "la Pestilenza", "la", "l'", "incarnata" ],
                                                        EN:[ "the Pestilence", "the", "the", "embodied" ],
                                                        PL:[ "Zaraza", "", "", "wcielona" ]
                                                    }
                                                ],
                                                culpritBody:[
                                                    {
                                                        IT:[ "in persona" ],
                                                        EN:[ "in person" ],
                                                        PL:[ "we własnej osobie" ]
                                                    },{
                                                        IT:[ "in carne ed ossa" ],
                                                        EN:[ "in flesh and blood" ],
                                                        PL:[ "z krwi i kości" ]
                                                    },{
                                                        IT:[ "{label.culprit@3}" ],
                                                        EN:[ "{label.culprit@3}" ]
                                                    }
                                                ],
                                                culpritOf:[
                                                    {
                                                        IT:[ "{label.culprit@1} responsabile" ],
                                                        EN:[ "responsible for" ],
                                                        PL:[ "sprawca" ]
                                                    },{
                                                        IT:[ "{label.culprit@2}origine" ],
                                                        EN:[ "the origin of" ],
                                                        PL:[ "źródło" ]
                                                    },{
                                                        IT:[ "{label.culprit@1} causa" ],
                                                        EN:[ "the cause of" ],
                                                        PL:[ "przyczyna" ]
                                                    }
                                                ],
                                                event:[
                                                    {
                                                        IT:[ "di questa nuova Oscurit&agrave;" ],
                                                        EN:[ "this new Darkness" ],
                                                        PL:[ "tej nowej Ciemności" ]
                                                    },{
                                                        IT:[ "di questa ondata di omicidi" ],
                                                        EN:[ "this wave of murders" ],
                                                        PL:[ "tej fali morderstw" ]
                                                    },{
                                                        IT:[ "di queste recenti sparizioni" ],
                                                        EN:[ "these recent kidnappings" ],
                                                        PL:[ "tych niedawnych porwań" ]
                                                    }
                                                ],
                                                chance:[
                                                    {
                                                        IT:[ "Ma &egrave; possibile raggiungere" ],
                                                        EN:[ "But is it possible to reach" ],
                                                        PL:[ "Ale czy można dosięgnąć" ]
                                                    },{
                                                        IT:[ "&Egrave; davvero possibile incontrare" ],
                                                        EN:[ "It is truly possible to meet" ],
                                                        PL:[ "Czy naprawdę można spotkać" ]
                                                    },{
                                                        IT:[ "Ma dove si sta nascondendo" ],
                                                        EN:[ "But where is it hiding" ],
                                                        PL:[ "Ale gdzie się ukrywa" ]
                                                    }
                                                ],
                                                discover:[
                                                    {
                                                        IT:[ "C'&egrave; solo un modo per scoprirlo." ],
                                                        EN:[ "There's only one way to find out." ],
                                                        PL:[ "Jest tylko jeden sposób, aby się przekonać." ]
                                                    },{
                                                        IT:[ "Qualcuno dice di aver scoperto un modo..." ],
                                                        EN:[ "Someone says they've discovered a way..." ],
                                                        PL:[ "Ktoś twierdzi, że odkrył sposób..." ]
                                                    },{
                                                        IT:[ "Esiste un modo..." ],
                                                        EN:[ "There is a way..." ],
                                                        PL:[ "Jest pewien sposób..." ]
                                                    }
                                                ],
                                                item:[
                                                    {
                                                        IT:[ "le", "Chiavi", "una", "Chiave", "1 sola Chiave" ],
                                                        EN:[ "the", "Keys", "one", "Key", "1 single Key"],
                                                        PL:[ "", "Klucze Dusz", "jeden", "Klucz Duszy", "1 jedyny Klucz Duszy"]
                                                    },{
                                                        IT:[ "le", "Schegge", "una", "Scheggia", "1 sola Scheggia" ],
                                                        EN:[ "the", "Shards", "one", "Shard", "1 single Shard"],
                                                        PL:[ "", "Odłamki Światła", "jeden", "Odłamek Światła", "1 jedyny Odłamek Światła"]
                                                    },{
                                                        IT:[ "i", "Frammenti", "un", "Frammento", "1 solo Frammento" ],
                                                        EN:[ "the", "Fragments", "one", "Fragment", "1 single Fragment"],
                                                        PL:[ "", "Fragmenty Cieni", "jeden", "Fragment Cienia", "1 jedyny Fragment Cienia"]
                                                    }
                                                ],
                                                itemOf:[
                                                    {
                                                        IT:[ "delle Anime", "dell'Anima" ],
                                                        EN:[ "Soul", "of Soul"],
                                                        PL:[ "", ""]
                                                    },{
                                                        IT:[ "della Luce", "della Luce" ],
                                                        EN:[ "Light", "of Light"],
                                                        PL:[ "", ""]
                                                    },{
                                                        IT:[ "delle Ombre", "dell'Ombra" ],
                                                        EN:[ "Shadow", "of Shadow"],
                                                        PL:[ "", ""]
                                                    }
                                                ],
                                                exit:[
                                                    {
                                                        IT:[ "il Passaggio", "del Passaggio", "dal Passaggio" ],
                                                        EN:[ "the Passage", "Passage", "from the Passage" ],
                                                        PL:[ "Przejście", "Przejścia", "z Przejścia" ]
                                                    },{
                                                        IT:[ "il Portale", "del Portale", "dal Portale" ],
                                                        EN:[ "the Portal", "Portal", "from the Portal" ],
                                                        PL:[ "Portal", "Portalu", "z Portalu" ]
                                                    },{
                                                        IT:[ "il Cancello", "del Cancello", "dal Cancello" ],
                                                        EN:[ "the Gate", "Gate", "from the Gate" ],
                                                        PL:[ "Brama", "Bramy", "z Bramy" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                collectTime:[
                                                    {
                                                        IT:[ "risparmiare tempo", "raccogliendo collettivamente 3 segnalini Tempo o pi&ugrave;" ],
                                                        EN:[ "spare some time", "collectively collecting 3 Time tokens or more" ],
                                                        PL:[ "oszczędzić trochę czasu", "zbierając łącznie 3 lub więcej żetonów Czasu" ]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            IT: "{label.item:capital@0} {label.item@1} {label.itemOf@0}",
                                            EN: "{label.item:capital@0} {label.itemOf@0} {label.item@1}"
                                        },{
                                            EN: "{label.culprit:capital@0} {label.culpritBody@0}"
                                        },{
                                            IT: "{label.item:capital@0} {label.item:capital@1} e {label.exit@0}",
                                            EN: "{label.item:capital@0} {label.item:capital@1} and {label.exit@0}",
                                            PL: "{label.item:capital@1} i {label.exit@0}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.intro@0} {label.culprit@0} {label.culpritBody@0}, {label.culpritOf@0} {label.event@0}. {label.chance@0} {label.culprit@0}? {label.discover@0}"
                                        }
                                    ],
                                    objectivesHeader:[
                                        {
                                            IT:"Completate gli obiettivi nell'ordine indicato:",
                                            EN:"Complete the objectives in order:",
                                            PL:"Wykonajcie cele w podanej kolejności:"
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
                                                        IT:"Raccogliere {label.item@0} {label.item@1} {label.itemOf@0}",
                                                        EN:"Collect {label.item@0} {label.itemOf@0} {label.item@1}",
                                                        PL:"Zbierzcie {label.item@1}",
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Raccogliere {label.item@0} {label.item@1} prima che svaniscano",
                                                        EN:"Collect {label.item@0} {label.item@1} before they vanish",
                                                        PL:"Zbierzcie {label.item@1}, zanim znikną",
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Fuggire {label.exit@2}",
                                                        EN:"Escape {label.exit@2}",
                                                        PL:"Uciekajcie {label.exit@2}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Uscire dal Dungeon attraverso {label.exit@0}",
                                                        EN:"Exit the Dungeon via {label.exit@0}",
                                                        PL:"Opuśćcie Podziemia przez {label.exit@0}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.exit:capital@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"La Camera {label.exit@1} &egrave; accessibile soltanto attraverso la porta dal bordo rosso. Questa porta &egrave; chiusa a chiave e pu&ograve; essere aperta solo quando gli Eroi possiedono collettivamente {label.item@0} {tokensCount.objective} {label.item@1} {label.itemOf@0} per accedere alla Camera. Un Eroe che si trova nella zona {label.exit@1} (il segnalino Obiettivo grigio) pu&ograve; spendere 1 PM per uscire dal Dungeon. Non appena tutti gli Eroi sono usciti dal Dungeon, {label.questVictory@0}.",
                                                        EN:"The {label.exit@1} Chamber is only accessible through the red-bordered door. This door is locked and can only be opened when the Heroes collectively own {label.item@0} {tokensCount.objective} {label.itemOf@0} {label.item@1} to access the Chamber. A Hero in the {label.exit@1} area (the gray Objective token) can spend 1 MP to exit the Dungeon. As soon as all Heroes have exited the Dungeon, {label.questVictory@0}.",
                                                        PL:"Komnata {label.exit@1} jest dostępna wyłącznie przez drzwi z czerwonym obramowaniem. Te drzwi są zamknięte na klucz i można je otworzyć dopiero, gdy Bohaterowie posiadają łącznie {label.item@0} {tokensCount.objective} {label.itemOf@0} {label.item@1}, aby wejść do Komnaty. Bohater znajdujący się w obszarze {label.exit@1} (szary żeton Celu) może wydać 1 PR, aby opuścić Podziemia. Gdy tylko wszyscy Bohaterowie opuszczą Podziemia, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Il Tempo Stringe",
                                                        EN:"Time is Running Out",
                                                        PL:"Czas ucieka"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Durante la preparazione, collocate i segnalini Tempo su ogni segnalino Obiettivo nella stessa Zona. Durante ogni Fase dell'Oscurit&agrave;, rimuovete 1 segnalino Tempo da ogni segnalino Obiettivo. Se in un qualsiasi momento i giocatori devono rimuovere un segnalino da un segnalino Obiettivo e non ne rimane nessuno, esso scompare e la Missione termina con una sconfitta.",
                                                        EN:"During setup, place Time tokens on each Objective token in the same Zone. During each Darkness Phase, remove 1 Time token from each Objective token. If at any time players must remove a token from an Objective token and none remains, it disappears and the Mission ends in defeat.",
                                                        PL:"Podczas przygotowania umieśćcie żetony Czasu na każdym żetonie Celu w tej samej Strefie. Podczas każdej Fazy Ciemności usuńcie 1 żeton Czasu z każdego żetonu Celu. Jeśli w dowolnym momencie gracze muszą usunąć żeton z żetonu Celu, a nie pozostał już żaden, znika on, a Misja kończy się porażką."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Raccogliere {label.item@0} {label.item@1} {label.itemOf@0}",
                                                        EN:"Collect {label.item@0} {label.itemOf@0} {label.item@1}",
                                                        PL:"Zbierzcie {label.item@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Ogni segnalino Obiettivo rappresenta {label.item@2} {label.item@3} {label.itemOf@1}. Un qualsiasi Eroe che si trovi nella stessa Zona di {label.item@2} {label.item@3} {label.itemOf@1} pu&ograve; spendere 1 azione per raccoglierla. Ogni volta che {label.item@2} {label.item@3} {label.itemOf@1} viene raccolta, i segnalini Tempo su di esso vengono rimossi e ogni Eroe ottiene 8 PE. Ricordate che {label.item@0} {label.item@1} {label.itemOf@0} stanno scomparendo: se anche {label.item@4} scompare, la Missione termina con una sconfitta.",
                                                        EN:"Each Objective token represents {label.item@2} {label.itemOf@0} {label.item@3}. Any Hero in the same Zone as {label.item@2} {label.itemOf@0} {label.item@3} can spend 1 action to pick it up. Each time {label.item@2} {label.itemOf@0} {label.item@3} is picked up, the Time tokens are removed and all Heroes gain 8 XP. Remember that {label.item@0} {label.itemOf@0} {label.item@1} are disappearing: if {label.item@4} disappears, the Mission ends in defeat.",
                                                        PL:"Każdy żeton Celu reprezentuje {label.item@2} {label.itemOf@0} {label.item@3}. Każdy Bohater znajdujący się w tej samej Strefie co {label.item@2} {label.itemOf@0} {label.item@3} może wydać 1 akcję, aby go podnieść. Za każdym razem, gdy {label.item@2} {label.itemOf@0} {label.item@3} zostaje podniesiony, żetony Czasu z niego są usuwane, a wszyscy Bohaterowie zyskują 8 PD. Pamiętajcie, że {label.item@0} {label.itemOf@0} {label.item@1} znikają: jeśli {label.item@4} również zniknie, Misja kończy się porażką."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Ogni segnalino Obiettivo rappresenta {label.item@2} {label.item@3} {label.itemOf@1}. Un qualsiasi Eroe che si trovi nella stessa Zona di {label.item@2} {label.item@3} {label.itemOf@1} pu&ograve; spendere 1 azione per raccoglierla insieme ai suoi segnalini Tempo rimasti. Ricordate che {label.item@0} {label.item@1} {label.itemOf@0} stanno scomparendo: se anche {label.item@4} scompare, la Missione termina con una sconfitta.",
                                                        EN:"Each Objective token represents {label.item@2} {label.itemOf@0} {label.item@3}. Any Hero in the same Zone as {label.item@2} {label.itemOf@0} {label.item@3} can spend 1 action to pick it up with its remaining Time tokens. Remember that {label.item@0} {label.itemOf@0} {label.item@1} are disappearing: if {label.item@4} disappears, the Mission ends in defeat.",
                                                        PL:"Każdy żeton Celu reprezentuje {label.item@2} {label.itemOf@0} {label.item@3}. Każdy Bohater znajdujący się w tej samej Strefie co {label.item@2} {label.itemOf@0} {label.item@3} może wydać 1 akcję, aby go podnieść wraz z pozostałymi na nim żetonami Czasu. Pamiętajcie, że {label.item@0} {label.itemOf@0} {label.item@1} znikają: jeśli {label.item@4} również zniknie, Misja kończy się porażką."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"Ogni segnalino Obiettivo rappresenta {label.item@2} {label.item@3} {label.itemOf@1}. Un qualsiasi Eroe che si trovi nella stessa Zona di {label.item@2} {label.item@3} {label.itemOf@1} pu&ograve; spendere 1 azione per raccoglierla insieme ai suoi segnalini Tempo rimasti e ogni Eroe ottiene {label.miniCampaignObjectivesXp:split:tokensCount.objective} PE. Ricordate che {label.item@0} {label.item@1} {label.itemOf@0} stanno scomparendo: se anche {label.item@4} scompare, la Missione termina con una sconfitta.",
                                                        EN:"Each Objective token represents {label.item@2} {label.itemOf@0} {label.item@3}. Any Hero in the same Zone as {label.item@2} {label.itemOf@0} {label.item@3} can spend 1 action to pick it up with its remaining Time tokens and all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.objective} XP. Remember that {label.item@0} {label.itemOf@0} {label.item@1} are disappearing: if {label.item@4} disappears, the Mission ends in defeat.",
                                                        PL:"Każdy żeton Celu reprezentuje {label.item@2} {label.itemOf@0} {label.item@3}. Każdy Bohater znajdujący się w tej samej Strefie co {label.item@2} {label.itemOf@0} {label.item@3} może wydać 1 akcję, aby go podnieść wraz z pozostałymi na nim żetonami Czasu, a wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.objective} PD. Pamiętajcie, że {label.item@0} {label.itemOf@0} {label.item@1} znikają: jeśli {label.item@4} również zniknie, Misja kończy się porażką."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Piani Eterei",
                                                        EN:"Ethereal Planes",
                                                        PL:"Eteryczne Płaszczyzny"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I nemici possono liberamente muoversi attraverso le porte anche se sono chiuse. Le porte chiuse bloccano comunque la Linea di Vista.",
                                                        EN:"Enemies can freely move through doors even if they are closed. Closed doors still block the Line of Sight.",
                                                        PL:"Wrogowie mogą swobodnie przechodzić przez drzwi, nawet jeśli są zamknięte. Zamknięte drzwi wciąż blokują Linię Wzroku."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "pathToRoom-small" ],
                                            gameMode: [ "collectTimed" ],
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
                                            forCampaign:[ "full", "mini" ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms", "collectTime" ]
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
                                                    IT:"Eliminare {boss.bossBadName@0}, {label.culprit@0} {label.culpritBody@0}",
                                                    EN:"Eliminate {boss.bossBadName@0}, {label.culprit@0} {label.culpritBody@0}",
                                                    PL:"Wyeliminujcie {boss.bossBadName@0}, {label.culprit@0} {label.culpritBody@0}",
                                                }
                                            }
                                        ],
                                        preparation:{
                                            IT:"<p>Rimuovere tutti i segnalini Obiettivo dall'inventario degli Eroi.</p>",
                                            EN:"<p>Remove all Objective tokens from the Heroes' inventories.</p>",
                                            PL:"<p>Usuńcie wszystkie żetony Celu z ekwipunku Bohaterów.</p>"
                                        },
                                        campaignPreparation:{
                                            IT:"<p>Rimuovere tutti i segnalini Obiettivo e Tempo dall'inventario degli Eroi.</p>",
                                            EN:"<p>Remove all Objective and Time tokens from the Heroes' inventories.</p>",
                                            PL:"<p>Usuńcie wszystkie żetony Celu i Czasu z ekwipunku Bohaterów.</p>"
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
                        }
                    ]
                }
            ]
        }
    ]

});