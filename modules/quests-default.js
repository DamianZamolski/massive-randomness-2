ModManager.modules.push(function(){

    return [
        {

            id:"quests-default",
            needs:[ ],
            provides:[ "quests-default" ],
            label:{
                EN:"MD2 quest generator default data"
            },
            content:[
                {
                    type:"globalLabels",
                    data:{
                        objectives:{
                            IT:"Obiettivi della missione",
                            EN:"Quest objectives",
                            PL:"Cele misji"
                        },
                        specialRules:{
                            IT:"Regole speciali",
                            EN:"Quest special rules",
                            PL:"Zasady specjalne misji"
                        },
                        challenges:{
                            IT:"Sfide",
                            EN:"Challenges",
                            PL:"Wyzwania"
                        },
                        challengesExplanation:{
                            IT:"Se sei in cerca di pericolo e gloria puoi affrontare questa avventura seguendo una o pi&ugrave; di queste regole aggiuntive:",
                            EN:"If you are seeking danger and glory you can tackle this adventure by following one or more of these additional rules:",
                            PL:"Jeśli szukasz niebezpieczeństwa i chwały, możesz zmierzyć się z tą przygodą, stosując jedną lub więcej z tych dodatkowych zasad:"
                        },
                        requiredTiles:{
                            IT:"Tessere richieste",
                            EN:"Tiles needed",
                            PL:"Wymagane kafelki"
                        },
                        upTo:{
                            IT:"Fino a",
                            EN:"Up to",
                            PL:"Do"
                        },
                        lootRatio:{
                            IT:"I segnalini Bottino vanno collocati in base al numero di Eroi:",
                            EN:"Loot tokens are placed according to the number of Heroes:",
                            PL:"Żetony Łupu umieszcza się zależnie od liczby Bohaterów:"
                        },
                        questHeader:{
                            IT:"Avventura One-Shot:",
                            EN:"One-Shot Quest:",
                            PL:"Misja jednorazowa:"
                        },
                        questFooter:{
                            IT:"Massive Randomness 2 &dash; Avventura One-Shot",
                            EN:"Massive Randomness 2 &dash; One Shot Quest",
                            PL:"Massive Randomness 2 &dash; Misja jednorazowa"
                        },
                        showHiddenText:{
                            IT:"Mostra testo nascosto",
                            EN:"Show hidden text",
                            PL:"Pokaż ukryty tekst"
                        },
                        massiveDarkness1:{
                            EN:"from Massive Darkness 1",
                            IT:"da Massive Darkness 1",
                            PL:"z Massive Darkness 1"
                        }
                    }
                },{
                    type:"specialRules",
                    data:{
                        noLydian:[
                            {
                                priority:10,
                                type:"rule",
                                name:{
                                    IT:"Sonno di Lyidan",
                                    EN:"Lyidan's Sleep",
                                    PL:"Sen Lyidana"
                                },
                                explanation:{
                                    IT:"Rimuovere le carte di Lyidan da tutti i mazzi dei Mostri Erranti.",
                                    EN:"Remove Lyidan cards from all Roaming Monster decks.",
                                    PL:"Usuń karty Lyidana ze wszystkich talii Grasujących Potworów."
                                }
                            }
                        ]
                    }
                }
            ]
        },{

            id:"quests-default",
            needs:[ ],
            provides:[ "quests-default", "quest-default-zombicide" ],
            label:{
                EN:"MD2 quest generator default data (Zombicide rules)"
            },
            content:[
                {
                    type:"specialRules",
                    data:{
                        zombicideTiles:[
                            {
                                priority:9,
                                type:"rule",
                                name:{
                                    IT:"Cross-over con Zombicide",
                                    EN:"Zombicide Cross-over",
                                    PL:"Cross-over z Zombicide"
                                },
                                explanation:{
                                    IT:"Le tessere di Zombicide (indicate con <b>[Z]</b>) sono da considerarsi divise in 3&times;3 Zone come le tessere di Massive Darkness. Gli edifici sono da equivalenti alle Camere di Massive Darkness 2 ed i muri sui bordi di una tessera o tra una Zona di edificio ed una Zona di strada sono da considerarsi sempre chiusi, a meno che non vi sia un segnalino Porta. Le tessere di Zombicide sono ambientate all'esterno, per cui le Zone di strada sono considerate Zone di Luce e le Zone degli edifici sono considerate Zone d'Ombra.",
                                    EN:"The Zombicide tiles (indicated with <b>[Z]</b>) are to be considered split into 3&times;3 Zones like the Massive Darkness tiles. The buildings are equivalent to Massive Darkness 2 Chambers and the walls on tile borders or between a building Zone and a street Zone are always considered closed unless there is a door token. Zombicide tiles are set outdoors, so the street Zones are considered Light Zones and the building Zones are considered Shadow Zones.",
                                    PL:"Kafelki Zombicide (oznaczone symbolem <b>[Z]</b>) należy traktować jako podzielone na Strefy 3&times;3, tak jak kafelki Massive Darkness. Budynki odpowiadają Komnatom Massive Darkness 2, a ściany na krawędziach kafelka lub między Strefą budynku a Strefą ulicy są zawsze uznawane za zamknięte, chyba że znajduje się tam żeton Drzwi. Kafelki Zombicide rozgrywają się na zewnątrz, więc Strefy ulic uznaje się za Strefy Światła, a Strefy budynków za Strefy Cienia."
                                }
                            }
                        ],
                        zombicideHedges:[
                            {
                                priority:9,
                                type:"rule",
                                name:{
                                    IT:"Ostacoli",
                                    EN:"Obstacles",
                                    PL:"Przeszkody"
                                },
                                explanation:{
                                    IT:"Gli ostacoli (siepi, ponti, etc.) stampati sulle tessere possono essere attraversate normalmente ma interrompono le Linee di Vista di Eroi e Nemici.",
                                    EN:"Obstacles (hedges, brodges, etc.) printed on tiles can be crossed normally but interrupt Lines of Sight of Heroes and Enemies.",
                                    PL:"Przeszkody (żywopłoty, mostki itp.) nadrukowane na kafelkach można normalnie przekraczać, ale przerywają Linie Wzroku Bohaterów i Wrogów."
                                }
                            }
                        ],
                        zombicideWater:[
                            {
                                priority:9,
                                type:"rule",
                                name:{
                                    IT:"Le Zone Allagate",
                                    EN:"The Waterholes",
                                    PL:"Zalane Strefy"
                                },
                                explanation:{
                                    IT:"Nemici ed Eroi si muovono regolarmente attraverso le Zone Allagate ma devono spendere 1 PM in pi&ugrave; per uscire da una Zona Allagata attraverso un cornicione.",
                                    EN:"Enemies and Heroes move through Waterholes regularly but must spend 1 extra MP to leave a Waterhole through a Ledge.",
                                    PL:"Wrogowie i Bohaterowie poruszają się przez Zalane Strefy normalnie, ale muszą wydać 1 dodatkowy PR, aby opuścić Zalaną Strefę przez występ."
                                }
                            }
                        ],
                        zombicideSolidWalls:[
                            {
                                priority:9,
                                type:"rule",
                                name:{
                                    IT:"I Bastioni",
                                    EN:"The Ramparts",
                                    PL:"Wały"
                                },
                                explanation:{
                                    IT:"Le tessere delle torri contengono sia Zone degli edifici che Zone di strada, delimitate dai bastioni:<ul>"+
                                        "<li>I bastioni non possono essere attraversati, ma non bloccano le Linee di Vista.</li>"+
                                        "<li>&Egrave; possibile tirare attraverso i bastioni.</li>"+
                                        "<li>Un Eroe o un Nemico nella Zona di una torre pu&ograve; vedere al di sopra di un edificio, fino alle Zone oltre di esso. Analogamente, qualsiasi Eroe o Nemico in una di quelle Zone possiede Linea di Vista fino all'Eroe o al Nemico sulla torre.</li>"+
                                        "<li>Un Eroe pu&ograve; tirare dalla Zona di una torre al di sopra di una Zona di un edificio. La Zona dell'edificio attraversata dal tiro conta ai fini di determinare la gittata dell'arma o dell'incantesimo, ma non &egrave; raggiunta da una Linea di Vista.</li>"+
                                        "<li>Non &egrave; possibile tracciare Linee di Vista tra le Zone delle torri delimitate dai bastioni e le zone degli edifici adiacenti a esse, nemmeno se c'&egrave; una porta aperta.</li>"+
                                        "</ul>",
                                    EN:"Tower tiles feature both building and street Zones, bordered by ramparts:<ul>"+
                                        "<li>Ramparts can't be crossed but don't block Lines of Sight</li>"+
                                        "<li>Ramparts can be shot through.</li>"+
                                        "<li>A Hero or Enemy in a tower Zone can see over a building to Zones beyond it. Likewise, any Hero or Enemy in one of these Zones has a Line of Sight to the Hero or Enemy on the tower.</li>"+
                                        "<li>A Hero can shoot from a tower Zone, over a building Zone. The building Zone that is shot through counts towards the weapon or spell's Range, but there is no Line of Sight to it.</li>"+
                                        "<li>Lines of Sight can't be drawn between tower Zones bordered with ramparts and building Zones next to them, even with an open door.</li>"+
                                        "</ul>",
                                    PL:"Kafelki wież zawierają zarówno Strefy budynków, jak i Strefy ulic, oddzielone wałami:<ul>"+
                                        "<li>Wałów nie można przekraczać, ale nie blokują Linii Wzroku.</li>"+
                                        "<li>Przez wały można strzelać.</li>"+
                                        "<li>Bohater lub Wróg w Strefie wieży widzi ponad budynkiem Strefy za nim. Podobnie każdy Bohater lub Wróg w jednej z tych Stref ma Linię Wzroku do Bohatera lub Wroga na wieży.</li>"+
                                        "<li>Bohater może strzelać ze Strefy wieży ponad Strefą budynku. Strefa budynku, przez którą przebiega strzał, liczy się do Zasięgu broni lub zaklęcia, ale nie ma do niej Linii Wzroku.</li>"+
                                        "<li>Nie można wyznaczać Linii Wzroku między Strefami wież oddzielonymi wałami a sąsiadującymi z nimi Strefami budynków, nawet przy otwartych drzwiach.</li>"+
                                        "</ul>"
                                }
                            }
                        ]
                    }
                }
            ]
        }
    ]

});