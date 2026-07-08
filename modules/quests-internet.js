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
                PL:[ "zostaje wyeliminowany", "zostaje wyeliminowany" ]
            }
        ];

    return [
        {

            id:"quests-internet",
            needs:[ "quests-default", "md2-hellscape" ],
            provides:[ "quests", "quests-internet", "untranslated-fr" ],
            label:{
                EN:"MD2 Fanmade quests inspired quest models"
            },
            content:[
                {
                    type:"quests",
                    data:[
                        {
                            forCampaign:[ ], // Uses armor sets.
                            type:"armorToBoss",
                            objective:{
                                EN:"Collect an armor set, elimiminate a Roaming Monster, and reach a Zone to win.",
                                PL:"Zbierz komplet pancerza, wyeliminuj Grasującego Potwora i dotrzyj do Strefy, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di hugolink10/Zoju su BGG \"The Warrior of Light\"",
                                EN:"Inspired by hugolink10/Zoju quest on BGG \"The Warrior of Light\"",
                                PL:"Zainspirowane misją hugolink10/Zoju z BGG „The Warrior of Light”"
                            },
                            suggestedTilesCount:5,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                lightBad:[
                                                    {
                                                        IT:[ "L'Oscurit&agrave; &egrave; pi&ugrave; forte che mai."],
                                                        EN:[ "Darkness is stronger than ever." ],
                                                        PL:[ "Mrok jest silniejszy niż kiedykolwiek." ]
                                                    },{
                                                        IT:[ "La Luce sembra averci abbandonato." ],
                                                        EN:[ "The Light seems to have abandoned us." ],
                                                        PL:[ "Wydaje się, że Światło nas opuściło." ]
                                                    },{
                                                        IT:[ "Abbiamo ormai perso ogni speranza." ],
                                                        EN:[ "We have now lost all hope." ],
                                                        PL:[ "Straciliśmy już wszelką nadzieję." ]
                                                    }
                                                ],
                                                veryBad:[
                                                    {
                                                        IT:[ "L'umanit&agrave; sta per perdere la guerra mentre le forze del male diventano sempre pi&ugrave; forti." ],
                                                        EN:[ "Mankind is about to lose the war as the forces of evil only grow stronger." ],
                                                        PL:[ "Ludzkość jest o krok od przegrania wojny, a siły zła stają się coraz potężniejsze." ]
                                                    },{
                                                        IT:[ "Nessuno &egrave; riuscito a impedire l'arrivo del Grande Distruttore e nessuno potr&agrave; fermarlo." ],
                                                        EN:[ "Nobody managed to prevent the arrival of the Great Destroyer and no one will be able to stop it." ],
                                                        PL:[ "Nikt nie zdołał zapobiec nadejściu Wielkiego Niszczyciela i nikt nie zdoła go powstrzymać." ]
                                                    },{
                                                        IT:[ "L'alleanza con i Demoni &egrave; saltata e non riusciremo mai a sconfiggerli tutti." ],
                                                        EN:[ "The alliance with the Demons is broken and we will never be able to defeat them all." ],
                                                        PL:[ "Sojusz z Demonami legł w gruzach i nigdy nie zdołamy pokonać ich wszystkich." ]
                                                    }
                                                ],
                                                lastHope:[
                                                    {
                                                        IT:[ "L'ultima speranza che abbiamo &egrave; recuperare {label.equipment@0}" ],
                                                        EN:[ "The last hope is to recover {label.equipment@0}" ],
                                                        PL:[ "Ostatnią nadzieją jest odzyskanie {label.equipment@0}" ],
                                                    },{
                                                        IT:[ "Ci rimane una sola possibilit&agrave;: trovare {label.equipment@0}" ],
                                                        EN:[ "We only have one possibility left: find {label.equipment@0}" ],
                                                        PL:[ "Pozostała nam tylko jedna możliwość: odnaleźć {label.equipment@0}" ],
                                                    },{
                                                        IT:[ "Ma non tutto &egrave; perduto: dobbiamo prendere {label.equipment@0}" ],
                                                        EN:[ "We only have one possibility left: we must take {label.equipment@0}" ],
                                                        PL:[ "Nie wszystko stracone: musimy zdobyć {label.equipment@0}" ],
                                                    }
                                                ],
                                                legend:[
                                                    {
                                                        IT:[ "che, secondo le antiche leggende, era destinato al Guerriero della Luce.", "il Guerriero della Luce" ],
                                                        EN:[ "for the Warrior of Light from legends old.", "the Warrior of Light" ],
                                                        PL:[ "dla Wojownika Światła ze starych legend.", "Wojownik Światła" ]
                                                    },{
                                                        EN:[ "that the Sun gave to humans.", "the Gift of the Sun" ],
                                                        IT:[ "che il Sole ha donato agli umani.", "il Dono del Sole" ],
                                                        PL:[ "który Słońce podarowało ludziom.", "Dar Słońca" ]
                                                    },{
                                                        EN:[ "which, as it has been said for centuries, is capable of devouring Shadows.", "the Shadow Eater" ],
                                                        IT:[ "che, si narra da secoli, sia in grado di divorare le Ombre.", "il Divoratore di Ombre" ],
                                                        PL:[ "który, jak głoszą od wieków, potrafi pożerać Cienie.", "Pożeracz Cieni" ]
                                                    }
                                                ],
                                                chosenOne:[
                                                    {
                                                        IT:[ "l'Eletto", "l'Eletto riceve" ],
                                                        EN:[ "the Chosen One", "the Chosen One receives" ],
                                                        PL:[ "Wybraniec", "Wybraniec otrzymuje" ]
                                                    },{
                                                        IT:[ "il Prescelto", "il Prescelto riceve" ],
                                                        EN:[ "the One", "the One receives" ],
                                                        PL:[ "Ten Jedyny", "Ten Jedyny otrzymuje" ]
                                                    },{
                                                        IT:[ "il Campione", "il Campione riceve" ],
                                                        EN:[ "the Champion", "the Champion receives" ],
                                                        PL:[ "Czempion", "Czempion otrzymuje" ]
                                                    }
                                                ],
                                                badGuy:[
                                                    {
                                                        IT:[ "il Guardiano del Male", "il Guardiano", "viene ucciso" ],
                                                        EN:[ "the Evil Warden", "the Warden", "is killed" ],
                                                        PL:[ "Zły Strażnik", "Strażnik", "zostaje zabity" ]
                                                    },{
                                                        IT:[ "la Buia Vedetta", "la Vedetta", "viene uccisa" ],
                                                        EN:[ "the Dark Lookout", "the Lookout", "is killed" ],
                                                        PL:[ "Mroczny Zwiadowca", "Zwiadowca", "zostaje zabity" ]
                                                    },{
                                                        IT:[ "il Custode Ombroso", "il Custode", "viene ucciso" ],
                                                        EN:[ "the Shadow Warden", "the Shadow Warden", "is killed" ],
                                                        PL:[ "Cienisty Strażnik", "Cienisty Strażnik", "zostaje zabity" ]
                                                    }
                                                ],
                                                place:[
                                                    {
                                                        IT:[ "dal santuario", "l'ingresso del santuario" ],
                                                        EN:[ "from the inner sanctum", "the sanctum entrance" ],
                                                        PL:[ "ze świętego sanktuarium", "wejście do sanktuarium" ]
                                                    },{
                                                        IT:[ "dalla tomba", "l'ingresso della tomba" ],
                                                        EN:[ "from the tomb", "the tomb entrance" ],
                                                        PL:[ "z grobowca", "wejście do grobowca" ]
                                                    },{
                                                        IT:[ "dalla cappella", "l'ingresso della cappella" ],
                                                        EN:[ "from the chapel", "the chapel entrance" ],
                                                        PL:[ "z kaplicy", "wejście do kaplicy" ]
                                                    }
                                                ],
                                                equipment:[
                                                    {
                                                        IT:[ "il leggendario equipaggiamento del Flagello delle Ombre", "l'equipaggiamento", "del set del Flagello delle Ombre", "dal set del Flagello delle Ombre", "il set del Flagello delle Ombre", "parte dell'equipaggiamento" ],
                                                        EN:[ "the legendary Shadowbane equipment", "the equipment", "of the Shadowbane Set", "from the Shadowbane Set", "the Shadowbane Set", "piece of equipment" ],
                                                        PL:[ "legendarny ekwipunek Pogromcy Cieni", "ekwipunek", "z Zestawu Pogromcy Cieni", "z Zestawu Pogromcy Cieni", "Zestaw Pogromcy Cieni", "część ekwipunku" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.legend:capital@1}"
                                        },{
                                            EN:"{label.chosenOne:capital@0}"
                                        },{
                                            EN:"{label.place:capital@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.lightBad@0} {label.veryBad@0} {label.lastHope@0} {label.legend@0}"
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
                                        { intensity:2, tag:"default" },
                                        { intensity:3, tag:"default" },
                                    ],
                                    rules:[
                                        [
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        EN:"{label.equipment:capital@4}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Recupera {label.equipment@1} {label.place@0}",
                                                        EN:"Recover {label.equipment@1} {label.place@0}",
                                                        PL:"Odzyskaj {label.equipment@1} {label.place@0}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Eliminare {label.badGuy@1}",
                                                        EN:"Eliminate {label.badGuy@1}",
                                                        PL:"Wyeliminuj {label.badGuy@1}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Uccidere {label.badGuy@0}",
                                                        EN:"Kill {label.badGuy@0}",
                                                        PL:"Zabij {label.badGuy@0}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Fuggire",
                                                        EN:"Escape",
                                                        PL:"Ucieczka"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Uscire dal dungeon",
                                                        EN:"Exit the dungeon",
                                                        PL:"Opuść podziemia"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Nemici Addestrati",
                                                        EN:"Trained Foes",
                                                        PL:"Wyszkoleni Wrogowie"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I Comandanti tirano anche un {symbol.blackDie} quando attaccano o difendono. I Mostri Erranti guadagnano +1 {symbol.blackDie} in attacco o in difesa ogni 2 giocatori. (1-2 giocatori: +1 {symbol.blackDie} , 3-4 giocatori: +2 {symbol.blackDie} , 5-6 giocatori: +3 {symbol.blackDie})",
                                                        EN:"Leaders also roll a {symbol.blackDie} when attacking or defending. Roaming Monsters gain +1 {symbol.blackDie} on attacking or defending for every 2 players. (1-2 Players: +1 {symbol.blackDie} , 3-4 players: +2 {symbol.blackDie} , 5-6 players: +3 {symbol.blackDie})",
                                                        PL:"Dowódcy rzucają również {symbol.blackDie} podczas ataku lub obrony. Grasujące Potwory zyskują +1 {symbol.blackDie} w ataku lub obronie za każdych 2 graczy. (1-2 graczy: +1 {symbol.blackDie} , 3-4 graczy: +2 {symbol.blackDie} , 5-6 graczy: +3 {symbol.blackDie})"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.chosenOne:capital@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Seleziona uno degli Eroi che sia {label.chosenOne@0}. Se {label.chosenOne@0} finisce KO, la Missione termina immediatamente con una sconfitta.<p>Cerca nei mazzi Tesori Rari e Tesori Epici ogni {label.equipment@5} {label.equipment@2}, rimuovile e tienile da parte.</p>",
                                                        EN:"Select one of the Heroes to be {label.chosenOne@0}. If {label.chosenOne@0} is KOed, the Mission immediately ends in defeat.<p>Search the Rare and Epic Treasure decks and remove every {label.equipment@5} {label.equipment@2} from the decks and set them aside.</p>",
                                                        PL:"Wybierz jednego z Bohaterów, który będzie {label.chosenOne@0}. Jeśli {label.chosenOne@0} zostanie znokautowany, Misja natychmiast kończy się porażką.<p>Przeszukaj talie Rzadkich i Epickich Skarbów, usuń z nich każdą {label.equipment@5} {label.equipment@2} i odłóż na bok.</p>"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"La Chiave",
                                                        EN:"The Key",
                                                        PL:"Klucz"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"La porta contrassegnata da un contorno rosso rappresenta {label.place@1} e non pu&ograve; essere aperta a meno che gli Eroi non prendano la chiave, rappresentata dal segnalino Obiettivo con il lato colorato rivolto verso l'alto. Gli Eroi possono raccogliere la chiave utilizzando 1 PM. Tratta il segnalino Obiettivo con il lato colorato rivolto verso l'alto come una carta equipaggiamento negli scambi.",
                                                        EN:"The door marked with a red outline represents {label.place@1} and cannot be opened unless the Heroes grabs the key represented by the color-side-up Objective token. Heroes may collect the key using 1 MP. Treat the color-side-up Objective token as an equipment card for the purpose of trading.",
                                                        PL:"Drzwi oznaczone czerwonym obramowaniem reprezentują {label.place@1} i nie można ich otworzyć, dopóki Bohaterowie nie zdobędą klucza, reprezentowanego przez żeton Celu odsłonięty kolorową stroną. Bohaterowie mogą podnieść klucz, wydając 1 PR. Podczas wymiany traktuj żeton Celu odsłonięty kolorową stroną jak kartę ekwipunku."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"La Porta",
                                                        EN:"The Door",
                                                        PL:"Drzwi"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Un Eroe con la chiave pu&ograve; aprire la porta contrassegnata da un contorno rosso utilizzando 1 PM. Non pescare una carta Porta per quella Camera. Una volta aperta la porta, sostituisci il segnalino Corruzione {symbol.corruptionToken} con un Mostro Errante di livello 5 e gira il segnalino Obiettivo grigio sulla Tessera {tileLabel.fourth} sul suo lato colorato. Inoltre, tutti gli eroi ricevono immediatamente 2 {symbol.frostToken}.",
                                                        EN:"A Hero with the key may open the door marked with a red outline using 1 MP. Do not draw a door card for that Chamber. Once that door is opened, replace the Corruption token {symbol.corruptionToken} for a level 5 Roaming Monster and flip the grayed Objective token on the {tileLabel.fourth} Tile to the color side up. Also, all heroes immediately receive 2 {symbol.frostToken}.",
                                                        PL:"Bohater z kluczem może otworzyć drzwi oznaczone czerwonym obramowaniem, wydając 1 PR. Nie dobieraj karty Drzwi dla tej Komnaty. Po otwarciu tych drzwi zastąp żeton Spaczenia {symbol.corruptionToken} Grasującym Potworem poziomu 5 i odwróć szary żeton Celu na Kafelku {tileLabel.fourth} kolorową stroną do góry. Ponadto wszyscy Bohaterowie natychmiast otrzymują 2 {symbol.frostToken}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.equipment:capital@4}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Se un qualsiasi eroe si trova nella stessa zona del segnalino Obiettivo con il lato colorato rivolto verso l'alto della Tessera {tileLabel.fourth}, rimuovi quel segnalino dal gioco e {label.chosenOne@1} ogni {label.equipment@5} {label.equipment@3} e la rispettiva arma di classe. Lui o lei pu&ograve; organizzare l'inventario gratuitamente.",
                                                        EN:"If any hero is at the same zone as the color-side-up Objective token on the {tileLabel.fourth} Tile, remove that token from the game and {label.chosenOne@1} every {label.equipment@5} {label.equipment@3} and its respective class weapon. He or She may organize the inventory for free.",
                                                        PL:"Jeśli którykolwiek Bohater znajduje się w tej samej strefie co żeton Celu odsłonięty kolorową stroną na Kafelku {tileLabel.fourth}, usuń ten żeton z gry, a {label.chosenOne@1} każdą {label.equipment@5} {label.equipment@3} oraz odpowiadającą jej broń klasową. Może on lub ona zorganizować ekwipunek za darmo."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.badGuy:capital@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Dopo che {label.chosenOne@0} ha ricevuto {label.equipment@4}, gira il rimanente segnalino Obiettivo in grigio sulla Tessera {tileLabel.fifth} sul suo lato colorato e genera un Mostro Errante nella sua Zona: questo &egrave; {label.badGuy@0}.<p>{label.badGuy:capital@0} &egrave; un Mostro Errante di livello 5 con +15 Punti Vita. Ottiene anche +2 {symbol.sword} quando attacca e +3 {symbol.shield} quando difende. Inoltre, {label.badGuy@0} si attiva due volte nella Fase dei Nemici.</p>",
                                                        EN:"After {label.chosenOne@0} receives {label.equipment@4}, flip the remaining grayed Objective token on {tileLabel.fifth} Tile to the color side up and spawn a Roaming Monster in its Zone: this is {label.badGuy@0}.<p>{label.badGuy:capital@0} is a level 5 Roaming Monster with +15 Life Points. It also receives a +2 {symbol.sword} when Attacking and a +3 {symbol.shield} when defending. {label.badGuy:capital@0} also activates twice at the Enemy Phase.</p>",
                                                        PL:"Gdy {label.chosenOne@0} otrzyma {label.equipment@4}, odwróć pozostały szary żeton Celu na Kafelku {tileLabel.fifth} kolorową stroną do góry i umieść Grasującego Potwora w jego Strefie: to jest {label.badGuy@0}.<p>{label.badGuy:capital@0} to Grasujący Potwór poziomu 5 z +15 Punktami Życia. Otrzymuje również +2 {symbol.sword} podczas ataku i +3 {symbol.shield} podczas obrony. Ponadto {label.badGuy@0} aktywuje się dwukrotnie w Fazie Wrogów.</p>"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Fuga",
                                                        EN:"Escape",
                                                        PL:"Ucieczka"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Una volta che {label.badGuy@0} {label.badGuy@2} e ogni Eroe si trova nella zona del segnalino Obiettivo con il lato colorato rivolto verso l'alto della Tessera {tileLabel.fifth} senza che ci siano nemici in quella zona, {label.questVictory@0}.",
                                                        EN:"Once {label.badGuy@0} {label.badGuy@2} and every hero is at the color-side-up Objective token zone on the {tileLabel.fifth} Tile and with no enemies in that zone, {label.questVictory@0}.",
                                                        PL:"Gdy {label.badGuy@0} {label.badGuy@2}, a każdy Bohater znajduje się w strefie żetonu Celu odsłoniętego kolorową stroną na Kafelku {tileLabel.fifth} i nie ma w niej Wrogów, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "armorToBoss" ],
                                            gameMode: [ "armorToBoss" ],
                                            difficulty:[ "increasedLoot" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "none" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "armorToBoss" ],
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
                                                    IT:"Elimina {boss.bossBadName@0}, custode {label.equipment@2}",
                                                    EN:"Eliminate {boss.bossBadName@0}, keeper {label.equipment@2}",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, strażnika {label.equipment@2}"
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
                            forMaps:[2],
                            type:"mirrors",
                            objective:{
                                EN:"Align mirrors to remove a token type from the map. Remove all of them and beat a Roaming Monster to win.",
                                PL:"Ustaw lustra, aby usunąć jeden rodzaj żetonu z mapy. Usuń wszystkie i pokonaj Grasującego Potwora, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Spidey_NZ su BGG \"Riflessi Oscuri\"",
                                EN:"Inspired by Spidey_NZ quest on BGG \"Dark reflections\"",
                                PL:"Zainspirowane misją Spidey_NZ z BGG „Dark reflections”"
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                energy:[
                                                    {
                                                        IT:[ "l'Energia Sacra", "di Energia Sacra", "l'unica", "guidarla" ],
                                                        EN:[ "Sacred Energy", "a Sacred Energy", "the only one", "guide it" ],
                                                        PL:[ "Święta Energia", "Świętej Energii", "jedyną", "poprowadzić ją" ]
                                                    },{
                                                        IT:[ "la Luce Divina", "di Luce Divina", "l'unica", "guidarla" ],
                                                        EN:[ "Divine Light", "a Divine Light", "the only one", "guide it" ],
                                                        PL:[ "Boskie Światło", "Boskiego Światła", "jedyne", "poprowadzić je" ]
                                                    },{
                                                        IT:[ "il Potere Astrale", "di Potere Astrale", "l'unico", "guidarlo" ],
                                                        EN:[ "Astral Power", "an Astral Power", "the only one", "guide it" ],
                                                        PL:[ "Astralna Moc", "Astralnej Mocy", "jedyną", "poprowadzić ją" ]
                                                    }
                                                ],
                                                flow:[
                                                    {
                                                        IT:[ "il raggio", "un raggio", "dal raggio", "del raggio" ],
                                                        EN:[ "the ray", "ray", "by the ray", "ray" ],
                                                        PL:[ "promień", "promień", "przez promień", "promienia" ]
                                                    },{
                                                        IT:[ "il flusso", "un flusso", "dal flusso", "del flusso" ],
                                                        EN:[ "the flow", "flow", "by the flow", "flow" ],
                                                        PL:[ "strumień", "strumień", "przez strumień", "strumienia" ]
                                                    },{
                                                        IT:[ "il globo", "un globo", "dal globo", "del globo" ],
                                                        EN:[ "the globe", "globe", "by the globe", "globe" ],
                                                        PL:[ "kula", "kula", "przez kulę", "kuli" ]
                                                    }
                                                ],
                                                mirror:[
                                                    {
                                                        IT:[ "gli Specchi", "uno Specchio", "raccoglierlo" ],
                                                        EN:[ "the Mirrors", "a Mirror", "to pick it up" ],
                                                        PL:[ "Lustra", "Lustro", "podnieść je" ]
                                                    },{
                                                        IT:[ "i Fari", "un Faro", "raccoglierlo" ],
                                                        EN:[ "the Lighthouses", "a Lighthouse", "to pick it up" ],
                                                        PL:[ "Latarnie", "Latarnię", "podnieść ją" ]
                                                    },{
                                                        IT:[ "i Cristalli", "un Cristallo", "raccoglierlo" ],
                                                        EN:[ "the Crystals", "a Crystal", "to pick it up" ],
                                                        PL:[ "Kryształy", "Kryształ", "podnieść go" ]
                                                    }
                                                ],
                                                mud:[
                                                    {
                                                        IT:[ "la Melma", "{label.poison@0}", "", "della Melma" ],
                                                        EN:[ "the Slime", "{label.poison@0}", "has", "the Slime" ],
                                                        PL:[ "Maź", "{label.poison@0}", "", "Mazi" ]
                                                    },{
                                                        IT:[ "le Spore", "{label.poison@1}", "", "delle Spore" ],
                                                        EN:[ "the Spores", "{label.poison@1}", "have", "the Spores" ],
                                                        PL:[ "Zarodniki", "{label.poison@1}", "", "Zarodników" ]
                                                    },{
                                                        IT:[ "l'Oscurit&agrave;", "{label.poison@0}", "", "dell'Oscurit&agrave;" ],
                                                        EN:[ "the Darkness", "{label.poison@0}", "have", "the Darkness" ],
                                                        PL:[ "Mrok", "{label.poison@0}", "", "Mroku" ]
                                                    }
                                                ],
                                                poison:[
                                                    {
                                                        IT:[ "avvelena", "avvelenano" ],
                                                        EN:[ "that {label.mud@2} been poisoning", "that {label.mud@2} been poisoning" ],
                                                        PL:[ "która zatruwa", "które zatruwają" ]
                                                    },{
                                                        IT:[ "corrompe", "corrompono" ],
                                                        EN:[ "that {label.mud@2} been corrupting", "that {label.mud@2} been corrupting" ],
                                                        PL:[ "która kazi", "które każą" ]
                                                    },{
                                                        IT:[ "infetta", "infettano" ],
                                                        EN:[ "that {label.mud@2} been infecting", "that {label.mud@2} been infecting" ],
                                                        PL:[ "która zaraża", "które zarażają" ]
                                                    }
                                                ],
                                                enemy:[
                                                    {
                                                        IT:[ "il Distruttore" ],
                                                        EN:[ "the Destroyer" ],
                                                        PL:[ "Niszczyciel" ]
                                                    },{
                                                        IT:[ "il Guardiano" ],
                                                        EN:[ "the Guardian" ],
                                                        PL:[ "Strażnik" ]
                                                    },{
                                                        IT:[ "l'Assassino" ],
                                                        EN:[ "the Assassin" ],
                                                        PL:[ "Zabójca" ]
                                                    }
                                                ],
                                                remove:[
                                                    {
                                                        IT:[ "in grado di sciogliere" ],
                                                        EN:[ "that can dissolve" ],
                                                        PL:[ "która potrafi rozpuścić" ]
                                                    },{
                                                        IT:[ "che pu&ograve; eliminare" ],
                                                        EN:[ "that can eliminate" ],
                                                        PL:[ "która potrafi wyeliminować" ]
                                                    }
                                                ],
                                                time:[
                                                    {
                                                        IT:[ "che da molto tempo" ],
                                                        EN:[ "for a long time" ],
                                                        PL:[ "od dawna" ]
                                                    },{
                                                        IT:[ "che da mesi" ],
                                                        EN:[ "for months" ],
                                                        PL:[ "od miesięcy" ]
                                                    },{
                                                        IT:[ "che da giorni" ],
                                                        EN:[ "for days" ],
                                                        PL:[ "od dni" ]
                                                    }
                                                ],
                                                infecting:[
                                                    {
                                                        IT:[ "i corsi d'acqua" ],
                                                        EN:[ "the waterways" ],
                                                        PL:[ "cieki wodne" ]
                                                    },{
                                                        IT:[ "l'aria" ],
                                                        EN:[ "the air" ],
                                                        PL:[ "powietrze" ]
                                                    },{
                                                        IT:[ "il cibo" ],
                                                        EN:[ "the food" ],
                                                        PL:[ "żywność" ]
                                                    }
                                                ],
                                                solve:[
                                                    {
                                                        IT:[ "e eliminare il problema" ],
                                                        EN:[ "and eliminate the problem" ],
                                                        PL:[ "i wyeliminować problem" ]
                                                    },{
                                                        IT:[ "e risolvere la questione" ],
                                                        EN:[ "and resolve the issue" ],
                                                        PL:[ "i rozwiązać sprawę" ]
                                                    },{
                                                        IT:[ "e porre fine questa piaga" ],
                                                        EN:[ "and put an end to this plague" ],
                                                        PL:[ "i położyć kres tej pladze" ]
                                                    }
                                                ],
                                                forever:[
                                                    {
                                                        IT:[ "per sempre" ],
                                                        EN:[ "forever" ],
                                                        PL:[ "na zawsze" ]
                                                    },{
                                                        IT:[ "una volta per tutte" ],
                                                        EN:[ "once and for all" ],
                                                        PL:[ "raz na zawsze" ]
                                                    },{
                                                        IT:[ "alla radice" ],
                                                        EN:[ "at the root" ],
                                                        PL:[ "u źródła" ]
                                                    }
                                                ],
                                                guardian:[
                                                    {
                                                        IT:[ "un silenzioso guardiano" ],
                                                        EN:[ "a silent guardian" ],
                                                        PL:[ "cichy strażnik" ]
                                                    },{
                                                        IT:[ "un assassino spietato" ],
                                                        EN:[ "a ruthless assassin" ],
                                                        PL:[ "bezwzględny zabójca" ]
                                                    },{
                                                        IT:[ "una creatura immonda" ],
                                                        EN:[ "a bloody creature" ],
                                                        PL:[ "plugawa istota" ]
                                                    }
                                                ],
                                                watch:[
                                                    {
                                                        IT:[ "li osserva da lontano..." ],
                                                        EN:[ "is watching them from afar..." ],
                                                        PL:[ "obserwuje ich z oddali..." ]
                                                    },{
                                                        IT:[ "li tiene sott'occhio..." ],
                                                        EN:[ "is keeping an eye on them..." ],
                                                        PL:[ "ma ich na oku..." ]
                                                    },{
                                                        IT:[ "li attende da tempo..." ],
                                                        EN:[ "is waiting for them for a long time..." ],
                                                        PL:[ "od dawna na nich czeka..." ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                teamwork:[
                                                    {
                                                        IT:[ "dividersi il lavoro", "assicurandosi che ogni Eroe abbia posseduto {label.mirror@1} almeno una volta" ],
                                                        EN:[ "divide the work", "ensuring that each Hero has owned {label.mirror@1} at least once" ],
                                                        PL:[ "podzielić się pracą", "upewniając się, że każdy Bohater posiadał {label.mirror@1} przynajmniej raz" ]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.mirror:capital@0}"
                                        },{
                                            EN:"{label.mud:capital@0}"
                                        },{
                                            EN:"{label.guardian:capital@0}"
                                        }
                                    ],
                                    story:[
                                        {
                                            IT:"{label.energy:capital@0} &egrave; {label.energy@2} {label.remove@0} {label.mud@0} {label.time@0} {label.mud@1} {label.infecting@0}. Con un po' d'ingegno e lavoro di squadra, gli Eroi possono {label.energy@3} {label.solve@0} {label.forever@0}. Ma {label.guardian@0} {label.watch@0}",
                                            EN:"{label.energy:capital@0} is {label.energy@2} {label.remove@0} {label.mud@0} {label.mud@1} {label.infecting@0} {label.time@0}. With ingenuity and teamwork, the Heroes can {label.energy@3} {label.solve@0} {label.forever@0}. But {label.guardian@0} {label.watch@0}",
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
                                                        IT:"Eliminare {label.mud@0}",
                                                        EN:"Eliminate {label.mud@0}",
                                                        PL:"Wyeliminuj {label.mud@0}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Usare {label.energy@0} e {label.mirror@0} per eliminare {label.mud@0}",
                                                        EN:"Use {label.energy@0} and {label.mirror@0} to eliminate {label.mud@0}",
                                                        PL:"Użyj {label.energy@0} i {label.mirror@0}, aby wyeliminować {label.mud@0}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Eliminare {label.enemy@0}",
                                                        EN:"Eliminate {label.enemy@0}",
                                                        PL:"Wyeliminuj {label.enemy@0}",
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Uccidere {label.enemy@0}",
                                                        EN:"Kill {label.enemy@0}",
                                                        PL:"Zabij {label.enemy@0}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.mirror:capital@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo con il lato colorato a faccia in su rappresentano {label.mirror@0}. Qualsiasi Eroe pu&ograve; che si trova nella Zona di {label.mirror@1} pu&ograve; spendere 1 PM per {label.mirror@2}. Un Eroe in possesso di {label.mirror@1} pu&ograve; spendere 1 PM per lasciarlo nella sua Zona. Inoltre, {label.mirror@0} possono essere scambiati come fossero oggetti.",
                                                        EN:"Objective tokens with the colored side up represent {label.mirror@0}. Any Hero who is in the Zone of {label.mirror@1} can spend 1 MP {label.mirror@2}. A Hero who owns {label.mirror@1} can spend 1 MP to drop it in his Zone. Additionally, {label.mirror@0} can be exchanged as if they were items.",
                                                        PL:"Żetony Celu odsłonięte kolorową stroną reprezentują {label.mirror@0}. Każdy Bohater znajdujący się w Strefie z {label.mirror@1} może wydać 1 PR, aby {label.mirror@2}. Bohater posiadający {label.mirror@1} może wydać 1 PR, aby upuścić je w swojej Strefie. Ponadto {label.mirror@0} można wymieniać jak przedmioty."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Eliminare {label.mud@0}",
                                                        EN:"Eliminate {label.mud@0}",
                                                        PL:"Wyeliminuj {label.mud@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I segnalini Tempo {symbol.timeToken} rappresentano {label.mud@0}. All'inizio di ogni Fase dell'Oscurit&agrave;, {label.flow@1} {label.energy@1} parte dal segnalino Obiettivo grigio e si muove in linea retta rispettando la Linea di Vista. I giocatori possono interrompere il movimento {label.flow@3} in qualsiasi momento."+
                                                        "<p>Se {label.flow@0} raggiunge un segnalino Obiettivo con il lato colorato a faccia in su, {label.flow@0} pu&ograve; cambiare direzione."+
                                                        "<p>Se {label.flow@0} raggiunge un segnalino Tempo {symbol.timeToken}, il segnalino viene rimosso ed il percorso del raggio si interrompe.</p>"+
                                                        "<p>Se {label.flow@0} raggiunge un Nemico, il Nemico subisce 1 Ferita ed il percorso {label.flow@3} prosegue normalmente. Un nemico pu&ograve; essere colpito {label.flow@2} una sola volta per round.</p>",
                                                        EN:"The Time tokens {symbol.timeToken} represent {label.mud@0}. At the start of each Darkness Phase, {label.energy@1} {label.flow@1} starts from the gray Objective token and moves in a straight line respecting the Line of Sight. Players can interrupt the {label.flow@3} movement at any time."+
                                                        "<p>If {label.flow@0} reaches an Objective token with the colored side up, {label.flow@0} can change direction."+
                                                        "<p>If {label.flow@0} reaches a Time token {symbol.timeToken}, the token is removed and the ray movement is interrupted.</p>"+
                                                        "<p>If {label.flow@0} reaches an Enemy, the Enemy suffers 1 Wound and the {label.flow@3} movement continues normally. An enemy can only be hit {label.flow@2} once per round.</p>",
                                                        PL:"Żetony Czasu {symbol.timeToken} reprezentują {label.mud@0}. Na początku każdej Fazy Mroku {label.flow@1} {label.energy@1} wychodzi z szarego żetonu Celu i porusza się w linii prostej, przestrzegając Linii Wzroku. Gracze mogą przerwać ruch {label.flow@3} w dowolnym momencie."+
                                                        "<p>Jeśli {label.flow@0} dotrze do żetonu Celu odsłoniętego kolorową stroną, {label.flow@0} może zmienić kierunek."+
                                                        "<p>Jeśli {label.flow@0} dotrze do żetonu Czasu {symbol.timeToken}, żeton zostaje usunięty, a ruch promienia zostaje przerwany.</p>"+
                                                        "<p>Jeśli {label.flow@0} dotrze do Wroga, Wróg otrzymuje 1 Ranę, a ruch {label.flow@3} przebiega normalnie. Wróg może zostać trafiony {label.flow@2} tylko raz na rundę.</p>"
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"I segnalini Tempo {symbol.timeToken} rappresentano {label.mud@0}. All'inizio di ogni Fase dell'Oscurit&agrave;, {label.flow@1} {label.energy@1} parte dal segnalino Obiettivo grigio e si muove in linea retta rispettando la Linea di Vista. I giocatori possono interrompere il movimento {label.flow@3} in qualsiasi momento."+
                                                        "<p>Se {label.flow@0} raggiunge un segnalino Obiettivo con il lato colorato a faccia in su, {label.flow@0} pu&ograve; cambiare direzione."+
                                                        "<p>Se {label.flow@0} raggiunge un segnalino Tempo {symbol.timeToken}, il segnalino viene rimosso, tutti gli Eroi guadagnano {label.miniCampaignObjectivesXp:split:tokensCount.time} PE ed il percorso del raggio si interrompe.</p>"+
                                                        "<p>Se {label.flow@0} raggiunge un Nemico, il Nemico subisce 1 Ferita ed il percorso {label.flow@3} prosegue normalmente. Un nemico pu&ograve; essere colpito {label.flow@2} una sola volta per round.</p>",
                                                        EN:"The Time tokens {symbol.timeToken} represent {label.mud@0}. At the start of each Darkness Phase, {label.energy@1} {label.flow@1} starts from the gray Objective token and moves in a straight line respecting the Line of Sight. Players can interrupt the {label.flow@3} movement at any time."+
                                                        "<p>If {label.flow@0} reaches an Objective token with the colored side up, {label.flow@0} can change direction."+
                                                        "<p>If {label.flow@0} reaches a Time token {symbol.timeToken}, the token is removed, all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.time} XP, and the ray movement is interrupted.</p>"+
                                                        "<p>If {label.flow@0} reaches an Enemy, the Enemy suffers 1 Wound and the {label.flow@3} movement continues normally. An enemy can only be hit {label.flow@2} once per round.</p>",
                                                        PL:"Żetony Czasu {symbol.timeToken} reprezentują {label.mud@0}. Na początku każdej Fazy Mroku {label.flow@1} {label.energy@1} wychodzi z szarego żetonu Celu i porusza się w linii prostej, przestrzegając Linii Wzroku. Gracze mogą przerwać ruch {label.flow@3} w dowolnym momencie."+
                                                        "<p>Jeśli {label.flow@0} dotrze do żetonu Celu odsłoniętego kolorową stroną, {label.flow@0} może zmienić kierunek."+
                                                        "<p>Jeśli {label.flow@0} dotrze do żetonu Czasu {symbol.timeToken}, żeton zostaje usunięty, wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.time} PD, a ruch promienia zostaje przerwany.</p>"+
                                                        "<p>Jeśli {label.flow@0} dotrze do Wroga, Wróg otrzymuje 1 Ranę, a ruch {label.flow@3} przebiega normalnie. Wróg może zostać trafiony {label.flow@2} tylko raz na rundę.</p>"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.enemy:capital@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"La porta con il bordo rosso pu&ograve; essere aperta solo se tutti i segnalini Tempo {symbol.timeToken} sono stati rimossi. Quando aprite la porte con il bordo rosso, rimuovete il segnalino Corruzione {symbol.corruptionToken} e generate un Mostro Errante di Livello 5 nella sua zona: &egrave; {label.enemy@0}. Non appena {label.enemy@0} viene eliminato, {label.questVictory@0}.",
                                                        EN:"The door with the red border can only be opened if all Time tokens {symbol.timeToken} have been removed. When you open the door with the red border, remove the Corruption token {symbol.corruptionToken} and spawn a Level 5 Roaming Monster in its zone: it is {label.enemy@0}. As soon as {label.enemy@0} is eliminated, {label.questVictory@0}.",
                                                        PL:"Drzwi z czerwonym obramowaniem można otworzyć tylko wtedy, gdy usunięto wszystkie żetony Czasu {symbol.timeToken}. Gdy otworzysz drzwi z czerwonym obramowaniem, usuń żeton Spaczenia {symbol.corruptionToken} i umieść Grasującego Potwora poziomu 5 w jego strefie: to jest {label.enemy@0}. Gdy tylko {label.enemy@0} zostanie wyeliminowany, {label.questVictory@0}."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"La porta con il bordo rosso pu&ograve; essere aperta solo se tutti i segnalini Tempo {symbol.timeToken} sono stati rimossi. Quando aprite la porte con il bordo rosso, rimuovete il segnalino Corruzione {symbol.corruptionToken} e generate {label.campaignBoss@0} nella sua zona: &egrave; {label.enemy@0}. Non appena {label.enemy@0} viene eliminato, {label.questVictory@0}.",
                                                        EN:"The door with the red border can only be opened if all Time tokens {symbol.timeToken} have been removed. When you open the door with the red border, remove the Corruption token {symbol.corruptionToken} and spawn {label.campaignBoss@0} in its zone: it is {label.enemy@0}. As soon as {label.enemy@0} is eliminated, {label.questVictory@0}.",
                                                        PL:"Drzwi z czerwonym obramowaniem można otworzyć tylko wtedy, gdy usunięto wszystkie żetony Czasu {symbol.timeToken}. Gdy otworzysz drzwi z czerwonym obramowaniem, usuń żeton Spaczenia {symbol.corruptionToken} i umieść {label.campaignBoss@0} w jego strefie: to jest {label.enemy@0}. Gdy tylko {label.enemy@0} zostanie wyeliminowany, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "pathToRoom-large" ],
                                            gameMode: [ "mirrorToBoss" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "mirrorToBoss" ]
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full", "mini" ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms", "teamwork" ]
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
                                                    IT:"Elimina {boss.bossBadName@0}, la fonte {label.mud@3}",
                                                    EN:"Eliminate {boss.bossBadName@0}, the source of {label.mud@3}",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, źródło {label.mud@3}"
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
                        }
                    ]
                }
            ]
        }
    ]

});