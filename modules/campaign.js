ModManager.modules.push(function(){

    return [
        {
            id:"campaign-default",
            needs:[ ],
            provides:[ "campaign-hidespoilers" ],
            label:{
                EN:"Hide spoilers on campaigns",
                PL:"Ukryj spoilery w kampaniach"
            },
            content:[
                {
                    type:"campaignGeneratorFlags",
                    data:{
                        hideSpoilers:true
                    }
                }
            ]
        },
        {
                id:"campaign-default",
                needs:[ ],
                provides:[ "campaign-default", "generator-campaign" ],
                label:{
                    EN:"Default data for campaigns",
                    PL:"Domyślne dane dla kampanii"
                },
                content:[
                    {
                        type:"globalLabels",
                        data:{
                            campaignFooter:{
                                IT:"{campaign.name} &dash; Missioni",
                                EN:"{campaign.name} &dash; Missions",
                                PL:"{campaign.name} &dash; Misje",
                            },
                            campaignIndex:{
                                IT:"Indice",
                                EN:"Index",
                                PL:"Indeks"
                            },
                            campaignPage:{
                                IT:"Parte {campaign.page}/{campaign.pages}",
                                EN:"Part {campaign.page}/{campaign.pages}",
                                PL:"Część {campaign.page}/{campaign.pages}"
                            },
                            campaignPreparationTitle:{
                                EN:"Setup",
                                IT:"Preparazione",
                                PL:"Przygotowanie"
                            },
                            campaignTreasureBag:{
                                EN:"Treasure Bag",
                                IT:"Borsa del Tesoro",
                                PL:"Woreczek Skarbów"
                            },
                            campaignIndexTitle:{
                                EN:"Index",
                                IT:"Indice",
                                PL:"Indeks"
                            },
                            campaignIntroductionTitle:{
                                EN:"Introduction",
                                IT:"Introduzione",
                                PL:"Wprowadzenie"
                            },
                            campaignIndexFooter:{
                                EN:"{campaign.name} &dash; Rules",
                                IT:"{campaign.name} &dash; Regole",
                                PL:"{campaign.name} &dash; Zasady"
                            },
                            campaignProgress:{
                                IT:"Progressione della Campagna",
                                EN:"Campaign Progress",
                                PL:"Postęp Kampanii"
                            },
                            campaignNextMission:{
                                IT:"Prossima Missione:",
                                EN:"Next Mission:",
                                PL:"Następna Misja:"
                            },
                            campaignVictoryCase:{
                                IT:"In caso di vittoria:",
                                EN:"In case of victory:",
                                PL:"W przypadku zwycięstwa:"
                            },
                            campaignCongratulations:{
                                IT:"Congratulazioni!",
                                EN:"Congratulations!",
                                PL:"Gratulacje!"
                            },
                            campaignAchievements:{
                                IT:"Traguardi",
                                EN:"Achievements",
                                PL:"Osiągnięcia"
                            },
                            campaignChallenge:{
                                IT:"Sfida del Vecchio Rosso",
                                EN:"The Red Old One Challenge",
                                PL:"Wyzwanie Starego Czerwonego"
                            },
                            campaignChallengeExplanation:{
                                IT:"Eroi, siete disposti a dimostrare il vostro valore ed accettare la mia sfida?",
                                EN:"Heroes, are you willing to prove your worth and accept my challenge?",
                                PL:"Bohaterowie, czy jesteście gotowi udowodnić swą wartość i przyjąć moje wyzwanie?"
                            },
                            campaignChallengeReward:{
                                IT:"<b>Ricompensa (solo in caso di vittoria):</b>",
                                EN:"<b>Reward (only in case of victory):</b>",
                                PL:"<b>Nagroda (tylko w przypadku zwycięstwa):</b>"
                            },
                            campaignQuestPhase:{
                                IT:"Fase della Missione",
                                EN:"Quest phase",
                                PL:"Faza Misji"
                            },
                            sideQuest:{
                                IT:"Missione Secondaria",
                                EN:"Side Quest",
                                PL:"Misja Poboczna"
                            },
                            sideQuestCondition:{
                                IT:"<b>Condizione:</b>",
                                EN:"<b>Condition:</b>",
                                PL:"<b>Warunek:</b>"
                            },
                            sideQuestReward:{
                                IT:"<b>Ricompensa (solo in caso di vittoria):</b>",
                                EN:"<b>Reward (only in case of victory):</b>",
                                PL:"<b>Nagroda (tylko w przypadku zwycięstwa):</b>"
                            }
                        }
                    },{
                        type:"campaignLabels",
                        data:{
                            campaignBoss:{
                                IT:[
                                    "un Mostro Errante casuale di 2 ranghi al di sopra del rango di Mostro Errante attuale o un Mostro Errante di Livello 10 se non disponibile (esempio: se doveste pescare un Livello 3-4, pesca un Livello 6-7)",
                                    "Mostri Erranti casuali di 2 ranghi al di sopra del rango di Mostro Errante attuale o",
                                    "Mostri Erranti di Livello 10 se non disponibile (esempio: se doveste pescare un Livello 3-4, pesca un Livello 6-7)"
                                ],
                                EN:[
                                    "a Roaming Monster 2 ranks above the current Roaming Monster rank or a Level 10 Roaming Monster if not available (example: if you were to draw a Level 3-4, draw a Level 6-7)",
                                    "random Roaming Monsters 2 ranks above the current Roaming Monster rank or",
                                    "Level 10 Roaming Monsters if not available (example: if you were to draw a Level 3-4, draw a Level 6-7)"
                                ],
                                PL:[
                                    "Grasującego Potwora 2 rangi powyżej aktualnej rangi Grasującego Potwora lub Grasującego Potwora Poziomu 10, jeśli jest niedostępny (przykład: jeśli miałbyś dobrać Poziom 3-4, dobierz Poziom 6-7)",
                                    "losowe Grasujące Potwory 2 rangi powyżej aktualnej rangi Grasującego Potwora lub",
                                    "Grasujące Potwory Poziomu 10, jeśli są niedostępne (przykład: jeśli miałbyś dobrać Poziom 3-4, dobierz Poziom 6-7)"
                                ]
                            },
                            campaignEasyBoss:{
                                IT:[
                                    "un Mostro Errante casuale di 1 rango al di sopra del Livello del Dungeon <b>di partenza</b> o un Mostro Errante di Livello 10 se non disponibile (esempio: se il Livello del Dungeon di partenza era 3-4, generate un Mostro Errante di Livello 5)"
                                ],
                                EN:[
                                    "a Roaming Monster 1 rank above the Dungeon <b>starting</b> Level or a Level 10 Roaming Monster if not available (example: if the Dungeon stating Level was 3-4, generate a Level 5 Roaming Monster)"
                                ],
                                PL:[
                                    "Grasującego Potwora 1 rangę powyżej <b>początkowego</b> Poziomu Podziemi lub Grasującego Potwora Poziomu 10, jeśli jest niedostępny (przykład: jeśli początkowy Poziom Podziemi wynosił 3-4, przyzwij Grasującego Potwora Poziomu 5)"
                                ]
                            },
                            campaign2shotsQuestPhaseDescription:{
                                IT:"<ul>"+
                                    "<li>La Missione A si svolger&agrave; come una normale Avventura one-shot. Al termine della Missione A verr&agrave; spiegato come far progredire i personaggi prima di proseguire con la Missione B.</li>"+
                                    "<li><b>Le sfide del Vecchio Rosso</b>: La Missione A include una sfida del Vecchio Rosso. Gli eroi ottengono la ricompensa della sfida giocando la Missione corrente seguendo le regole della sfida e vincendo. Non ottengono le ricompense se la Missione termina con una sconfitta.</li>"+
                                "</ul>",
                                EN:"<ul>"+
                                    "<li>Mission A will play out like a normal One-shot quest. After completing Mission A, you will be given instructions on how to advance your characters before moving on to Mission B.</li>"+
                                    "<li><b>The Red Old One Challenges</b>: Mission A includes a Red Old One Challenge. Heroes claim the challenge reward when they play the current Quest following the challenge rules and win. They do not claim the rewards if the Quest ends in defeat.</li>"+
                                "</ul>",
                                PL:"<ul>"+
                                    "<li>Misja A przebiega jak zwykła Gra Jednorazowa. Po ukończeniu Misji A otrzymasz instrukcje, jak rozwinąć postacie, zanim przejdziesz do Misji B.</li>"+
                                    "<li><b>Wyzwania Starego Czerwonego</b>: Misja A zawiera Wyzwanie Starego Czerwonego. Bohaterowie zdobywają nagrodę za wyzwanie, gdy rozgrywają bieżącą Misję zgodnie z zasadami wyzwania i wygrywają. Nie zdobywają nagród, jeśli Misja kończy się porażką.</li>"+
                                "</ul>"
                            },
                            miniCampaignTreasureBagDescription:{
                                IT:"<p>Invece del normale numero di segnalini Tesoro descritto nella Configurazione della Modalità Campagna, all'inizio di questa Campagna i giocatori mettono 10 segnalini Tesoro Comune e 3 segnalini Tesoro Raro nella Borsa del Tesoro.</p>",
                                EN:"<p>Instead of the regular number of Treasure tokens described in Campaign Mode Setup, at the start of this Campaign players place 10 Common Treasure tokens and 3 Rare Treasure tokens in the Treasure bag.</p>",
                                PL:"<p>Zamiast zwykłej liczby żetonów Skarbu opisanej w Przygotowaniu Trybu Kampanii, na początku tej Kampanii gracze umieszczają w Woreczku Skarbów 10 żetonów Zwykłego Skarbu i 3 żetony Rzadkiego Skarbu.</p>"
                            },
                            shot2TreasureBagDescription:{
                                IT:"<p>Prepara la Borsa del Tesoro come per una normale Avventura one-shot: aggiungi tutti i segnalini Tesoro Comune and 5 segnalini Tesoro Raro.</p>",
                                EN:"<p>Prepare the Treasure Bag as for a normal One-shot quest: add all Common Trasure tokens and 5 Rare Treasure tokens.</p>",
                                PL:"<p>Przygotuj Woreczek Skarbów jak do zwykłej Gry Jednorazowej: dodaj wszystkie żetony Zwykłego Skarbu i 5 żetonów Rzadkiego Skarbu.</p>"
                            },
                            campaignMode:{
                                IT:"Modalit&agrave; Campagna",
                                EN:"Campaign Mode",
                                PL:"Tryb Kampanii"
                            },
                            miniCampaignMode:{
                                IT:"Modalit&agrave; Mini-campagna",
                                EN:"Mini-campaign Mode",
                                PL:"Tryb Mini-kampanii"
                            },
                            shots2CampaignMode:{
                                IT:"Modalit&agrave; Campagna 2-shot",
                                EN:"2-shot Campaign Mode",
                                PL:"Tryb Kampanii 2-shot"
                            },
                            miniCampaignObjectivesXp:{
                                EN:36
                            }
                        }
                    },{
                        type:"campaignCode",
                        data:[
                            {
                                code:{
                                    actionSameTime:(result)=>{
                                        return result.map && result.map.usedTokens.objective && (result.map.usedTokens.objective>1);
                                    },
                                    collectOptionalItems:(result)=>{
                                        if (result.map && result.map.usedTokens.objective && (result.map.usedTokens.objective>2)) {
                                            let
                                                allCollect = result.map.usedTokens.objective,
                                                leastCollect = Math.floor(allCollect*0.75),
                                                labels = result.labels["label.collectOptionalItems"];
                                            for (let k in labels) {
                                                labels[k][2] = leastCollect;
                                                labels[k][3] = allCollect;
                                            }
                                            return true;
                                        } else return false;
                                    },
                                    collectOptionalItemsCorruption:(result)=>{
                                        if (result.map && result.map.usedTokens.corruption && (result.map.usedTokens.corruption>2)) {
                                            let
                                                allCollect = result.map.usedTokens.corruption,
                                                leastCollect = Math.floor(allCollect*0.75),
                                                labels = result.labels["label.collectOptionalItems"];
                                            for (let k in labels) {
                                                labels[k][2] = leastCollect;
                                                labels[k][3] = allCollect;
                                            }
                                            return true;
                                        } else return false;
                                    },
                                    collectLessItems:(result)=>{
                                        if (result.map && result.map.usedTokens.objective && (result.map.usedTokens.objective>2)) {
                                            let
                                                allCollect = result.map.usedTokens.objective,
                                                leastCollect = Math.floor(allCollect*0.5),
                                                labels = result.labels["label.collectLessItems"];
                                            for (let k in labels)
                                                labels[k][2] = leastCollect;
                                            return true;
                                        } else return false;
                                    }
                                }
                            }
                        ]
                    },{
                        type:"campaignSideQuests",
                        data:[
                            {
                                tags:[ "visitAllRooms" ],
                                name:[
                                    {
                                        IT:"Guarda ovunque!",
                                        EN:"Look everywhere!",
                                        PL:"Rozejrzyj się wszędzie!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Forse, esplorando tutto il dungeon, troveremo qualcosa di utile!",
                                        EN:"Maybe, by exploring the entire dungeon, we will find something useful!",
                                        PL:"Może, badając całe podziemia, znajdziemy coś przydatnego!"
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Rivelare <b>tutte</b> le Camere.",
                                        EN:"Reveal <b>all</b> the Rooms.",
                                        PL:"Odsłoń <b>wszystkie</b> Komnaty.",
                                    }
                                ]
                            },{
                                tags:[ "collectMoreItems" ],
                                name:[
                                    {
                                        IT:"Fare scorta!",
                                        EN:"Stock up!",
                                        PL:"Zrób zapasy!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se gli Eroi riescono a raccogliere pi&ugrave; {label.collectMoreItems@1} possono farne qualcosa di utile.",
                                        EN:"If the Heroes manage to collect more {label.collectMoreItems@1} they can do something useful with them.",
                                        PL:"Jeśli Bohaterom uda się zebrać więcej {label.collectMoreItems@1}, mogą zrobić z nich coś przydatnego."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Completare la Missione raccogliendo almeno {label.collectMoreItems@0} {label.collectMoreItems@2}.",
                                        EN:"Complete the Mission by collecting at least {label.collectMoreItems@0} {label.collectMoreItems@2}.",
                                        PL:"Ukończ Misję, zbierając co najmniej {label.collectMoreItems@0} {label.collectMoreItems@2}."
                                    }
                                ]
                            },{
                                tags:[ "collectAllItems" ],
                                name:[
                                    {
                                        IT:"Non lasciare nulla indietro!",
                                        EN:"Don't leave anything behind!",
                                        PL:"Nie zostawiaj niczego!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se gli Eroi riescono {label.collectAllItems@0} riusciranno ad avvantaggiarsi.",
                                        EN:"If the Heroes manage {label.collectAllItems@0} they will be able to gain an advantage.",
                                        PL:"Jeśli Bohaterom uda się {label.collectAllItems@0}, zdołają zyskać przewagę."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Completare la Missione {label.collectAllItems@1}.",
                                        EN:"Complete the Mission {label.collectAllItems@1}.",
                                        PL:"Ukończ Misję {label.collectAllItems@1}."
                                    }
                                ]
                            },{
                                tags:[ "collectOptionalItems" ],
                                if:"collectOptionalItems",
                                mods:[ "extraObjectives" ],
                                name:[
                                    {
                                        IT:"Non lasciare nulla indietro!",
                                        EN:"Don't leave anything behind!",
                                        PL:"Nie zostawiaj niczego!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se gli Eroi riescono {label.collectOptionalItems@0} riusciranno ad avvantaggiarsi.",
                                        EN:"If the Heroes manage {label.collectOptionalItems@0} they will be able to gain an advantage.",
                                        PL:"Jeśli Bohaterom uda się {label.collectOptionalItems@0}, zdołają zyskać przewagę."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Completare la Missione {label.collectOptionalItems@1}.",
                                        EN:"Complete the Mission {label.collectOptionalItems@1}.",
                                        PL:"Ukończ Misję {label.collectOptionalItems@1}."
                                    }
                                ]
                            },{
                                tags:[ "collectOptionalItemsCorruption" ],
                                if:"collectOptionalItemsCorruption",
                                mods:[ "extraObjectives" ],
                                name:[
                                    {
                                        IT:"Non lasciare nulla indietro!",
                                        EN:"Don't leave anything behind!",
                                        PL:"Nie zostawiaj niczego!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se gli Eroi riescono {label.collectOptionalItems@0} riusciranno ad avvantaggiarsi.",
                                        EN:"If the Heroes manage {label.collectOptionalItems@0} they will be able to gain an advantage.",
                                        PL:"Jeśli Bohaterom uda się {label.collectOptionalItems@0}, zdołają zyskać przewagę."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Completare la Missione {label.collectOptionalItems@1}.",
                                        EN:"Complete the Mission {label.collectOptionalItems@1}.",
                                        PL:"Ukończ Misję {label.collectOptionalItems@1}."
                                    }
                                ]
                            },{
                                tags:[ "collectLessItems" ],
                                if:"collectLessItems",
                                name:[
                                    {
                                        IT:"Non sprecare nulla!",
                                        EN:"Don't waste anything!",
                                        PL:"Nie marnuj niczego!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se gli Eroi riescono {label.collectLessItems@0} avranno pi&ugrave; energie per trovare qualcosa di utile.",
                                        EN:"If the Heroes manage {label.collectLessItems@0} they will have more energy to find something useful.",
                                        PL:"Jeśli Bohaterom uda się {label.collectLessItems@0}, będą mieli więcej energii, by znaleźć coś przydatnego."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Completare la Missione {label.collectLessItems@1}.",
                                        EN:"Complete the Mission {label.collectLessItems@1}.",
                                        PL:"Ukończ Misję {label.collectLessItems@1}."
                                    }
                                ]
                            },{
                                tags:[ "actionSameTime" ],
                                if:"actionSameTime",
                                name:[
                                    {
                                        IT:"Sincronia!",
                                        EN:"Synchrony!",
                                        PL:"Synchronia!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se gli Eroi riescono a collaborare e sincronizzarsi possono risparmiare tempo e guadagnare qualcosa di utile.",
                                        EN:"If Heroes manage to collaborate and synchronize they can save time and earn something useful.",
                                        PL:"Jeśli Bohaterom uda się współpracować i zsynchronizować, mogą zaoszczędzić czas i zyskać coś przydatnego."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"{label.actionSameTime@0} nello stesso round.",
                                        EN:"{label.actionSameTime@0} in the same round.",
                                        PL:"{label.actionSameTime@0} w tej samej rundzie."
                                    }
                                ]
                            },{
                                tags:[ "eliminateEnemy" ],
                                name:[
                                    {
                                        IT:"Che la caccia abbia inizio!",
                                        EN:"Let the hunt begin!",
                                        PL:"Niech rozpocznie się polowanie!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Uno degli Eroi grida: &laquo;Lasciateli a me!&raquo;, gettandosi a capofitto nella mischia...",
                                        EN:"One of the Heroes shouts: &laquo;Leave them to me!&raquo;, throwing himself into the fray...",
                                        PL:"Jeden z Bohaterów krzyczy: &laquo;Zostawcie ich mnie!&raquo;, rzucając się w wir walki..."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Uno stesso Eroe deve uccidere {label.eliminateEnemy@0}.",
                                        EN:"The same Hero must kill {label.eliminateEnemy@0}.",
                                        PL:"Ten sam Bohater musi zabić {label.eliminateEnemy@0}."
                                    }
                                ]
                            },{
                                tags:[ "noLifebringer"],
                                name:[
                                    {
                                        IT:"Eroi immortali!",
                                        EN:"Immortal heroes!",
                                        PL:"Nieśmiertelni bohaterowie!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"&Egrave; una questione di onore: nessun Eroe deve cadere!",
                                        EN:"It's a question of honor: no Hero must fall!",
                                        PL:"To kwestia honoru: żaden Bohater nie może paść!"
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Non usare nessun segnalino Latore di Vita durante questa Missione.",
                                        EN:"Do not use any Lifebringer tokens during this Mission.",
                                        PL:"Nie używaj żadnych żetonów Dawcy Życia podczas tej Misji."
                                    }
                                ]
                            },{
                                tags:[ "keepItem"],
                                name:[
                                    {
                                        IT:"Non si tocca!",
                                        EN:"Don't touch it!",
                                        PL:"Nie dotykaj!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se l'Eroe che possiede {label.keepItem@0}, pu&ograve; lasciare ai compagni pi&ugrave; tempo per cercare meglio nei dintorni.",
                                        EN:"If the Hero with {label.keepItem@0}, it can give its companions more time to search the surroundings.",
                                        PL:"Jeśli Bohater posiadający {label.keepItem@0}, może dać towarzyszom więcej czasu na przeszukanie okolicy."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Non scambiare {label.keepItem@1} durante questa Missione.",
                                        EN:"Do not trade {label.keepItem@1} during this Mission.",
                                        PL:"Nie wymieniaj {label.keepItem@1} podczas tej Misji."
                                    }
                                ]
                            },{
                                tags:[ "roundLimit" ],
                                name:[
                                    {
                                        IT:"Il tempo stringe!",
                                        EN:"Time is running out!",
                                        PL:"Czas ucieka!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Gli Eroi devono sbrigarsi! Se riescono a risparmiare tempo possono usarlo per cercare qualcosa di utile.",
                                        EN:"The Heroes must hurry! If they can save time they can look for something useful.",
                                        PL:"Bohaterowie muszą się śpieszyć! Jeśli zdołają zaoszczędzić czas, mogą go wykorzystać na poszukiwanie czegoś przydatnego."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Terminare la Missione prima della fine del round {label.roundLimit@0}.",
                                        EN:"Finish the Mission before the end of the round {label.roundLimit@0}.",
                                        PL:"Zakończ Misję przed końcem rundy {label.roundLimit@0}."
                                    }
                                ]
                            },{
                                tags:[ "riskyInvestigation" ],
                                name:[
                                    {
                                        IT:"Sta tramando qualcosa!",
                                        EN:"It's up to something!",
                                        PL:"Coś knuje!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Gli Eroi devono scoprire il colpevole prima che riesca ad avvisare i suoi complici.",
                                        EN:"The Heroes must discover the culprit before it can warn its accomplices.",
                                        PL:"Bohaterowie muszą odkryć winowajcę, zanim zdąży ostrzec swoich wspólników."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Terminare la Missione interrogando {label.riskyInvestigation@0} personaggi o meno.",
                                        EN:"Finish the Mission by interrogating {label.riskyInvestigation@0} characters or less.",
                                        PL:"Zakończ Misję, przesłuchując {label.riskyInvestigation@0} postaci lub mniej."
                                    }
                                ]
                            },{
                                tags:[ "noDamage" ],
                                name:[
                                    {
                                        IT:"Intoccabile!",
                                        EN:"Untouchable!",
                                        PL:"Nietykalny!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se gli Eroi riescono a mantenere {label.noDamage@0} in salvo, forse possono ottenere qualcosa in cambio.",
                                        EN:"If the Heroes can keep {label.noDamage@0} safe, they may can get something in return.",
                                        PL:"Jeśli Bohaterowie zdołają utrzymać {label.noDamage@0} w bezpieczeństwie, być może zyskają coś w zamian."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"{label.noDamage:capital@1} non subisce nessuna Ferita durante la Missione.",
                                        EN:"{label.noDamage:capital@1} does not suffer any Wounds during the Mission.",
                                        PL:"{label.noDamage:capital@1} nie otrzymuje żadnych Ran podczas Misji."
                                    }
                                ]
                            },{
                                tags:[ "noDoor" ],
                                name:[
                                    {
                                        IT:"Una questione d'orgoglio!",
                                        EN:"A matter of pride!",
                                        PL:"Kwestia dumy!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"&laquo;Ci vediamo al punto stabilito!&raquo; gli Eroi si salutano poi con un cenno del capo.",
                                        EN:"&laquo;See you at the agreed point!&raquo; the Heroes then greet each other with a nod.",
                                        PL:"&laquo;Do zobaczenia w umówionym miejscu!&raquo; Bohaterowie żegnają się skinieniem głowy."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Ogni Eroe usa {label.noDoor@0}.",
                                        EN:"All Heroes only uses {label.noDoor@0}.",
                                        PL:"Każdy Bohater używa tylko {label.noDoor@0}."
                                    }
                                ]
                            },{
                                tags:[ "spareItem" ],
                                name:[
                                    {
                                        IT:"Nessuno spreco!",
                                        EN:"No waste!",
                                        PL:"Żadnego marnotrawstwa!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se gli Eroi {label.spareItem@0} possono farci qualcosa di utile.",
                                        EN:"If the Heroes {label.spareItem@0} they can do something useful with it.",
                                        PL:"Jeśli Bohaterowie {label.spareItem@0}, mogą zrobić z tego coś przydatnego."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Fare in modo che {label.spareItem@1}.",
                                        EN:"Make sure that {label.spareItem@1}.",
                                        PL:"Dopilnuj, aby {label.spareItem@1}."
                                    }
                                ]
                            },{
                                tags:[ "noInfection" ],
                                name:[
                                    {
                                        IT:"Nessun contagio!",
                                        EN:"No contagion!",
                                        PL:"Żadnej zarazy!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se gli Eroi riescono a {label.noInfection@0} forse possono risparmiare tempo e cercare qualcosa di utile nei dintorni.",
                                        EN:"If the Heroes can {label.noInfection@0} maybe they can save some time and search for something useful nearby.",
                                        PL:"Jeśli Bohaterom uda się {label.noInfection@0}, być może zaoszczędzą trochę czasu i poszukają czegoś przydatnego w pobliżu."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Completare la Missione {label.noInfection@1}.",
                                        EN:"Complete the Mission {label.noInfection@1}.",
                                        PL:"Ukończ Misję {label.noInfection@1}."
                                    }
                                ]
                            },{
                                tags:[ "noTraps" ],
                                name:[
                                    {
                                        IT:"Mettere in sicurezza!",
                                        EN:"Make it safe!",
                                        PL:"Zabezpiecz teren!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se gli Eroi riescono a {label.noTraps@0}, forse possono chiedere una ricompensa.",
                                        EN:"If the Heroes manage to {label.noTraps@0}, perhaps they can claim a reward.",
                                        PL:"Jeśli Bohaterom uda się {label.noTraps@0}, być może będą mogli zażądać nagrody."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Completare la Missione {label.noTraps@1}.",
                                        EN:"Complete the Mission {label.noTraps@1}.",
                                        PL:"Ukończ Misję {label.noTraps@1}."
                                    }
                                ]
                            },{
                                tags:[ "collectTime" ],
                                name:[
                                    {
                                        IT:"Tempo prezioso!",
                                        EN:"Precious time!",
                                        PL:"Cenny czas!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se gli Eroi riescono a {label.collectTime@0}, forse possono sfruttarlo per cercare in giro.",
                                        EN:"If the Heroes manage to {label.collectTime@0}, maybe they can use it to search around.",
                                        PL:"Jeśli Bohaterom uda się {label.collectTime@0}, być może wykorzystają to, by rozejrzeć się dookoła."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Completare la Missione {label.collectTime@1}.",
                                        EN:"Complete the Mission {label.collectTime@1}.",
                                        PL:"Ukończ Misję {label.collectTime@1}."
                                    }
                                ]
                            },{
                                tags:[ "teamwork" ],
                                name:[
                                    {
                                        IT:"Lavoro di squadra!",
                                        EN:"Teamwork!",
                                        PL:"Praca zespołowa!"
                                    }
                                ],
                                story:[
                                    {
                                        IT:"Se gli Eroi riescono a {label.teamwork@0}, dovrebbero avere pi&ugrave; tempo per guardarsi in giro...",
                                        EN:"If the Heroes manage to {label.teamwork@0}, they should have more time to look around...",
                                        PL:"Jeśli Bohaterom uda się {label.teamwork@0}, powinni mieć więcej czasu, by się rozejrzeć..."
                                    }
                                ],
                                condition:[
                                    {
                                        IT:"Completare la Missione {label.teamwork@1}.",
                                        EN:"Complete the Mission {label.teamwork@1}.",
                                        PL:"Ukończ Misję {label.teamwork@1}."
                                    }
                                ]
                            }
                        ]
                    },{
                        type:"campaignRewards",
                        data:[
                            {
                                tags:[ "loot", "item", "itemQuality1" ],
                                description:{
                                    IT:"Pesca 1 carta dal  mazzo degli Oggetti dell'Orda corrispondente all'attuale Livello del Dungeon.",
                                    EN:"Draw 1 card from the Horde Item deck corresponding to the current Dungeon Level.",
                                    PL:"Dobierz 1 kartę z talii Przedmiotów Hordy odpowiadającej aktualnemu Poziomowi Podziemi."
                                }
                            },{
                                tags:[ "loot", "item", "itemQuality2" ],
                                description:{
                                    IT:"Pesca 1 segnalino Tesoro dal sacchetto dei Tesori e pesca 1 carta oggetto Tesoro dal mazzo corrispondente.",
                                    EN:"Draw 1 Treasure token from the Treasure bag and draw 1 Treasure card from the corresponding deck.",
                                    PL:"Dobierz 1 żeton Skarbu z Woreczka Skarbów i dobierz 1 kartę przedmiotu Skarbu z odpowiedniej talii."
                                }
                            },{
                                tags:[ "loot", "item", "itemQuality3" ],
                                description:{
                                    IT:"Pesca 2 segnalini Tesoro dal sacchetto dei Tesori, scegline uno e pesca 1 carta oggetto Tesoro dal mazzo corrispondente.",
                                    EN:"Draw 2 Treasure tokens from the Treasure bag, choose one, and draw 1 Treasure card from the corresponding deck.",
                                    PL:"Dobierz 2 żetony Skarbu z Woreczka Skarbów, wybierz jeden i dobierz 1 kartę przedmiotu Skarbu z odpowiedniej talii."
                                }
                            },{
                                tags:[ "loot", "companion", "companionQuality1" ],
                                maxAmount:1,
                                description:{
                                    IT:"Pesca la carta Campagna 17 di Heavenfall.",
                                    EN:"Draw the Heavenfall Campaign card 17.",
                                    PL:"Dobierz kartę Kampanii Heavenfall 17."
                                }
                            },{
                                tags:[ "loot", "companion", "companionQuality2" ],
                                maxAmount:1,
                                description:{
                                    IT:"Pesca la carta Campagna 2 di Heavenfall.",
                                    EN:"Draw the Heavenfall Campaign card 2.",
                                    PL:"Dobierz kartę Kampanii Heavenfall 2."
                                }
                            },{
                                tags:[ "loot", "companion", "companionQuality3" ],
                                maxAmount:1,
                                description:{
                                    IT:"Pesca la carta Campagna 24 di Heavenfall.",
                                    EN:"Draw the Heavenfall Campaign card 24.",
                                    PL:"Dobierz kartę Kampanii Heavenfall 24."
                                }
                            },
                            {
                                tags:[ "loot", "relic", "relicQuality1" ],
                                maxAmount:1,
                                description:{
                                    IT:"Pesca la carta Campagna 11 di Heavenfall.",
                                    EN:"Draw the Heavenfall Campaign card 11.",
                                    PL:"Dobierz kartę Kampanii Heavenfall 11."
                                }
                            },{
                                tags:[ "loot", "relic", "relicQuality1" ],
                                maxAmount:1,
                                description:{
                                    IT:"Pesca la carta Campagna 26 di Heavenfall.",
                                    EN:"Draw the Heavenfall Campaign card 26.",
                                    PL:"Dobierz kartę Kampanii Heavenfall 26."
                                }
                            },{
                                tags:[ "loot", "relic", "relicQuality2" ],
                                maxAmount:1,
                                description:{
                                    IT:"Pesca la carta Campagna 21 di Heavenfall.",
                                    EN:"Draw the Heavenfall Campaign card 21.",
                                    PL:"Dobierz kartę Kampanii Heavenfall 21."
                                }
                            },{
                                tags:[ "loot", "relic", "relicQuality2" ],
                                maxAmount:1,
                                description:{
                                    IT:"Pesca la carta Campagna 8 di Heavenfall.",
                                    EN:"Draw the Heavenfall Campaign card 8.",
                                    PL:"Dobierz kartę Kampanii Heavenfall 8."
                                }
                            },{
                                tags:[ "loot", "relic", "relicQuality3" ],
                                maxAmount:1,
                                description:{
                                    IT:"Pesca la carta Campagna 25 di Heavenfall.",
                                    EN:"Draw the Heavenfall Campaign card 25.",
                                    PL:"Dobierz kartę Kampanii Heavenfall 25."
                                }
                            },{
                                tags:[ "loot", "relic", "relicQuality3" ],
                                maxAmount:1,
                                description:{
                                    IT:"Pesca la carta Campagna 14 di Heavenfall.",
                                    EN:"Draw the Heavenfall Campaign card 14.",
                                    PL:"Dobierz kartę Kampanii Heavenfall 14."
                                }
                            },{
                                tags:[ "loot", "skill", "skillQuality1" ],
                                maxAmount:1,
                                description:{
                                    IT:"Scegliete uno degli Eroi ed assegnategli la carta Campagna 16 di Heavenfall.",
                                    EN:"Select 1 Hero and assign the Heavenfall Campaign card 16.",
                                    PL:"Wybierz 1 Bohatera i przydziel mu kartę Kampanii Heavenfall 16."
                                }
                            },{
                                tags:[ "loot", "skill", "skillQuality1" ],
                                maxAmount:1,
                                description:{
                                    IT:"Scegliete uno degli Eroi ed assegnategli la carta Campagna 19 di Heavenfall.",
                                    EN:"Select 1 Hero and assign the Heavenfall Campaign card 19.",
                                    PL:"Wybierz 1 Bohatera i przydziel mu kartę Kampanii Heavenfall 19."
                                }
                            },{
                                tags:[ "loot", "skill", "skillQuality2" ],
                                maxAmount:1,
                                description:{
                                    IT:"Scegliete uno degli Eroi ed assegnategli la carta Campagna 9 di Heavenfall.",
                                    EN:"Select 1 Hero and assign the Heavenfall Campaign card 9.",
                                    PL:"Wybierz 1 Bohatera i przydziel mu kartę Kampanii Heavenfall 9."
                                }
                            },{
                                tags:[ "loot", "skill", "skillQuality2" ],
                                maxAmount:1,
                                description:{
                                    IT:"Scegliete uno degli Eroi ed assegnategli la carta Campagna 13 di Heavenfall.",
                                    EN:"Select 1 Hero and assign the Heavenfall Campaign card 13.",
                                    PL:"Wybierz 1 Bohatera i przydziel mu kartę Kampanii Heavenfall 13."
                                }
                            },{
                                tags:[ "loot", "skill", "skillQuality3" ],
                                maxAmount:1,
                                description:{
                                    IT:"Scegliete uno degli Eroi ed assegnategli la carta Campagna 18 di Heavenfall.",
                                    EN:"Select 1 Hero and assign the Heavenfall Campaign card 18.",
                                    PL:"Wybierz 1 Bohatera i przydziel mu kartę Kampanii Heavenfall 18."
                                }
                            },{
                                tags:[ "loot", "skill", "skillQuality3" ],
                                maxAmount:1,
                                description:{
                                    IT:"Pesca la carta Campagna 23 di Heavenfall.",
                                    EN:"Draw the Heavenfall Campaign card 23.",
                                    PL:"Dobierz kartę Kampanii Heavenfall 23."
                                }
                            },{
                                tags:[ "loot", "placeImprovement", "placeImprovementA" ],
                                description:{
                                    IT:"Pesca la carta Campagna 22 di Heavenfall.",
                                    EN:"Draw the Heavenfall Campaign card 22.",
                                    PL:"Dobierz kartę Kampanii Heavenfall 22."
                                }
                            },{
                                tags:[ "loot", "item", "glory" ],
                                description:{
                                    IT:"Il tuo coraggio verr&agrave; ricordato per sempre!",
                                    EN:"Your courage will be remembered forever!",
                                    PL:"Twoja odwaga będzie pamiętana na zawsze!"
                                }
                            }
                            /*,{
                                // TODO Summoner ability (unsupported)
                                tags:[ "loot", "companionPower", "companionPowerQuality1" ],
                                maxAmount:1,
                                description:{
                                    IT:"Pesca la carta Campagna 10 di Heavenfall.",
                                    EN:"Draw the Heavenfall Campaign card 10."
                                }
                            }*/
                        ]
                    }
                ]
        },
        {
            id:"campaign",
            needs:[ ],
            provides:[ "generator-campaign" ],
            label:{
                EN:"Generates a campaign",
                PL:"Generuje kampanię"
            },
            content:[
                {
                    type:"campaignProtectedNeeds",
                    data:[
                        "bridge-default-twoexits",
                        "bridge-default-fourexits",
                        "quests-mr-ending"
                    ]
                },
                {
                    type:"campaignFlags",
                    data:[
                        {
                            id:"place",
                            values:{
                                hellscape:{
                                    onlyNeeds:[ "md2-hellscape" ]
                                }
                            }
                        },
                        {
                            id:"mapSize",
                            default:"normal",
                            values:{
                                small:{
                                    needs:[ "maps-size-small" ],
                                    notNeeds:[ "maps-size-normal", "maps-size-large" ]
                                },
                                normal:{
                                    needs:[ "maps-size-normal" ],
                                    notNeeds:[ "maps-size-small", "maps-size-large" ]
                                },
                                large:{
                                    needs:[ "maps-size-large" ],
                                    notNeeds:[ "maps-size-normal", "maps-size-small" ]
                                }
                            }
                        },
                        {
                            id:"uniform",
                            default:"yes",
                            values:{
                                yes:{
                                    notNeeds:[ "maps-default-notuniform", "maps-default-split" ],
                                    needs:[ "maps-default-uniform" ],
                                },
                                no:{
                                    notNeeds:[ "maps-default-uniform", "maps-default-split" ],
                                    needs:[ "maps-default-notuniform" ]
                                },
                                split:{
                                    notNeeds:[ "maps-default-notuniform", "maps-default-uniform" ],
                                    needs:[ "maps-default-split" ]
                                }
                            }
                        },
                        {
                            id:"challenges",
                            default:"no",
                            values:{
                                yes:{
                                    needs:[ "challenges-default" ]
                                },
                                no:{
                                    notNeeds:[ "challenges-default" ]
                                }
                            }
                        },
                        {
                            id:"dungeonCrawling",
                            default:"no",
                            values:{
                                yes:{
                                    needs:[ "gamemode-dungeoncrawling" ]
                                },
                                no:{
                                    notNeeds:[ "gamemode-dungeoncrawling" ]
                                }
                            }
                        },
                        {
                            id:"bossFight",
                            default:"no",
                            values:{
                                yes:{
                                    needs:[ "boss" ]
                                },
                                no:{
                                    notNeeds:[ "boss" ]
                                }
                            }
                        },
                        {
                            id:"defaults",
                            values:{
                                yes:{
                                    needs:[  "md2-hellscape", "quests", "maps-default", "campaign-default" ],
                                    notExclude:[ "generator-campaign", "campaign-full", "campaign-mini", "campaign-2shots", "campaign-upgradepack-cyclopsduo", "campaign-upgradepack-hellephant", "campaign-fourhorsemen", "campaign-darkbringer" ]
                                }
                            }
                        }
                    ]
                },{
                    type:"campaignActModels",
                    data:[
                        {
                            label:{
                                EN:"From uniform to split and then interdimensional.",
                                PL:"Od jednolitej przez rozdzieloną po międzywymiarową."
                            },
                            words:[
                                [
                                    "dimension",
                                    "side",
                                    "plan"
                                ],[
                                    "shatter",
                                    "breaker",
                                    "scar"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:0 },
                                        { act:0, map:1 },
                                        { act:0, map:2 }
                                    ],
                                    flags:[
                                        {
                                            place:"hellscape",
                                            uniform:"yes"
                                        }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:0 },
                                        { act:1, map:1 },
                                        { act:1, map:2 }
                                    ],
                                    flags:[
                                        { uniform:"split" }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:0 },
                                        { act:2, map:1 },
                                        { act:2, map:2 }
                                    ],
                                    flags:[
                                        { uniform:"no" }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"All uniform.",
                                PL:"Wszystkie jednolite."
                            },
                            words:[
                                [
                                    "world",
                                    "land",
                                    "earth"
                                ],[
                                    "still",
                                    "hold",
                                    "stand"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:0 },
                                        { act:0, map:1 }
                                    ],
                                    flags:[
                                        {
                                            place:"hellscape",
                                            uniform:"yes"
                                        }
                                    ]
                                },{
                                    at:[
                                        { act:0, map:2 },
                                        { act:1, map:0 },
                                        { act:1, map:1 },
                                        { act:1, map:2 },
                                        { act:2, map:0 },
                                        { act:2, map:1 },
                                        { act:2, map:2 }
                                    ],
                                    flags:[
                                        { uniform:"yes" }
                                    ]
                                }
                            ]
                        }
                    ]
                },{
                    type:"campaignCrawlingModels",
                    data:[
                        {
                            label:{
                                EN:"Hidden on last quests.",
                                PL:"Ukryte w ostatnich misjach."
                            },
                            words:[
                                [
                                    "dungeon"
                                ],[
                                    "crawl"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:1, map:0 },
                                        { act:1, map:1 },
                                        { act:2, map:0 },
                                        { act:2, map:1 },
                                        { act:2, map:2 }
                                    ],
                                    flags:[
                                        { dungeonCrawling:"yes" }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"All hidden.",
                                PL:"Wszystkie ukryte."
                            },
                            words:[
                                [
                                    "unknown"
                                ],[
                                    "blind"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:0 },
                                        { act:0, map:1 },
                                        { act:0, map:2 },
                                        { act:1, map:0 },
                                        { act:1, map:1 },
                                        { act:1, map:2 },
                                        { act:2, map:0 },
                                        { act:2, map:1 },
                                        { act:2, map:2 }
                                    ],
                                    flags:[
                                        { dungeonCrawling:"yes" }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"All visible.",
                                PL:"Wszystkie widoczne."
                            },
                            words:[
                                [
                                    "sight"
                                ],[
                                    "light"
                                ]
                            ],
                            models:[]
                        }
                    ]
                }
            ]
        },{
            id:"campaign-standard",
            needs:[ ],
            provides:[ "generator-campaign-standard" ],
            label:{
                EN:"Modifiers for standard campaigns",
                PL:"Modyfikatory dla standardowych kampanii"
            },
            content:[
                {
                    type:"globalLabels",
                    data:{
                        campaignPreparation:{
                            EN:"Players must follow the preparation and Campaign rules described in <i>Massive Darkness 2: Heavenfall</i>. Each Mission lists any specific changes, special rules, and Campaign progression instructions.",
                            IT:"I giocatori devono seguire la preparazione e le regole della Campagna descritte in <i>Massive Darkness 2: Heavenfall</i>. Ogni Missione elenca eventuali cambiamenti specifici, regole speciali e istruzioni di progressione della Campagna.",
                            PL:"Gracze muszą postępować zgodnie z przygotowaniem i zasadami Kampanii opisanymi w <i>Massive Darkness 2: Heavenfall</i>. Każda Misja wymienia wszelkie szczegółowe zmiany, zasady specjalne i instrukcje progresji Kampanii."
                        }
                    }
                },
                {
                    type:"campaignMapModels",
                    data:[
                        {
                            label:{
                                EN:"Variable map size.",
                                PL:"Zmienny rozmiar mapy."
                            },
                            words:[
                                [
                                    "quest",
                                    "cruise",
                                    "hunt"
                                ],[
                                    "venture",
                                    "run",
                                    "seek"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:1 },
                                        { act:1, map:0 }
                                    ],
                                    flags:[
                                        { mapSize:"small" }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:1 },
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { mapSize:"large" }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"Normal-sized maps.",
                                PL:"Mapy normalnej wielkości."
                            },
                            words:[
                                [
                                    "plain",
                                    "old",
                                    "flat"
                                ],[
                                    "cross",
                                    "even",
                                    "cast"
                                ]
                            ],
                            
                            models:[]
                        },{
                            label:{
                                EN:"Larger mid-maps.",
                                PL:"Większe mapy środkowe."
                            },
                            words:[
                                [
                                    "chrono",
                                    "time",
                                    "point"
                                ],[
                                    "sand",
                                    "pass",
                                    "grow"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:1 },
                                        { act:1, map:1 },
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { mapSize:"large" }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"Start small, ends large.",
                                PL:"Zaczyna się mała, kończy duża."
                            },
                            words:[
                                [
                                    "ascent",
                                    "raise",
                                    "climax"
                                ],[
                                    "lift",
                                    "climb",
                                    "rise"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:1 },
                                        { act:1, map:1 }
                                    ],
                                    flags:[
                                        { mapSize:"small" }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:0 },
                                        { act:2, map:1 },
                                        { act:2, map:2 }
                                    ],
                                    flags:[
                                        { mapSize:"large" }
                                    ]
                                }
                            ]
                        }
                    ]
                },{
                    type:"campaignRewardModels",
                    data:[
                        {
                            label:{
                                EN:"Gain relic/skill after bosses. Gain a companion halfway.",
                                PL:"Zdobądź relikt/umiejętność po bossach. Zdobądź towarzysza w połowie."
                            },
                            words:[
                                [
                                    "travel",
                                    "ride",
                                    "road"
                                ],[
                                    "flow",
                                    "slide",
                                    "drive"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:0 },
                                        { act:0, map:2 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality1" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:1 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:2 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeIntensity:1, challengeRewardTags:[ [ "itemQuality2", "companionQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality3" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:0, map:2 }
                                    ],
                                    flags:[
                                        { questRewardTags:[ [ "relicQuality1", "skillQuality1" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:2 }
                                    ],
                                    flags:[
                                        { questRewardTags:[ [ "placeImprovement" ], [ "relicQuality2", "skillQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { questRewardTags:[ [ "relicQuality3", "skillQuality3" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:1 }
                                    ],
                                    flags:[
                                        { questRewardTags:[ [ "companion" ] ] }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"Challenge every mid-map.",
                                PL:"Wyzwanie na każdej mapie środkowej."
                            },
                            words:[
                                [
                                    "challenge"
                                ],[
                                    "front"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:0 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality1" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:0, map:2 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality1", "skillQuality1" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:0 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:0 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality3" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:0, map:1 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeIntensity:1, challengeRewardTags:[ [ "skillQuality2", "companionQuality1", "companionQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeIntensity:1, challengeRewardTags:[ [ "itemQuality3" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:1 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeIntensity:2, challengeRewardTags:[ [ "skillQuality3", "companionQuality3" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:0, map:2 }
                                    ],
                                    flags:[
                                        { questRewardTags:[ [ "relicQuality1" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:2 }
                                    ],
                                    flags:[
                                        { questRewardTags:[ [ "placeImprovement" ], [ "relicQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { questRewardTags:[ [ "relicQuality3" ] ] }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"A challenge on every boss.",
                                PL:"Wyzwanie na każdym bossie."
                            },
                            words:[
                                [
                                    "leader"
                                ],[
                                    "lead"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:0 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality1" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:0, map:1 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality1", "skillQuality1" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:0 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality3" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:0, map:2 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeIntensity:1, challengeRewardTags:[ [ "skillQuality2", "companionQuality1", "companionQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:2 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeAsRule:true, challengeIntensity:1 }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:2 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeIntensity:2, challengeRewardTags:[ [ "skillQuality3", "companionQuality3" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:0, map:2 }
                                    ],
                                    flags:[
                                        { questRewardTags:[ [ "relicQuality1" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:2 }
                                    ],
                                    flags:[
                                        { questRewardTags:[ [ "placeImprovement" ], [ "relicQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { questRewardTags:[ [ "relicQuality3" ] ] }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"A fixed challenge on every mid-map.",
                                PL:"Stałe wyzwanie na każdej mapie środkowej."
                            },
                            words:[
                                [
                                    "hell"
                                ],[
                                    "burn"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:0 },
                                        { act:0, map:2 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality1" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:0 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:0 }
                                    ],
                                    flags:[
                                        { sideQuestRewardTags:[ [ "itemQuality3" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:0, map:1 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeAsRule:true, challengeIntensity:1, questRewardTags:[ [ "skillQuality1", "companionQuality1" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:1 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeAsRule:true, challengeIntensity:1, questRewardTags:[ [ "skillQuality2", "companionQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeAsRule:true, challengeIntensity:1, questRewardTags:[ [ "relicQuality3", "skillQuality3", "companionQuality3" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:0, map:2 }
                                    ],
                                    flags:[
                                        { questRewardTags:[ [ "relicQuality1" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:1, map:2 }
                                    ],
                                    flags:[
                                        { questRewardTags:[ [ "placeImprovement" ], [ "relicQuality2" ] ] }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        },{
            id:"campaign",
            needs:[ ],
            provides:[ "campaign-full" ],
            label:{
                EN:"Generates a full-length campaign",
                PL:"Generuje pełnowymiarową kampanię"
            },
            content:[
                {
                    type:"campaignBossFightModels",
                    data:[
                        {
                            label:{
                                EN:"No boss fights.",
                                PL:"Bez walk z bossami."
                            },
                            words:[
                                [
                                    "blank",
                                    "void",
                                    "hollow"
                                ],[
                                    "blanker",
                                    "voider",
                                    "null"
                                ]
                            ],
                            models:[]
                        },{
                            label:{
                                EN:"Boss fights in the middle of acts 2 and the beginning of 3.",
                                PL:"Walki z bossami w środku aktu 2 i na początku aktu 3."
                            },
                            words:[
                                [
                                    "spike",
                                    "lance",
                                    "spear"
                                ],[
                                    "sting",
                                    "hurt",
                                    "bite"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:1, map:1 },
                                        { act:2, map:0 }
                                    ],
                                    flags:[
                                        { bossFight:"yes", bossFightRewardTags:[ [ "relicQuality2", "relicQuality3", "skillQuality2", "skillQuality3" ] ] }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"Boss fights in the middle of acts 2 and 3.",
                                PL:"Walki z bossami w środku aktów 2 i 3."
                            },
                            words:[
                                [
                                    "hill",
                                    "center",
                                    "half"
                                ],[
                                    "strike",
                                    "split",
                                    "break"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:1, map:1 },
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { bossFight:"yes", bossFightRewardTags:[ [ "relicQuality2", "relicQuality3", "skillQuality2", "skillQuality3" ] ] }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"Boss fights at the end of act 2 and in the middle of act 3.",
                                PL:"Walki z bossami na końcu aktu 2 i w środku aktu 3."
                            },
                            words:[
                                [
                                    "ending",
                                    "final",
                                    "edge"
                                ],[
                                    "end",
                                    "close",
                                    "cut"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:1, map:2 },
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { bossFight:"yes", bossFightRewardTags:[ [ "relicQuality2", "relicQuality3", "skillQuality2", "skillQuality3" ] ] }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"Boss fights at the end of all acts.",
                                PL:"Walki z bossami na końcu wszystkich aktów."
                            },
                            words:[
                                [
                                    "battle",
                                    "apex",
                                    "war"
                                ],[
                                    "slay",
                                    "drop",
                                    "out"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:1, map:2 },
                                        { act:2, map:2 }
                                    ],
                                    flags:[
                                        { bossFight:"yes", bossFightRewardTags:[ [ "relicQuality2", "relicQuality3", "skillQuality2", "skillQuality3" ] ] }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    type:"campaignModels",
                    data:[
                        {
                            type:"full",
                            label:{
                                EN:"3-acts linear campaign",
                                PL:"Liniowa kampania 3-aktowa"
                            },
                            explanationKeys:[ "campaignExplanation" ],
                            summaryKeys:[ "campaignSummary" ],
                            campaignMode:{
                                EN:"{label.campaignMode}"
                            },
                            story:[
                                [
                                    {
                                        IT:"Un vecchio incappucciato dalla barba rossa &egrave; apparso in citt&agrave;, trascinandosi per il mercato con il suo lungo bastone nodoso. ",
                                        EN:"A hooded old man with a red beard appeared in the city, dragging himself through the market with his long, gnarled stick. ",
                                        PL:"W mieście pojawił się zakapturzony starzec z rudą brodą, wlokąc się przez targ ze swoim długim, sękatym kijem. "
                                    }
                                ],[
                                    {
                                        IT:"La notte successiva, un misterioso portale oscuro &egrave; stato trovato aperto poco fuori dalle mura. ",
                                        EN:"The next night, a mysterious dark portal was found open just outside the walls. ",
                                        PL:"Następnej nocy tuż za murami znaleziono otwarty tajemniczy mroczny portal. "
                                    }
                                ],[
                                    {
                                        IT:"Per gli Eroi &egrave; tempo di indagare di nuovo...",
                                        EN:"It's time for the Heroes to investigate again...",
                                        PL:"Nadszedł czas, by Bohaterowie znów rozpoczęli śledztwo..."
                                    }
                                ]
                            ],
                            introduction:[
                                [
                                    {
                                        EN:"<p>As soon as the Heroes approach the portal, a whirlwind of light sucks them inside. Time and Space shatter. Something in their hearts breaks.</p>",
                                        IT:"<p>Non appena gli Eroi si avvicinano al portale, un turbine di luce li risucchia al suo interno. Il Tempo e lo Spazio si frantumano. Qualcosa nel loro cuore si spezza.</p>",
                                        PL:"<p>Gdy tylko Bohaterowie zbliżają się do portalu, wir światła wciąga ich do środka. Czas i Przestrzeń pękają. Coś w ich sercach się łamie.</p>"
                                    }
                                ],[
                                    {
                                        EN:"<p>Then they open their eyes again. Everything around them is all too familiar... Yet different. Are they living a dream?</p>",
                                        IT:"<p>Poi riaprono gli occhi. Tutto intorno &egrave; fin troppo familiare... Eppure diverso. Stanno vivendo un sogno?</p>",
                                        PL:"<p>Potem znów otwierają oczy. Wszystko wokół jest aż nazbyt znajome... A jednak inne. Czy śnią?</p>"
                                    }
                                ],[
                                    {
                                        EN:"<p>A hoarse old man's voice echoes in their heads. He seems to clear his throat, and then recite... <i>(Go to <span class='gotopage' page='1'></span>)</i></p>",
                                        IT:"<p>Una voce grave da anziano rimbomba nella loro testa. Sembra schiarirsi la voce, per poi recitare... <i>(Andare a <span class='gotopage' page='1'></span>)</i></p>",
                                        PL:"<p>W ich głowach rozbrzmiewa ochrypły głos starca. Zdaje się chrząkać, a potem recytować... <i>(Przejdź do <span class='gotopage' page='1'></span>)</i></p>"
                                    }
                                ]
                            ],
                            achievementsCondition:{
                                IT:"<p>Durante la Fase Citt&agrave;, i giocatori controllano se hanno raggiunto gli obiettivi della Campagna, se ce ne sono. Ottengono la loro ricompensa la prima volta che ogni condizione viene soddisfatta. In questa Campagna sono i seguenti:</p>",
                                EN:"<p>During the Town Phase, players check if they have accomplished the Campaign achievements, if any. They gain their reward the first time each condition is met. In this Campaign they are the following:</p>",
                                PL:"<p>Podczas Fazy Miasta gracze sprawdzają, czy osiągnęli osiągnięcia Kampanii, jeśli takie są. Zdobywają nagrodę za pierwszym razem, gdy każdy warunek zostaje spełniony. W tej Kampanii są to następujące:</p>"
                            },
                            achievements:[
                                {
                                    condition:{
                                        IT:"Completare 3 Missioni Secondarie",
                                        EN:"Complete 3 Side Quests",
                                        PL:"Ukończ 3 Misje Poboczne"
                                    },
                                    reward:[
                                        {
                                            description:{
                                                IT:"Pescare la carta Campagna 1 di Heavenfall",
                                                EN:"Draw Heavenfall Campaign card 1",
                                                PL:"Dobierz kartę Kampanii Heavenfall 1"
                                            }
                                        }
                                    ]
                                },{
                                    condition:{
                                        IT:"Interagire con il Vicolo del Gioco d'Azzardo 4 volte",
                                        EN:"Interact with the Gambling Alley 4 times",
                                        PL:"Wejdź w interakcję z Zaułkiem Hazardu 4 razy"
                                    },
                                    reward:[
                                        {
                                            description:{
                                                IT:"Pescare la carta Campagna 3 di Heavenfall",
                                                EN:"Draw Heavenfall Campaign card 3",
                                                PL:"Dobierz kartę Kampanii Heavenfall 3"
                                            }
                                        }
                                    ]
                                },{
                                    condition:{
                                        IT:"Durante la Fase della Citt&agrave;, scartare 5 carte Pozione dal nome diverso simultaneamente, senza ottenere nessun effetto",
                                        EN:"During the Town Phase, discard 5 Potion cards with different names at once, with no effect",
                                        PL:"Podczas Fazy Miasta odrzuć jednocześnie 5 kart Mikstury o różnych nazwach, bez żadnego efektu"
                                    },
                                    reward:[
                                        {
                                            description:{
                                                IT:"Pescare la carta Campagna 4 di Heavenfall",
                                                EN:"Draw Heavenfall Campaign card 4",
                                                PL:"Dobierz kartę Kampanii Heavenfall 4"
                                            }
                                        }
                                    ]
                                },{
                                    condition:{
                                        IT:"Ottenere il Potere Maggiore del Set Portatore di Oscurit&agrave; (4+ parti)",
                                        EN:"Obtain the Greater Power of the Darkbringer Set (4+ parts)",
                                        PL:"Zdobądź Większą Moc Zestawu Darkbringer (4+ części)"
                                    },
                                    reward:[
                                        {
                                            description:{
                                                IT:"L'Eroe con il potere Maggiore ottiene la carta Campagna 5 di Heavenfall",
                                                EN:"The Hero with the Greater power gains Heavenfall Campaign card 5",
                                                PL:"Bohater z Większą Mocą zdobywa kartę Kampanii Heavenfall 5"
                                            }
                                        }
                                    ]
                                },{
                                    condition:{
                                        IT:"Ottenere il Potere Maggiore del Set Fuoco Infernale (4+ parti)",
                                        EN:"Obtain the Greater Power of the Hellfire Set (4+ parts)",
                                        PL:"Zdobądź Większą Moc Zestawu Piekielny Ogień (4+ części)"
                                    },
                                    reward:[
                                        {
                                            description:{
                                                IT:"L'eroe con il potere Maggiore ottiene la carta Campagna 6 di Heavenfall",
                                                EN:"The Hero with the Greater power gains Heavenfall Campaign card 6",
                                                PL:"Bohater z Większą Mocą zdobywa kartę Kampanii Heavenfall 6"
                                            }
                                        }
                                    ]
                                },{
                                    condition:{
                                        IT:"Perdere la stessa Missione 2 volte (questo Traguardo pu&ograve; essere completato in qualsiasi momento, anche fuori dalla fase citt&agrave;)",
                                        EN:"Lose the same Quest 2 times (this Achievement may be accomplished at any moment, even out of the Town Phase)",
                                        PL:"Przegraj tę samą Misję 2 razy (to Osiągnięcie można zdobyć w dowolnym momencie, nawet poza Fazą Miasta)"
                                    },
                                    reward:[
                                        {
                                            description:{
                                                IT:"Pescare la carta Campagna 7 di Heavenfall",
                                                EN:"Draw Heavenfall Campaign card 7",
                                                PL:"Dobierz kartę Kampanii Heavenfall 7"
                                            }
                                        }
                                    ]
                                }
                            ],
                            questPhase:{
                                EN:"{label.campaignQuestPhaseDescription}"
                            },
                            pages:[
                                {
                                    type:"cover",
                                    name:{
                                        IT:"Copertina",
                                        EN:"Cover",
                                        PL:"Okładka"
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:0,
                                            map:0,
                                        }
                                    ],
                                    name:{
                                        IT:"Atto I &dash; Missione A",
                                        EN:"Act I &dash; Mission A",
                                        PL:"Akt I &dash; Misja A"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    IT:"<p>&laquo;Eccoli qua!&raquo; grida qualcuno da lontano. Una piccola pattuglia di guardie cittadine si avvicina agli Eroi.</p>",
                                                    EN:"<p>&laquo;Here they are!&raquo; someone shouts from afar. A small patrol of city guards approaches the Heroes.</p>",
                                                    PL:"<p>&laquo;Oto oni!&raquo; krzyczy ktoś z oddali. Mały patrol straży miejskiej zbliża się do Bohaterów.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;Il portale oscuro si trova all'ingresso ovest! Seguiteci!&raquo; la voce delle guardie sparisce pian piano, coperta dal brusio del mercato. Come &egrave; possibile che gli Eroi si trovassero nuovamente in citt&agrave;?</p>",
                                                    EN:"<p>&laquo;The dark portal is at the western entrance! Follow us!&raquo; the voices of the guards slowly disappear, covered by the buzz of the market. How is it possible that the Heroes found themselves in the city again?</p>",
                                                    PL:"<p>&laquo;Mroczny portal jest przy zachodnim wejściu! Za nami!&raquo; głosy strażników powoli cichną, zagłuszane przez gwar targu. Jak to możliwe, że Bohaterowie znów znaleźli się w mieście?</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"<b>Distribuire i punti esperienza tra gli Eroi come preferiscono:</b><ul><li>1-2 Eroi: 3 PE</li><li>3-4 Eroi: 7 PE</li><li>5-6 Eroi: 11 PE</li></ul>",
                                                EN:"<b>Distribute experience points among the Heroes as they wish:</b><ul><li>1-2 Heroes: 3 XP</li><li>3-4 Heroes: 7 XP</li ><li>5-6 Heroes: 11 XP</li></ul>",
                                                PL:"<b>Rozdziel punkty doświadczenia między Bohaterów wedle uznania:</b><ul><li>1-2 Bohaterów: 3 PD</li><li>3-4 Bohaterów: 7 PD</li><li>5-6 Bohaterów: 11 PD</li></ul>"
                                            },
                                            {
                                                IT:"<b>Aggiornare il sacchetto dei Tesori:</b> Aggiungere 3 segnalini Tesoro Raro al sacchetto dei Tesori.",
                                                EN:"<b>Update the Treasure bag:</b> Add 3 Rare Treasure tokens to the Treasure bag.",
                                                PL:"<b>Zaktualizuj Woreczek Skarbów:</b> Dodaj 3 żetony Rzadkiego Skarbu do Woreczka Skarbów."
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    IT:"<p>Il capo delle guardie si ferma a una ventina di passi dal vortice sospeso a mezz'aria, nei pressi dell'ingresso ovest della citt&agrave;. &laquo;Eccolo.&raquo; dice con un filo di voce.</p>",
                                                    EN:"<p>The guard leader stops about twenty steps from the vortex suspended in mid-air, near the western entrance to the city. &laquo;There it is.&raquo; he says in a thread of a voice.</p>",
                                                    PL:"<p>Dowódca straży zatrzymuje się jakieś dwadzieścia kroków od wiru zawieszonego w powietrzu, blisko zachodniego wejścia do miasta. &laquo;Oto on.&raquo; mówi ledwie słyszalnym głosem.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Gli Eroi si avviano verso il portale quando il capo delle guardie aggiunge: &laquo;Se non tornate entro tre ore, mander&ograve; i miei uomini a cercarvi. Fate attenzione!&raquo;</p>",
                                                    EN:"<p>The Heroes head toward the portal when the chief guard adds, &laquo;If you don't return within three hours, I'll send my men after you. Be careful!&raquo;</p>",
                                                    PL:"<p>Bohaterowie ruszają w stronę portalu, gdy dowódca straży dodaje: &laquo;Jeśli nie wrócicie w ciągu trzech godzin, wyślę za wami moich ludzi. Uważajcie!&raquo;</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Risucchiati uno a uno dal misterioso portale, gli Eroi viaggiano per qualche secondo, per riaprire poi gli occhi... in un nuovo ricordo?</p>",
                                                    EN:"<p>Sucked one by one into the mysterious portal, the Heroes travel for a few seconds, only to reopen their eyes... to a new memory?</p>",
                                                    PL:"<p>Wciągani jeden po drugim do tajemniczego portalu, Bohaterowie podróżują przez kilka sekund, by potem znów otworzyć oczy... w nowym wspomnieniu?</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='2'></span>.",
                                                EN:"Go to <span class='gotopage' page='2'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='2'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:0,
                                            map:1
                                        }
                                    ],
                                    name:{
                                        IT:"Atto I &dash; Missione B",
                                        EN:"Act I &dash; Mission B",
                                        PL:"Akt I &dash; Misja B"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    IT:"<p>&laquo;Non basta ancora. Mi serve ancora pi&ugrave; entropia...&raquo; una familiare voce da anziano diventa sempre pi&ugrave; acuta, per diventare un fischio.</p>",
                                                    EN:"<p>&laquo;It's still not enough. I need even more entropy...&raquo; a familiar old man's voice becomes increasingly high-pitched, becoming a whistle.</p>",
                                                    PL:"<p>&laquo;Wciąż za mało. Potrzebuję jeszcze więcej entropii...&raquo; znajomy głos starca staje się coraz bardziej przenikliwy, aż zamienia się w gwizd.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Gli Eroi riprendono i sensi. &laquo;Ah!&raquo; esclama il capo delle guardie. &laquo;Stavo per raggiungervi al mercato ma vedo che avete trovato il portale da soli!&raquo; aggiunge con un sorriso sollevato.</p>",
                                                    EN:"<p>The Heroes regain their senses. &laquo;Ah!&raquo; exclaims the guards leader. &laquo;I was about to meet you at the market, but I see you found the portal on your own!&raquo; he adds with a relieved smile.</p>",
                                                    PL:"<p>Bohaterowie odzyskują przytomność. &laquo;Ach!&raquo; wykrzykuje dowódca straży. &laquo;Miałem was spotkać na targu, ale widzę, że sami znaleźliście portal!&raquo; dodaje z ulgą w uśmiechu.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Gli Eroi si guardano tra di loro smarriti mentre il portale si chiude dietro le loro spalle. Il tempo sta andando in frantumi. Non c'&egrave; un attimo da perdere.</p>",
                                                    EN:"<p>The Heroes look at each other in bewilderment as the portal closes behind them. Time is falling apart. There is not a moment to lose.</p>",
                                                    PL:"<p>Bohaterowie patrzą na siebie zdezorientowani, gdy portal zamyka się za ich plecami. Czas się rozsypuje. Nie ma chwili do stracenia.</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"<b>Distribuire i punti esperienza tra gli Eroi come preferiscono:</b><ul><li>1-2 Eroi: 3 PE</li><li>3-4 Eroi: 7 PE</li><li>5-6 Eroi: 11 PE</li></ul>",
                                                EN:"<b>Distribute experience points among the Heroes as they wish:</b><ul><li>1-2 Heroes: 3 XP</li><li>3-4 Heroes: 7 XP</li ><li>5-6 Heroes: 11 XP</li></ul>",
                                                PL:"<b>Rozdziel punkty doświadczenia między Bohaterów wedle uznania:</b><ul><li>1-2 Bohaterów: 3 PD</li><li>3-4 Bohaterów: 7 PD</li><li>5-6 Bohaterów: 11 PD</li></ul>"
                                            },
                                            {
                                                IT:"<b>Aggiornare il sacchetto dei Tesori:</b> Rimuovere 2 segnalini Tesoro Comune e aggiungere 1 segnalino Tesoro Raro.",
                                                EN:"<b>Update the Treasure bag:</b> Remove 2 Common Treasure tokens and add 1 Rare Treasure token.",
                                                PL:"<b>Zaktualizuj Woreczek Skarbów:</b> Usuń 2 żetony Zwykłego Skarbu i dodaj 1 żeton Rzadkiego Skarbu."
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    IT:"<p>La notte successiva l'intera citt&agrave; viene svegliata da un terribile ruggito.</p>",
                                                    EN:"<p>The next night, the entire city is awakened by a terrible roar.</p>",
                                                    PL:"<p>Następnej nocy całe miasto budzi przeraźliwy ryk.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Proviene dal portale, apertosi nuovamente presso l'ingresso ovest della citt&agrave;. Qualcosa di terribile sta attendendo gli Eroi. Non perdono tempo e, con un balzo, si gettano nuovamente nell'ignoto.</p>",
                                                    EN:"<p>It comes from the portal, which had opened again at the western entrance to the city. Something terrible is waiting for the Heroes. They waste no time and, with a leap, throw themselves again into the unknown.</p>",
                                                    PL:"<p>Dobiega z portalu, który znów otworzył się przy zachodnim wejściu do miasta. Coś strasznego czeka na Bohaterów. Nie tracą czasu i jednym skokiem znów rzucają się w nieznane.</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='3'></span>.",
                                                EN:"Go to <span class='gotopage' page='3'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='3'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:0,
                                            map:2
                                        }
                                    ],
                                    name:{
                                        IT:"Atto I &dash; Missione C",
                                        EN:"Act I &dash; Mission C",
                                        PL:"Akt I &dash; Misja C"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    IT:"<p>Un forte fischio rimbomba nelle orecchie. Gli Eroi riaprono gli occhi in un letto della taverna cittadina, ancora immersa nella notte fonda.</p>",
                                                    EN:"<p>A loud whistle rings in their ears. The Heroes wake up in a bed in the town tavern, still deep in the night.</p>",
                                                    PL:"<p>W uszach rozbrzmiewa donośny gwizd. Bohaterowie budzą się w łóżku miejskiej tawerny, wciąż pogrążonej w głębokiej nocy.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Il gruppo si riunisce d'urgenza davanti all'ingresso ovest della citt&agrave;. Ad attenderli c'&egrave; un vecchio sorridente, dalla barba rossa. &laquo;Ecco i famosi Eroi! Posso invitarvi per una partita a dadi?&raquo;</p>",
                                                    EN:"<p>The group urgently gathers in front of the city's west entrance. A smiling old man with a red beard awaits them. &laquo;Here are the famous Heroes! May I invite you for a game of dice?&raquo;</p>",
                                                    PL:"<p>Grupa pilnie zbiera się przed zachodnim wejściem do miasta. Czeka na nich uśmiechnięty starzec z rudą brodą. &laquo;Oto sławni Bohaterowie! Czy mogę zaprosić was na partyjkę w kości?&raquo;</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"<b>Distribuire i punti esperienza tra gli Eroi come preferiscono:</b><ul><li>1-2 Eroi: 13 PE</li><li>3-4 Eroi: 17 PE</li><li>5-6 Eroi: 21 PE</li></ul>",
                                                EN:"<b>Distribute experience points among the Heroes as they wish:</b><ul><li>1-2 Heroes: 13 XP</li><li>3-4 Heroes: 17 XP</li ><li>5-6 Heroes: 21 XP</li></ul>",
                                                PL:"<b>Rozdziel punkty doświadczenia między Bohaterów wedle uznania:</b><ul><li>1-2 Bohaterów: 13 PD</li><li>3-4 Bohaterów: 17 PD</li><li>5-6 Bohaterów: 21 PD</li></ul>"
                                            },
                                            {
                                                IT:"<b>Aggiornare il sacchetto dei Tesori:</b> Rimuovere 3 segnalini Tesoro Comune e aggiungere 2 segnalino Tesoro Epico.",
                                                EN:"<b>Update the Treasure bag:</b> Remove 3 Common Treasure tokens and add 2 Epic Treasure tokens.",
                                                PL:"<b>Zaktualizuj Woreczek Skarbów:</b> Usuń 3 żetony Zwykłego Skarbu i dodaj 2 żetony Epickiego Skarbu."
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    IT:"<p>&laquo;Sei tu il responsabile, maledetto!&raquo; esclama uno degli Eroi. Il vecchio rotea i dadi tra le dita, con un sorriso mite sul viso.</p>",
                                                    EN:"<p>&laquo;You're the one responsible, damn you!&raquo; exclaims one of the Heroes. The old man rolls the dice between his fingers, with a gentle smile.</p>",
                                                    PL:"<p>&laquo;To ty za tym stoisz, przeklęty!&raquo; wykrzykuje jeden z Bohaterów. Starzec obraca kości w palcach, z łagodnym uśmiechem na twarzy.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;Suvvia. So bene che vi state divertendo!&raquo; sussurra tra s&eacute; e s&eacute; il vecchio. Il gruppo di Eroi gli &egrave; addosso in un lampo, ma un nuovo portale oscuro si apre d'un tratto, trascinandoli per l'ennesima volta in un tempo sconosciuto.</p>",
                                                    EN:"<p>&laquo;Come on. I know you're having fun!&raquo; the old man whispers to himself. The group of Heroes is upon him in a flash, but a new dark portal suddenly opens, dragging them once again into an unknown time.</p>",
                                                    PL:"<p>&laquo;No dalej. Dobrze wiem, że świetnie się bawicie!&raquo; szepcze do siebie starzec. Grupa Bohaterów rzuca się na niego w mgnieniu oka, ale nagle otwiera się nowy mroczny portal, wciągając ich po raz kolejny w nieznany czas.</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='4'></span>.",
                                                EN:"Go to <span class='gotopage' page='4'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='4'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:1,
                                            map:0
                                        }
                                    ],
                                    name:{
                                        IT:"Atto II &dash; Missione A",
                                        EN:"Act II &dash; Mission A",
                                        PL:"Akt II &dash; Misja A"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    IT:"<p>Questa volta non c'&egrave; alcun fischio. Solo un lento applauso. &laquo;Ottimo lavoro, Eroi!&raquo; il vecchio dalla barba rossa spunta da un cunicolo, con lo sguardo pieno di orgoglio.</p>",
                                                    EN:"<p>This time, there is no whistle. Just a slow round of applause. &laquo;Good job, Heroes!&raquo; the old man with a red beard emerges from a tunnel, his gaze full of pride.</p>",
                                                    PL:"<p>Tym razem nie ma gwizdu. Tylko powolne oklaski. &laquo;Dobra robota, Bohaterowie!&raquo; starzec z rudą brodą wyłania się z tunelu, ze wzrokiem pełnym dumy.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;Cosa ci sta accadendo? Dove siamo?&raquo; chiede uno degli Eroi piegato sulla sua arma, senza fiato e confuso.</p>",
                                                    EN:"<p>&laquo;What is happening to us? Where are we?&raquo; asks one of the Heroes, bent over his weapon, breathless and confused.</p>",
                                                    PL:"<p>&laquo;Co się z nami dzieje? Gdzie jesteśmy?&raquo; pyta jeden z Bohaterów, wsparty na broni, bez tchu i zdezorientowany.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;Oh! Oh!&raquo; esclama il vecchio, sorridendo ed estraendo una fiala rossa dalla larga manica della sua tunica. &laquo;Bevi questa pozione curativa. Vi racconter&ograve; tutto strada facendo.&raquo;. Quindi, con passo lento, il vecchio rosso si allontana.</p>",
                                                    EN:"<p>&laquo;Oh! Oh!&raquo; exclaims the old man, smiling and taking a red vial from the wide sleeve of his tunic. &laquo;Drink this healing potion. I will tell you all about it on the way.&raquo;. Then, with a slow pace, the old red man walks away.</p>",
                                                    PL:"<p>&laquo;Ho! Ho!&raquo; wykrzykuje starzec, uśmiechając się i wyciągając czerwoną fiolkę z szerokiego rękawa tuniki. &laquo;Wypijcie tę leczniczą miksturę. Opowiem wam wszystko po drodze.&raquo;. Następnie powolnym krokiem stary rudzielec się oddala.</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"<b>Distribuire i punti esperienza tra gli Eroi come preferiscono:</b><ul><li>1-2 Eroi: 8 PE</li><li>3-4 Eroi: 12 PE</li><li>5-6 Eroi: 16 PE</li></ul>",
                                                EN:"<b>Distribute experience points among the Heroes as they wish:</b><ul><li>1-2 Heroes: 8 XP</li><li>3-4 Heroes: 12 XP</li ><li>5-6 Heroes: 16 XP</li></ul>",
                                                PL:"<b>Rozdziel punkty doświadczenia między Bohaterów wedle uznania:</b><ul><li>1-2 Bohaterów: 8 PD</li><li>3-4 Bohaterów: 12 PD</li><li>5-6 Bohaterów: 16 PD</li></ul>"
                                            },
                                            {
                                                IT:"<b>Aggiornare il sacchetto dei Tesori:</b> Rimuovere 3 segnalini Tesoro Comune e aggiungere 2 segnalino Tesoro Epico.",
                                                EN:"<b>Update the Treasure bag:</b> Remove 3 Common Treasure tokens and add 2 Epic Treasure tokens.",
                                                PL:"<b>Zaktualizuj Woreczek Skarbów:</b> Usuń 3 żetony Zwykłego Skarbu i dodaj 2 żetony Epickiego Skarbu."
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    IT:"<p>Il vecchio dalla barba rossa sta mescolando un profumato stufato in un paiolo, allestito nel mezzo di una vallata verdeggiante. &laquo;Abbiamo bisogno del vostro aiuto, Eroi.&raquo; dice, sorseggiando il brodo.</p>",
                                                    EN:"<p>The old man with a red beard is stirring a fragrant stew in a pot set up in the middle of a green valley. &laquo;We need your help, Heroes.&raquo; he says, sipping the broth.</p>",
                                                    PL:"<p>Starzec z rudą brodą miesza aromatyczny gulasz w kotle ustawionym pośrodku zielonej doliny. &laquo;Potrzebujemy waszej pomocy, Bohaterowie.&raquo; mówi, popijając wywar.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Con gesti lenti e precisi, il vecchio riempie un piatto per ogni Eroe. &laquo;Mangiate.&raquo; esorta l'anziano. Quando il cucchiaio sfiora le labbra degli Eroi, un nuovo strano ricordo li rapisce...</p>",
                                                    EN:"<p>With slow, precise gestures, the old man fills a plate for each Hero. &laquo;Eat.&raquo; the old man urges. When the spoon touches the Heroes' lips, a new, strange memory captures them...</p>",
                                                    PL:"<p>Powolnymi, precyzyjnymi ruchami starzec napełnia talerz każdemu Bohaterowi. &laquo;Jedzcie.&raquo; ponagla starzec. Gdy łyżka dotyka warg Bohaterów, porywa ich nowe, dziwne wspomnienie...</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='5'></span>.",
                                                EN:"Go to <span class='gotopage' page='5'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='5'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:1,
                                            map:1
                                        }
                                    ],
                                    name:{
                                        IT:"Atto II &dash; Missione B",
                                        EN:"Act II &dash; Mission B",
                                        PL:"Akt II &dash; Misja B"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    IT:"<p>Gli Eroi gonfiano il petto pieni di orgoglio. Non si sono mai sentiti cos&igrave; vivi! Hanno vinto e salvato il mondo ancora una volta!</p>",
                                                    EN:"<p>The Heroes puff out their chests with pride. They have never felt so alive! They have won and saved the world once again!</p>",
                                                    PL:"<p>Bohaterowie wypinają piersi z dumą. Nigdy nie czuli się tak żywi! Znów zwyciężyli i ocalili świat!</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;&Egrave; di questo che abbiamo bisogno. Di Eroi senza paura.&raquo; il vecchio bisbiglia chino dietro un cumulo di rocce.</p>",
                                                    EN:"<p>&laquo;This is what we need. Heroes without fear.&raquo; the old man whispers, bent over a pile of rocks.</p>",
                                                    PL:"<p>&laquo;Tego właśnie potrzebujemy. Bohaterów bez lęku.&raquo; szepcze starzec, pochylony za stertą kamieni.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Uno degli Eroi sorprende il vecchio alle spalle, ignaro di essere osservato. Con un guizzo ne blocca i polsi e chiede &laquo;Chi sarebbero questi 'noi', maledetto vecchio?&raquo;</p>",
                                                    EN:"<p>One of the Heroes surprises the old man from behind, unaware that he is being watched. With a jump, it locks his wrists and asks &laquo;Who are these 'us', damn old man?&raquo;</p>",
                                                    PL:"<p>Jeden z Bohaterów zachodzi starca od tyłu, nieświadomego, że jest obserwowany. Jednym susem blokuje mu nadgarstki i pyta &laquo;Kim są ci 'my', przeklęty starcze?&raquo;</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"<b>Distribuire i punti esperienza tra gli Eroi come preferiscono:</b><ul><li>1-2 Eroi: 3 PE</li><li>3-4 Eroi: 7 PE</li><li>5-6 Eroi: 11 PE</li></ul>",
                                                EN:"<b>Distribute experience points among the Heroes as they wish:</b><ul><li>1-2 Heroes: 3 XP</li><li>3-4 Heroes: 7 XP</li ><li>5-6 Heroes: 11 XP</li></ul>",
                                                PL:"<b>Rozdziel punkty doświadczenia między Bohaterów wedle uznania:</b><ul><li>1-2 Bohaterów: 3 PD</li><li>3-4 Bohaterów: 7 PD</li><li>5-6 Bohaterów: 11 PD</li></ul>"
                                            },
                                            {
                                                IT:"<b>Aggiornare il sacchetto dei Tesori:</b> Rimuovere 2 segnalini Tesoro Comune, aggiungere 2 segnalino Tesoro Epico e 2 segnalini Tesoro Leggendario.",
                                                EN:"<b>Update the Treasure bag:</b> Remove 2 Common Treasure tokens, add 2 Epic Treasure tokens, and 2 Legendary Treasure tokens.",
                                                PL:"<b>Zaktualizuj Woreczek Skarbów:</b> Usuń 2 żetony Zwykłego Skarbu, dodaj 2 żetony Epickiego Skarbu i 2 żetony Legendarnego Skarbu."
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    IT:"<p>Chiuso nella cella cittadina da diversi giorni, il vecchio dalla barba rossa non ha ancora detto nemmeno una parola. Gli Eroi, nel frattempo, brancolano nel buio.</p>",
                                                    EN:"<p>Locked up in the city jail for several days, the old man with a red beard has not said a single word. The Heroes, meanwhile, are groping in the dark.</p>",
                                                    PL:"<p>Zamknięty w miejskim więzieniu od kilku dni, starzec z rudą brodą nie powiedział ani słowa. Bohaterowie tymczasem błądzą po omacku.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>La citt&agrave; somiglia a quella che conoscono ma ponti, negozi e santuari sono in posizioni differenti da quelle che ricordano.</p>",
                                                    EN:"<p>The city resembles the one they know, but the bridges, shops, and shrines are in different locations than they remember.</p>",
                                                    PL:"<p>Miasto przypomina to, które znają, ale mosty, sklepy i świątynie znajdują się w innych miejscach niż pamiętają.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Un giorno, un ragazzino dai piedi scalzi si avvicina agli Eroi, con un messaggio indirizzato a loro. Gli Eroi srotolano la pergamena e, con loro sorpresa, leggono...</p>",
                                                    EN:"<p>One day, a barefoot boy approaches the Heroes, with a message addressed to them. The Heroes unroll the scroll and, to their surprise, read...</p>",
                                                    PL:"<p>Pewnego dnia bosy chłopiec podchodzi do Bohaterów z wiadomością skierowaną do nich. Bohaterowie rozwijają zwój i ku swemu zaskoczeniu czytają...</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='6'></span>.",
                                                EN:"Go to <span class='gotopage' page='6'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='6'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:1,
                                            map:2
                                        }
                                    ],
                                    name:{
                                        IT:"Atto II &dash; Missione C",
                                        EN:"Act II &dash; Mission C",
                                        PL:"Akt II &dash; Misja C"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    IT:"<p>&laquo;Questa pergamena... Parla di noi.&raquo; dice uno degli Eroi confuso. &laquo;Ma non ricordo nulla di questa avventura... E cosa sono queste tessere e segnalini?&raquo; continua.</p>",
                                                    EN:"<p>&laquo;This scroll... It speaks of us.&raquo; says one of the Heroes confused. &laquo;But I don't remember anything about this adventure... And what are these tiles and tokens?&raquo; it continues.</p>",
                                                    PL:"<p>&laquo;Ten zwój... Mówi o nas.&raquo; mówi zdezorientowany jeden z Bohaterów. &laquo;Ale nie pamiętam nic z tej przygody... I czym są te kafelki i żetony?&raquo; kontynuuje.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;Portiamola al vecchio.&raquo; risponde un compagno. &laquo;Dobbiamo farlo parlare.&raquo;. Il gruppo s'incammina verso la prigione cittadina.</p>",
                                                    EN:"<p>&laquo;Let's take it to the old man.&raquo; replies a companion. &laquo;We have to make him talk.&raquo;. The group heads towards the city prison.</p>",
                                                    PL:"<p>&laquo;Zanieśmy to do starca.&raquo; odpowiada towarzysz. &laquo;Musimy zmusić go, by przemówił.&raquo;. Grupa rusza w stronę miejskiego więzienia.</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"<b>Distribuire i punti esperienza tra gli Eroi come preferiscono:</b><ul><li>1-2 Eroi: 3 PE</li><li>3-4 Eroi: 7 PE</li><li>5-6 Eroi: 11 PE</li></ul>",
                                                EN:"<b>Distribute experience points among the Heroes as they wish:</b><ul><li>1-2 Heroes: 3 XP</li><li>3-4 Heroes: 7 XP</li ><li>5-6 Heroes: 11 XP</li></ul>",
                                                PL:"<b>Rozdziel punkty doświadczenia między Bohaterów wedle uznania:</b><ul><li>1-2 Bohaterów: 3 PD</li><li>3-4 Bohaterów: 7 PD</li><li>5-6 Bohaterów: 11 PD</li></ul>"
                                            },
                                            {
                                                IT:"<b>Aggiornare il sacchetto dei Tesori:</b> Rimuovere 2 segnalini Tesoro Raro e aggiungere 1 segnalino Tesoro Leggendario.",
                                                EN:"<b>Update the Treasure bag:</b> Remove 2 Rare Treasure tokens and add 1 Legendary Treasure token.",
                                                PL:"<b>Zaktualizuj Woreczek Skarbów:</b> Usuń 2 żetony Rzadkiego Skarbu i dodaj 1 żeton Legendarnego Skarbu."
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    IT:"<p>&laquo;&Egrave; accaduto, quindi.&raquo; esclama pensieroso il vecchio. &laquo;Si &egrave; messa in moto.&raquo;</p>",
                                                    EN:"<p>&laquo;It happened, then.&raquo; the old man exclaims thoughtfully. &laquo;It started moving.&raquo;</p>",
                                                    PL:"<p>&laquo;A więc się stało.&raquo; wykrzykuje w zamyśleniu starzec. &laquo;Ruszyła się.&raquo;</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;Di chi parli, vecchio?&raquo; ribatte nervoso uno degli Eroi. &laquo;Siamo stufi dei tuoi misteri!&raquo;</p>",
                                                    EN:"<p>&laquo;Who are you talking about, old man?&raquo; one of the Heroes replies nervously. &laquo;We are tired of your mysteries!&raquo;</p>",
                                                    PL:"<p>&laquo;O kim mówisz, starcze?&raquo; odpowiada nerwowo jeden z Bohaterów. &laquo;Mamy dość twoich zagadek!&raquo;</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;Lo vedrete con i vostri occhi, Eroi!&raquo; un piccolo dardo punge il collo degli Eroi, che cadono in un sonno apparentemente senza fine...</p>",
                                                    EN:"<p>&laquo;You will see it with your own eyes, Heroes!&raquo; a small dart pricks the Heroes' necks, and they fall into a seemingly endless sleep...</p>",
                                                    PL:"<p>&laquo;Zobaczycie to na własne oczy, Bohaterowie!&raquo; mała strzałka kłuje Bohaterów w szyję, a oni zapadają w pozornie nieskończony sen...</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='7'></span>.",
                                                EN:"Go to <span class='gotopage' page='7'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='7'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:2,
                                            map:0
                                        }
                                    ],
                                    name:{
                                        IT:"Atto III &dash; Missione A",
                                        EN:"Act III &dash; Mission A",
                                        PL:"Akt III &dash; Misja A"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    IT:"<p>&laquo;Nulla di tutto questo ha senso, amici.&raquo; sussurra pensieroso uno degli Eroe. &laquo;Sembra che...&raquo;</p>",
                                                    EN:"<p>&laquo;None of this makes sense, friends.&raquo; one of the Heroes whispers thoughtfully. &laquo;It seems that...&raquo;</p>",
                                                    PL:"<p>&laquo;Nic z tego nie ma sensu, przyjaciele.&raquo; szepcze w zamyśleniu jeden z Bohaterów. &laquo;Wygląda na to, że...&raquo;</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;...che il caso stia muovendo il vostro destino.&raquo; con un colpo violento del bastone a terra, il vecchio rosso sveglia gli Eroi.</p>",
                                                    EN:"<p>&laquo;...that chance is moving your destiny.&raquo; with a violent blow of the stick on the ground, the old red man wakes the Heroes.</p>",
                                                    PL:"<p>&laquo;...że przypadek kieruje waszym losem.&raquo; gwałtownym uderzeniem kija o ziemię stary rudzielec budzi Bohaterów.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;Ora che ha mostrato il suo volto, non c'&egrave; tempo da perdere.&raquo; i gesti nell'aria del vecchio formano un cubo di luce. &laquo;Dovete eliminarla.&raquo;</p>",
                                                    EN:"<p>&laquo;Now that she has shown her face, there is no time to waste.&raquo; the old man's gestures in the air form a cube of light. &laquo;You must eliminate her.&raquo;</p>",
                                                    PL:"<p>&laquo;Teraz, gdy pokazała swoją twarz, nie ma czasu do stracenia.&raquo; gesty starca w powietrzu tworzą sześcian światła. &laquo;Musicie ją wyeliminować.&raquo;</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"<b>Distribuire i punti esperienza tra gli Eroi come preferiscono:</b><ul><li>1-2 Eroi: 3 PE</li><li>3-4 Eroi: 7 PE</li><li>5-6 Eroi: 11 PE</li></ul>",
                                                EN:"<b>Distribute experience points among the Heroes as they wish:</b><ul><li>1-2 Heroes: 3 XP</li><li>3-4 Heroes: 7 XP</li ><li>5-6 Heroes: 11 XP</li></ul>",
                                                PL:"<b>Rozdziel punkty doświadczenia między Bohaterów wedle uznania:</b><ul><li>1-2 Bohaterów: 3 PD</li><li>3-4 Bohaterów: 7 PD</li><li>5-6 Bohaterów: 11 PD</li></ul>"
                                            },
                                            {
                                                IT:"<b>Aggiornare il sacchetto dei Tesori:</b> Rimuovere 2 segnalini Tesoro Raro e aggiungere 1 segnalino Tesoro Leggendario.",
                                                EN:"<b>Update the Treasure bag:</b> Remove 2 Rare Treasure tokens and add 1 Legendary Treasure token.",
                                                PL:"<b>Zaktualizuj Woreczek Skarbów:</b> Usuń 2 żetony Rzadkiego Skarbu i dodaj 1 żeton Legendarnego Skarbu."
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    IT:"<p>&laquo;La Casualit&agrave; Massiccia?&raquo; chiede uno degli Eroi, poggiato a una colonna.</p>",
                                                    EN:"<p>&laquo;The Massive Randomness?&raquo; asks one of the Heroes, leaning against a column.</p>",
                                                    PL:"<p>&laquo;Masowa Losowość?&raquo; pyta jeden z Bohaterów, oparty o kolumnę.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;Esattamente. Una creatura di puro caos, che tiene imprigionato questo mondo da secoli.&raquo; risponde il vecchio, dando una boccata a una lunga pipa.</p>",
                                                    EN:"<p>&laquo;Exactly. A creature of pure chaos, holding this world captive for centuries.&raquo; the old man replies, taking a puff on a long pipe.</p>",
                                                    PL:"<p>&laquo;Dokładnie. Istota czystego chaosu, trzymająca ten świat w niewoli od stuleci.&raquo; odpowiada starzec, zaciągając się długą fajką.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;Portaci da lei. &Egrave; arrivato il momento di porre fine al suo maleficio.&raquo; dice l'Eroe, slanciandosi verso di lui.</p>",
                                                    EN:"<p>&laquo;Take us to him. It is time to end his curse.&raquo; says the Hero, rushing toward him.</p>",
                                                    PL:"<p>&laquo;Zaprowadź nas do niej. Nadszedł czas, by położyć kres jej klątwie.&raquo; mówi Bohater, rzucając się w jego stronę.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;Oh, certamente!&raquo; risponde il vecchio. &laquo;Ma vi manca un'ultima avventura!&raquo;. Cosa succede?!</p>",
                                                    EN:"<p>&laquo;Oh, certainly!&raquo; replies the old man. &laquo;But there is one last adventure for you!&raquo;. What's going on?!</p>",
                                                    PL:"<p>&laquo;Ależ oczywiście!&raquo; odpowiada starzec. &laquo;Ale czeka was jeszcze jedna, ostatnia przygoda!&raquo;. Co się dzieje?!</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='8'></span>.",
                                                EN:"Go to <span class='gotopage' page='8'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='8'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:2,
                                            map:1
                                        }
                                    ],
                                    name:{
                                        IT:"Atto III &dash; Missione B",
                                        EN:"Act III &dash; Mission B",
                                        PL:"Akt III &dash; Misja B"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    IT:"<p>Gli Eroi si distribuiscono i punti esperienza tra loro. Riflettono sull'arma pi&ugrave; adeguata. Meglio tirare due dadi arancio o un dado rosso?</p>",
                                                    EN:"<p>The Heroes distribute the experience points among themselves. They think about the most suitable weapon. Is it better to roll two orange dice or one red die?</p>",
                                                    PL:"<p>Bohaterowie rozdzielają między siebie punkty doświadczenia. Zastanawiają się nad najodpowiedniejszą bronią. Lepiej rzucać dwiema pomarańczowymi kośćmi czy jedną czerwoną?</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Gli Eroi non sanno pi&ugrave; chi sono.</p>",
                                                    EN:"<p>The Heroes no longer know who they are.</p>",
                                                    PL:"<p>Bohaterowie nie wiedzą już, kim są.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Incontreranno la Casualit&agrave; Massiccia?</p>",
                                                    EN:"<p>Will they encounter the Massive Randomness?</p>",
                                                    PL:"<p>Czy spotkają Masową Losowość?</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"<b>Distribuire i punti esperienza tra gli Eroi come preferiscono:</b><ul><li>1-2 Eroi: 3 PE</li><li>3-4 Eroi: 7 PE</li><li>5-6 Eroi: 11 PE</li></ul>",
                                                EN:"<b>Distribute experience points among the Heroes as they wish:</b><ul><li>1-2 Heroes: 3 XP</li><li>3-4 Heroes: 7 XP</li ><li>5-6 Heroes: 11 XP</li></ul>",
                                                PL:"<b>Rozdziel punkty doświadczenia między Bohaterów wedle uznania:</b><ul><li>1-2 Bohaterów: 3 PD</li><li>3-4 Bohaterów: 7 PD</li><li>5-6 Bohaterów: 11 PD</li></ul>"
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    IT:"<p>&laquo;Fate un bel respiro, Giocatori.&raquo; vi sussurra il vecchio. &laquo;Se il mio rituale ha avuto successo, state per incontrare la Casualit&agrave; Massiccia.&raquo;</p>",
                                                    EN:"<p>&laquo;Take a deep breath, Players.&raquo; the old man whispers to you. &laquo;If my ritual was successful, you are about to meet the Massive Randomness.&raquo;</p>",
                                                    PL:"<p>&laquo;Weźcie głęboki oddech, Gracze.&raquo; szepcze wam starzec. &laquo;Jeśli mój rytuał się powiódł, za chwilę spotkacie Masową Losowość.&raquo;</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>&laquo;Ma potrei sbagliarmi! Ormai ho una certa et&agrave;!&raquo; continua sghignazzando. &laquo;Spero comunque di rivedervi.&raquo; sussurra ancora. &laquo;E non dimenticate di portare la vostra voglia di giocare con voi!&raquo;.</p>",
                                                    EN:"<p>&laquo;But I could be wrong! I'm getting on in years!&raquo; he says, snickering. &laquo;I hope to see you again, though.&raquo; he whispers again. &laquo;And don't forget to bring your desire to play with you!&raquo;.</p>",
                                                    PL:"<p>&laquo;Ale mogę się mylić! Nie jestem już najmłodszy!&raquo; mówi, chichocząc. &laquo;Mam jednak nadzieję znów was zobaczyć.&raquo; szepcze ponownie. &laquo;I nie zapomnijcie zabrać ze sobą ochoty do gry!&raquo;.</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='9'></span>.",
                                                EN:"Go to <span class='gotopage' page='9'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='9'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:2,
                                            map:2
                                        }
                                    ],
                                    name:{
                                        IT:"Atto III &dash; Missione C",
                                        EN:"Act III &dash; Mission C",
                                        PL:"Akt III &dash; Misja C"
                                    },
                                    progression:{
                                        ending:[
                                            [
                                                {
                                                    IT:"<p>Il vecchio rosso si dissolve nel nulla, dimenticato da tutti. Lo ha fatto con un grido? Lo ha fatto in silenzio? Nessuno lo sa veramente.</p>",
                                                    EN:"<p>The red old man dissolves into nothingness, forgotten by all. Did he do it with a scream? Did he do it in silence? No one knows.</p>",
                                                    PL:"<p>Stary rudzielec rozpływa się w nicości, zapomniany przez wszystkich. Czy zrobił to z krzykiem? Czy w ciszy? Nikt nie wie.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Il caos continua a osservarvi da dietro l'oscuro portale, sfidandovi con presunzione. Ma voi lo affrontate ogni giorno. E lo affronterete ancora e ancora. Un brivido di orgoglio vi attraversa la schiena.</p>",
                                                    EN:"<p>Chaos continues to watch from behind the dark portal, challenging you with presumption. But you face it every day. And you will face it again and again. A shiver of pride runs down your spine.</p>",
                                                    PL:"<p>Chaos wciąż obserwuje was zza mrocznego portalu, wyzywając was z zuchwałością. Ale stawiacie mu czoła każdego dnia. I będziecie stawiać mu czoła raz za razem. Dreszcz dumy przebiega wam po plecach.</p>"
                                                }
                                            ],[
                                                {
                                                    IT:"<p>Avete vinto!</p>",
                                                    EN:"<p>You win!</p>",
                                                    PL:"<p>Wygraliście!</p>"
                                                }
                                            ]
                                        ]
                                    }
                                }
                            ]
                        }
                    ]
                }
            ]
        },{
            id:"campaign",
            needs:[ ],
            provides:[ "campaign-mini" ],
            label:{
                EN:"Generates a mini-campaign with boss battle at the end",
                PL:"Generuje mini-kampanię z walką z bossem na końcu"
            },
            content:[
                {
                    type:"campaignBossFightModels",
                    data:[
                        {
                            label:{
                                EN:"Boss fights at the end of the campaign.",
                                PL:"Walki z bossami na końcu kampanii."
                            },
                            words:[
                                [
                                    "ending",
                                    "final",
                                    "edge"
                                ],[
                                    "end",
                                    "close",
                                    "cut"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:2, map:2 }
                                    ],
                                    flags:[
                                        { bossFight:"yes" }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    type:"campaignModels",
                    data:[
                        {
                            type:"mini",
                            label:{
                                EN:"4-quests linear campaign",
                                PL:"Liniowa kampania 4-misyjna"
                            },
                            campaignMode:{
                                EN:"{label.miniCampaignMode}"
                            },
                            explanationKeys:[ "miniCampaignExplanation", "campaignExplanation" ],
                            summaryKeys:[ "miniCampaignSummary", "campaignSummary" ],
                            story:[
                                [
                                    {
                                        IT:"Un gruppo di ragazzi sghignazza attorno a un fuoco, che brilla vivace nella radura. ",
                                        EN:"A group of boys snicker around a fire, which glows brightly in the clearing. ",
                                        PL:"Grupka chłopców chichocze wokół ogniska, które żywo płonie na polanie. "
                                    }
                                ],[
                                    {
                                        IT:"Un pellegrino affaticato trova posto su roccia poco distante. ",
                                        EN:"A weary pilgrim finds a place on a nearby rock. ",
                                        PL:"Zmęczony pielgrzym znajduje miejsce na pobliskiej skale. "
                                    }
                                ],[
                                    {
                                        IT:"Dal cappuccio appare il viso sorridente di un vecchio dalla barba rossa. ",
                                        EN:"From behind the hood appears the smiling face of an old man with a red beard. ",
                                        PL:"Spod kaptura wyłania się uśmiechnięta twarz starca z rudą brodą. "
                                    }
                                ],[
                                    {
                                        IT:"D'improvviso cala il silenzio...",
                                        EN:"Suddenly silence falls...",
                                        PL:"Nagle zapada cisza..."
                                    }
                                ]
                            ],
                            introduction:[
                                [
                                    {
                                        EN:"<p>\"Who are you?\" asks the shyest of the young men with a trembling voice.</p>",
                                        IT:"<p>\"Chi sei?\" chiede con voce tremante il pi&ugrave; timido dei giovani.</p>",
                                        PL:"<p>\"Kim jesteś?\" pyta drżącym głosem najnieśmielszy z młodzieńców.</p>"
                                    }
                                ],[
                                    {
                                        EN:"<p>The old man, with a gentle smile, replies: \"Oh, I'm just a traveler with a few too many ailments!\". Then, grinning and becoming gloomy, he adds: \"I am a Collector of Stories. Stories of brave Heroes who live every day one step away from death!\"</p>",
                                        IT:"<p>Il vecchio, con un sorriso mite, risponde: \"Oh, sono solo un viandante con qualche acciacco di troppo!\". Poi, ghignando e facendosi cupo, aggiunge: \"Sono un Collezionista di Storie. Storie di Eroi coraggiosi che vivono ogni giorno ad un passo dalla morte!\"</p>",
                                        PL:"<p>Starzec z łagodnym uśmiechem odpowiada: \"Ech, jestem tylko wędrowcem z kilkoma dolegliwościami za dużo!\". Potem, uśmiechając się szyderczo i posępniejąc, dodaje: \"Jestem Kolekcjonerem Opowieści. Opowieści o dzielnych Bohaterach, którzy każdego dnia żyją o krok od śmierci!\"</p>"
                                    }
                                ],[
                                    {
                                        EN:"<p>\"Re... really?\" A young girl raises her hand to her mouth, wide open with enthusiasm. \"Come on, old man. Let's hear one!\" says the most robust and skeptical of the group, jumping to his feet.</p>",
                                        IT:"<p>\"Da... davvero?\" Una ragazzina porta la mano alla bocca spalancata dall'entusiasmo. \"Avanti, vecchio. Sentiamone una!\" dice balzando in piedi il pi&ugrave; robusto e scettico del gruppo.</p>",
                                        PL:"<p>\"Na... naprawdę?\" Dziewczynka podnosi dłoń do ust otwartych szeroko z zachwytu. \"No dalej, starcze. Posłuchajmy którejś!\" mówi, zrywając się na nogi najsilniejszy i najbardziej sceptyczny z grupy.</p>"
                                    }
                                ],[
                                    {
                                        EN:"<p>The old man taps his stick on the ground once, clears his throat and begins his story... <i>(Go to <span class='gotopage' page='1'></span>)</i></p>",
                                        IT:"<p>Il vecchio batte il bastone per terra una volta, schiarisce la voce e comincia il suo racconto... <i>(Andare a <span class='gotopage' page='1'></span>)</i></p>",
                                        PL:"<p>Starzec raz uderza kijem o ziemię, chrząka i zaczyna swoją opowieść... <i>(Przejdź do <span class='gotopage' page='1'></span>)</i></p>"
                                    }
                                ]
                            ],
                            achievementsCondition:{
                                IT:"<p>La prima volta che i giocatori perdono la stessa missione due volte di seguito, guadagnano 1 segnalino Latore di Vita. Inizia ogni missione successiva con un segnalino Latore di Vita extra fino alla fine della campagna. Questo obiettivo pu&ograve; essere raggiunto in qualsiasi momento, anche al di fuori della fase citt&agrave;.</p>",
                                EN:"<p>The first time players lose the same quest twice in a row, they gain 1 Lifebringer token. Start each subsequent Quest with an extra Lifebringer token until the end of the Campaign. This Achievement may be accomplished at any moment, even out the Town Phase.</p>",
                                PL:"<p>Za pierwszym razem, gdy gracze przegrają tę samą misję dwa razy z rzędu, zdobywają 1 żeton Dawcy Życia. Rozpoczynaj każdą kolejną Misję z dodatkowym żetonem Dawcy Życia aż do końca Kampanii. To Osiągnięcie można zdobyć w dowolnym momencie, nawet poza Fazą Miasta.</p>"
                            },
                            achievements:[],
                            treasureBag:{
                                EN:"{label.miniCampaignTreasureBagDescription}"
                            },
                            questPhase:{
                                EN:"{label.campaignQuestPhaseDescription}"
                            },
                            pages:[
                                {
                                    type:"cover",
                                    name:{
                                        IT:"Copertina",
                                        EN:"Cover",
                                        PL:"Okładka"
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:0,
                                            map:0
                                        },{
                                            act:0,
                                            map:1
                                        }
                                    ],
                                    name:{
                                        IT:"Missione A",
                                        EN:"Mission A",
                                        PL:"Misja A"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    EN:"<p>The robust boy, who had listened to the whole story standing, breaks the silence left by the old man by whispering \"And... and then?\".</p>",
                                                    IT:"<p>Il ragazzo robusto, che aveva ascoltato tutta la storia all'impiedi, spezza il silenzio lasciato dal vecchio bisbigliando \"E... e poi?\".</p>",
                                                    PL:"<p>Silny chłopiec, który wysłuchał całej opowieści na stojąco, przerywa ciszę pozostawioną przez starca, szepcząc \"I... i co dalej?\".</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>The old man had left the story hanging, his mouth open and his gaze vacant. \"And then...\" he continues, thoughtfully. Then, he bursts into laughter.</p>",
                                                    IT:"<p>Il vecchio aveva lasciato la storia sospesa, rimanendo con la bocca aperta e lo sguardo nel vuoto. \"E poi...\" prosegue, pensieroso. Poi scoppia in una risata.</p>",
                                                    PL:"<p>Starzec pozostawił opowieść zawieszoną, z otwartymi ustami i pustym spojrzeniem. \"I wtedy...\" kontynuuje w zamyśleniu. Potem wybucha śmiechem.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>\"I don't remember how it went on!\" The old man bursts into laughter. His hoarse laugh is soon joined by the higher-pitched one of the shy boy.</p>",
                                                    IT:"<p>\"Non ricordo pi&ugrave; come andava avanti!\" Il vecchio scoppia in una risata. Alla sua, rauca, si aggiunge poco dopo quella pi&ugrave; acuta del ragazzo timido.</p>",
                                                    PL:"<p>\"Nie pamiętam już, jak było dalej!\" Starzec wybucha śmiechem. Do jego ochrypłego śmiechu wkrótce dołącza wyższy śmiech nieśmiałego chłopca.</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"<b>Distribuire i punti esperienza tra gli Eroi come preferiscono:</b><ul><li>1-2 Eroi: 3 PE</li><li>3-4 Eroi: 7 PE</li><li>5-6 Eroi: 11 PE</li></ul>",
                                                EN:"<b>Distribute experience points among the Heroes as they wish:</b><ul><li>1-2 Heroes: 3 XP</li><li>3-4 Heroes: 7 XP</li ><li>5-6 Heroes: 11 XP</li></ul>",
                                                PL:"<b>Rozdziel punkty doświadczenia między Bohaterów wedle uznania:</b><ul><li>1-2 Bohaterów: 3 PD</li><li>3-4 Bohaterów: 7 PD</li><li>5-6 Bohaterów: 11 PD</li></ul>"
                                            },
                                            {
                                                IT:"<b>Aggiornare il sacchetto dei Tesori:</b> Rimuovere 5 segnalini Tesoro Comune e aggiungere 1 segnalino Tesoro Raro e 2 segnalini Tesoro Epico al sacchetto dei Tesori.",
                                                EN:"<b>Update the Treasure bag:</b> Remove 5 Common Treasure tokens and add 1 Rare Treasure token and 2 Epic Treasure tokens to the Treasure bag.",
                                                PL:"<b>Zaktualizuj Woreczek Skarbów:</b> Usuń 5 żetonów Zwykłego Skarbu i dodaj do Woreczka Skarbów 1 żeton Rzadkiego Skarbu i 2 żetony Epickiego Skarbu."
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    EN:"<p>\"That was a good story, mister Red,\" the little girl chirps. \"But... it wasn't that scary,\" she concludes, disappointed.</p>",
                                                    IT:"<p>\"E' stata una bella storia, signore Rosso.\" cinguetta la ragazzina. \"Ma... non faceva tanto paura\" conclude deulsa.</p>",
                                                    PL:"<p>\"To była dobra opowieść, panie Rudy,\" szczebiocze dziewczynka. \"Ale... nie była taka straszna,\" kończy zawiedziona.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>\"That's... true, old man!\" the robust boy adds hesitantly. \"Tell us a grown-up story!\"</p>",
                                                    IT:"<p>\"E'... vero, vecchio!\" rincara titubante il ragazzo robusto. \"Raccontaci una storia da grandi!\"</p>",
                                                    PL:"<p>\"To... prawda, starcze!\" dodaje z wahaniem silny chłopiec. \"Opowiedz nam historię dla dorosłych!\"</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>\"You guys are tough, huh?\" the old man's face braces for the challenge. \"So... listen to this!\"</p>",
                                                    IT:"<p>\"Siete tipi tosti, uh?\" il viso del vecchio si prepara alla sfida. \"Allora... sentite questa!\"</p>",
                                                    PL:"<p>\"Twardzi z was ludzie, co?\" twarz starca szykuje się na wyzwanie. \"A więc... posłuchajcie tej!\"</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='2'></span>.",
                                                EN:"Go to <span class='gotopage' page='2'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='2'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:0,
                                            map:2
                                        },{
                                            act:1,
                                            map:0
                                        }
                                    ],
                                    name:{
                                        IT:"Missione B",
                                        EN:"Mission B",
                                        PL:"Misja B"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    EN:"<p>The old man sinks back into the silence of his thoughts, amid the worried looks of the boys.</p>",
                                                    IT:"<p>Il vecchio sprofonda di nuovo nel silenzio dei suoi pensieri, tra gli sguardi preoccupati dei ragazzi.</p>",
                                                    PL:"<p>Starzec znów pogrąża się w ciszy swoich myśli, wśród zatroskanych spojrzeń chłopców.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>Just when the group's hopes were about to vanish, with a broken voice, the old man continues: \"A few days later, the Heroes received a mysterious letter... and nothing more was heard of them.\"</p>",
                                                    IT:"<p>Proprio quando le speranze del gruppo stavano per svanire, con voce rotta, l'anziano prosegue: \"Qualche giorno dopo, gli Eroi ricevettero una lettera misteriosa... e di loro non se ne seppe pi&ugrave; nulla.\"</p>",
                                                    PL:"<p>Właśnie gdy nadzieje grupy miały zgasnąć, załamanym głosem starzec kontynuuje: \"Kilka dni później Bohaterowie otrzymali tajemniczy list... i słuch o nich zaginął.\"</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>\"Are they... dead?!\" asks the shy boy. The old man responds by shrugging his shoulders.</p>",
                                                    IT:"<p>\"Sono... morti?!\" Chiede il ragazzo timido. Il vecchio risponde stringendo le spalle.</p>",
                                                    PL:"<p>\"Czy oni... nie żyją?!\" pyta nieśmiały chłopiec. Starzec odpowiada wzruszeniem ramion.</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"<b>Distribuire i punti esperienza tra gli Eroi come preferiscono:</b><ul><li>1-2 Eroi: 3 PE</li><li>3-4 Eroi: 7 PE</li><li>5-6 Eroi: 11 PE</li></ul>",
                                                EN:"<b>Distribute experience points among the Heroes as they wish:</b><ul><li>1-2 Heroes: 3 XP</li><li>3-4 Heroes: 7 XP</li ><li>5-6 Heroes: 11 XP</li></ul>",
                                                PL:"<b>Rozdziel punkty doświadczenia między Bohaterów wedle uznania:</b><ul><li>1-2 Bohaterów: 3 PD</li><li>3-4 Bohaterów: 7 PD</li><li>5-6 Bohaterów: 11 PD</li></ul>"
                                            },
                                            {
                                                IT:"<b>Aggiornare il sacchetto dei Tesori:</b> Rimuovere 5 segnalini Tesoro Comune e aggiungere 4 segnalini Tesoro Epico e 2 segnalini Tesoro Leggendario al sacchetto dei Tesori.",
                                                EN:"<b>Update the Treasure bag:</b> Remove 5 Common Treasure tokens and add 4 Epic Treasure tokens and 2 Legendary Treasure tokens to the Treasure bag.",
                                                PL:"<b>Zaktualizuj Woreczek Skarbów:</b> Usuń 5 żetonów Zwykłego Skarbu i dodaj do Woreczka Skarbów 4 żetony Epickiego Skarbu i 2 żetony Legendarnego Skarbu."
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    EN:"<p>A disheveled boy, clenching his fists, jumps up and growls: \"The old man is making it all up!\" His voice echoes through the valley and then disappears into the distance.</p>",
                                                    IT:"<p>Un ragazzo spettinato, stringendo i pugni, si alza di scatto ringhiando: \"Il vecchio si sta inventando tutto!\". La sua voce rimbomba per la valle per poi sparire lontano.</p>",
                                                    PL:"<p>Rozczochrany chłopiec, zaciskając pięści, zrywa się i warczy: \"Starzec wszystko zmyśla!\". Jego głos niesie się echem po dolinie, a potem znika w oddali.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>The old man, surprised, opens his eyes wide and almost falls off the rock where he was sitting. A handful of small, silent eyes now scrutinize the disheveled boy.</p>",
                                                    IT:"<p>Il vecchio, sorpreso, strabuzza gli occhi e per poco non cade dalla roccia sulla quale sedeva. Una manciata di piccoli occhi silenziosi ora squadrano il piccolo scapigliato.</p>",
                                                    PL:"<p>Zaskoczony starzec szeroko otwiera oczy i o mało nie spada ze skały, na której siedział. Garstka małych, milczących oczu przygląda się teraz rozczochranemu chłopcu.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>\"Listen!\" he exclaims, growling again. \"I'll tell you a story!\"</p>",
                                                    IT:"<p>\"Sentite!\" esclama, ringhiando ancora. \"Ve ne racconto una io!\"</p>",
                                                    PL:"<p>\"Słuchajcie!\" wykrzykuje, znów warcząc. \"Ja wam opowiem historię!\"</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='3'></span>.",
                                                EN:"Go to <span class='gotopage' page='3'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='3'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:1,
                                            map:1
                                        },
                                        {
                                            act:1,
                                            map:2
                                        }
                                    ],
                                    name:{
                                        IT:"Missione C",
                                        EN:"Mission C",
                                        PL:"Misja C"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    EN:"<p>The old redhead's eyes shone like stars. \"And... and then what happens?\" he stammers to the young storyteller.</p>",
                                                    IT:"<p>Gli occhi del vecchio rosso brillavano come stelle. \"E... e poi cosa succede?\" balbetta al giovane cantastorie.</p>",
                                                    PL:"<p>Oczy starego rudzielca lśniły jak gwiazdy. \"I... i co dalej się dzieje?\" jąka do młodego gawędziarza.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>\"And then...\" the boy's fists tighten even more. \"And then they go home, to their family!\"</p>",
                                                    IT:"<p>\"E poi...\" i pugni del ragazzo si fanno ancora pi&ugrave; stretti. \"E poi tornano a casa, dalla loro famiglia!\"</p>",
                                                    PL:"<p>\"I wtedy...\" pięści chłopca zaciskają się jeszcze mocniej. \"I wtedy wracają do domu, do swojej rodziny!\"</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>A tear runs down his too-young face.</p>",
                                                    IT:"<p>Una lacrima solca il suo viso troppo giovane.</p>",
                                                    PL:"<p>Łza spływa po jego zbyt młodej twarzy.</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"<b>Distribuire i punti esperienza tra gli Eroi come preferiscono:</b><ul><li>1-2 Eroi: 3 PE</li><li>3-4 Eroi: 7 PE</li><li>5-6 Eroi: 11 PE</li></ul>",
                                                EN:"<b>Distribute experience points among the Heroes as they wish:</b><ul><li>1-2 Heroes: 3 XP</li><li>3-4 Heroes: 7 XP</li ><li>5-6 Heroes: 11 XP</li></ul>",
                                                PL:"<b>Rozdziel punkty doświadczenia między Bohaterów wedle uznania:</b><ul><li>1-2 Bohaterów: 3 PD</li><li>3-4 Bohaterów: 7 PD</li><li>5-6 Bohaterów: 11 PD</li></ul>"
                                            },
                                            {
                                                IT:"<b>Aggiornare il sacchetto dei Tesori:</b> Rimuovere 2 segnalini Tesoro Raro e aggiungere 1 segnalini Tesoro Leggendario al sacchetto dei Tesori.",
                                                EN:"<b>Update the Treasure bag:</b> Remove 2 Rare Treasure tokens and 1 Legendary Treasure tokens to the Treasure bag.",
                                                PL:"<b>Zaktualizuj Woreczek Skarbów:</b> Usuń 2 żetony Rzadkiego Skarbu i dodaj do Woreczka Skarbów 1 żeton Legendarnego Skarbu."
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    EN:"<p>\"Maybe it's getting late, my boys! You should go home!\" The old man's bones tense like a bow and, after a while, he is standing again, amid the murmurs of his young audience.</p>",
                                                    IT:"<p>\"Forse si &egrave; fatto tardi, ragazzi miei! Dovreste tornare a casa!\" Le ossa del vecchio si tendono come un arco e, dopo un po', &egrave; nuovamente in piedi, tra i brusii del suo giovane pubblico.</p>",
                                                    PL:"<p>\"Chyba robi się późno, moi chłopcy! Powinniście wracać do domu!\" Kości starca napinają się jak łuk i po chwili znów stoi na nogach, wśród szmerów swojej młodej widowni.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>\"Before you go, I would like to hear one last story.\" The little girl stops the old man, tugging gently at his hood.</p>",
                                                    IT:"<p>\"Prima che tu vada, vorrei sentire un'ultima storia.\" La ragazzina ferma l'anziano, tirandolo dolcemente per il cappuccio.</p>",
                                                    PL:"<p>\"Zanim odejdziesz, chciałabym usłyszeć jeszcze jedną historię.\" Dziewczynka zatrzymuje starca, delikatnie pociągając go za kaptur.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>\"A story that ends well.\" She continues. The red old man smiles again, sits down on his stone and clears his throat one last time...</p>",
                                                    IT:"<p>\"Una storia che finisce bene.\" Continua. Il vecchio rosso torna a sorridere, si siede sulla sua pietra e si schiarisce la voce un'ultima volta...</p>",
                                                    PL:"<p>\"Historię, która dobrze się kończy.\" Kontynuuje. Stary rudzielec znów się uśmiecha, siada na swoim kamieniu i po raz ostatni chrząka...</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='4'></span>.",
                                                EN:"Go to <span class='gotopage' page='4'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='4'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:2,
                                            map:0
                                        },
                                        {
                                            act:2,
                                            map:1
                                        }
                                    ],
                                    name:{
                                        IT:"Missione D",
                                        EN:"Mission D",
                                        PL:"Misja D"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    EN:"<p>The old redhead takes a last look at his small, still stunned audience, gets back to his feet and, after an elegant and tired bow, walks away without adding anything.</p>",
                                                    IT:"<p>Il vecchio rosso getta un'ultima occhiata alla sua piccola platea ancora attonita, si rimette in piedi e, dopo un elegante ed affaticato inchino, si allontana senza aggiungere nulla.</p>",
                                                    PL:"<p>Stary rudzielec rzuca ostatnie spojrzenie na swoją małą, wciąż osłupiałą widownię, wstaje i po eleganckim, zmęczonym ukłonie oddala się, nie dodając nic więcej.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>The boys never saw that strange old man again. And the years passed in a flash.</p>",
                                                    IT:"<p>I ragazzi non videro mai pi&ugrave; quello strano vecchio. E gli anni passarono in un lampo.</p>",
                                                    PL:"<p>Chłopcy nigdy więcej nie zobaczyli tego dziwnego starca. A lata minęły w mgnieniu oka.</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"<b>Distribuire i punti esperienza tra gli Eroi come preferiscono:</b><ul><li>1-2 Eroi: 3 PE</li><li>3-4 Eroi: 7 PE</li><li>5-6 Eroi: 11 PE</li></ul>",
                                                EN:"<b>Distribute experience points among the Heroes as they wish:</b><ul><li>1-2 Heroes: 3 XP</li><li>3-4 Heroes: 7 XP</li ><li>5-6 Heroes: 11 XP</li></ul>",
                                                PL:"<b>Rozdziel punkty doświadczenia między Bohaterów wedle uznania:</b><ul><li>1-2 Bohaterów: 3 PD</li><li>3-4 Bohaterów: 7 PD</li><li>5-6 Bohaterów: 11 PD</li></ul>"
                                            },
                                            {
                                                IT:"<b>Aggiornare il sacchetto dei Tesori:</b> Rimuovere 2 segnalini Tesoro Raro e aggiungere 1 segnalini Tesoro Leggendario al sacchetto dei Tesori.",
                                                EN:"<b>Update the Treasure bag:</b> Remove 2 Rare Treasure tokens and 1 Legendary Treasure tokens to the Treasure bag.",
                                                PL:"<b>Zaktualizuj Woreczek Skarbów:</b> Usuń 2 żetony Rzadkiego Skarbu i dodaj do Woreczka Skarbów 1 żeton Legendarnego Skarbu."
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    EN:"<p>After checking his bag one last time, a Hero huffs. He glances at his companions from behind a tuft of disheveled hair. \"Are we ready?\" he asks impatiently.</p>",
                                                    IT:"<p>Dopo aver controllato un'ultima volta la borsa, un Eroe sbuffa. Getta uno sguardo ai compagni, da dietro un cuffo spettinato. \"Siamo pronti?\" chiede impaziente.</p>",
                                                    PL:"<p>Po ostatnim sprawdzeniu torby Bohater prycha. Zerka na towarzyszy zza kosmyka rozczochranych włosów. \"Gotowi?\" pyta niecierpliwie.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>\"Ready.\" the Heroine confirms, tugging hard on a strap. \"It's time to end this once and for all.\"</p>",
                                                    IT:"<p>\"Pronti.\" conferma l'Eroina, tirando una cinghia con forza. \"E' il momento di farla finita una volta per tutte.\"</p>",
                                                    PL:"<p>\"Gotowi.\" potwierdza Bohaterka, mocno pociągając za pasek. \"Czas skończyć z tym raz na zawsze.\"</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>The rest of the group nods in response.</p>",
                                                    IT:"<p>Il resto del gruppo risponde con un cenno del capo.</p>",
                                                    PL:"<p>Reszta grupy odpowiada skinieniem głowy.</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='5'></span>.",
                                                EN:"Go to <span class='gotopage' page='5'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='5'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            act:2,
                                            map:2
                                        }
                                    ],
                                    name:{
                                        IT:"Missione E",
                                        EN:"Mission E",
                                        PL:"Misja E"
                                    },
                                    progression:{
                                        ending:[
                                            [
                                                {
                                                    IT:"<p>Qualche giorno dopo, gli Eroi ricevettero una lettera misteriosa.</p>",
                                                    EN:"<p>A few days later, the Heroes received a mysterious letter.</p>",
                                                    PL:"<p>Kilka dni później Bohaterowie otrzymali tajemniczy list.</p>"
                                                }
                                            ],
                                            [
                                                {
                                                    IT:"<p>Era successo qualcosa di grave alla capitale? Il mondo era ancora una volta in pericolo? Le loro famiglie, preoccupate, chiedevano di loro?</p>",
                                                    EN:"<p>Had something serious happened to the capital? Was the world in danger once again? Were their worried families asking about them?</p>",
                                                    PL:"<p>Czy coś poważnego przydarzyło się stolicy? Czy świat znów był w niebezpieczeństwie? Czy ich zatroskane rodziny o nich pytały?</p>"
                                                }
                                            ],
                                            [
                                                {
                                                    IT:"<p>Nessuno lo sa con certezza. Di loro non se ne seppe pi&ugrave; nulla.</p>",
                                                    EN:"<p>No one knows for sure. They were never heard from again.</p>",
                                                    PL:"<p>Nikt nie wie na pewno. Słuch o nich zaginął.</p>"
                                                }
                                            ],
                                            [
                                                {
                                                    IT:"<p>Avete vinto!</p>",
                                                    EN:"<p>You win!</p>",
                                                    PL:"<p>Wygraliście!</p>"
                                                }
                                            ]
                                        ]
                                    }
                                }
                            ]
                        }
                    ]
                }
            ]
        },{
            id:"campaign",
            needs:[ ],
            provides:[ "campaign-2shots" ],
            label:{
                EN:"Generates a 2-shot campaign with boss battle at the end",
                PL:"Generuje kampanię 2-shot z walką z bossem na końcu"
            },
            content:[
                {
                    type:"campaignBossFightModels",
                    data:[
                        {
                            label:{
                                EN:"Boss fights at the end of the campaign.",
                                PL:"Walki z bossami na końcu kampanii."
                            },
                            words:[
                                [
                                    "ending",
                                    "final",
                                    "edge"
                                ],[
                                    "end",
                                    "close",
                                    "cut"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:2, map:0 },
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { bossFight:"yes" }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"Boss fights at the end of all acts.",
                                PL:"Walki z bossami na końcu wszystkich aktów."
                            },
                            words:[
                                [
                                    "grinding",
                                    "double",
                                    "mirroring"
                                ],[
                                    "grinder",
                                    "dual",
                                    "mirror"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:0 },
                                        { act:0, map:1 },
                                        { act:0, map:2 },
                                        { act:1, map:0 },
                                        { act:1, map:1 },
                                        { act:1, map:2 },
                                        { act:2, map:0 },
                                        { act:2, map:1 }
                                    ],
                                    flags:[
                                        { bossFight:"yes" }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    type:"campaignMapModels",
                    data:[
                        {
                            label:{
                                EN:"Normal-sized maps.",
                                PL:"Mapy normalnej wielkości."
                            },
                            words:[
                                [
                                    "plain",
                                    "old",
                                    "flat"
                                ],[
                                    "cross",
                                    "even",
                                    "cast"
                                ]
                            ],
                            
                            models:[]
                        },{
                            label:{
                                EN:"Larger mid-maps.",
                                PL:"Większe mapy środkowe."
                            },
                            words:[
                                [
                                    "chrono",
                                    "time",
                                    "point"
                                ],[
                                    "sand",
                                    "pass",
                                    "grow"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0,map:2 },
                                        { act:1, map:0 },
                                        { act:1, map:1 },
                                        { act:1, map:2 }
                                    ],
                                    flags:[
                                        { mapSize:"large" }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"Start end map.",
                                PL:"Duże mapy na starcie i końcu."
                            },
                            words:[
                                [
                                    "ascent",
                                    "raise",
                                    "climax"
                                ],[
                                    "lift",
                                    "climb",
                                    "rise"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:2, map:1 },
                                        { act:2, map:2 }
                                    ],
                                    flags:[
                                        { mapSize:"large" }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    type:"campaignModels",
                    data:[
                        {
                            type:"2shots",
                            label:{
                                EN:"2-shot linear campaign",
                                PL:"Liniowa kampania 2-shot"
                            },
                            campaignMode:{
                                EN:"{label.shots2CampaignMode}"
                            },
                            explanationKeys:[ "explanation" ],
                            summaryKeys:[ "campaignSummary" ],
                            story:[
                                [
                                    {
                                        IT:"Una mano anziana dalla stretta inaspettatamente salda si avvinghia al polso. ",
                                        EN:"An elderly hand with an unexpectedly firm grip wraps around your wrist. ",
                                        PL:"Starcza dłoń o nieoczekiwanie mocnym uchwycie zaciska się na twoim nadgarstku. "
                                    }
                                ],[
                                    {
                                        IT:"\"Presto, non abbiamo tempo da perdere!\" ",
                                        EN:"\"Hurry up, we don't have time to waste!\" ",
                                        PL:"\"Szybko, nie mamy czasu do stracenia!\" "
                                    }
                                ],[
                                    {
                                        IT:"Vieni trascinato fuori dalla taverna, tra gli sguardi sbalorditi degli ubriaconi e le grida preoccupate dei tuoi compagni...",
                                        EN:"You are dragged out of the tavern, amidst the stunned looks of the drunkards and the worried cries of your companions...",
                                        PL:"Zostajesz wywleczony z tawerny, wśród osłupiałych spojrzeń pijaków i zatroskanych okrzyków twoich towarzyszy..."
                                    }
                                ]
                            ],
                            introduction:[
                                [
                                    {
                                        IT:"<p>\"Tenete, indossate questo!\" Il vecchio gesticola furiosamente, facendo oscillare la sua barba rossa come un pendolo.</p>",
                                        EN:"<p>\"Here, put this on!\" The old man gestures wildly, his red beard swinging like a pendulum.</p>",
                                        PL:"<p>\"Trzymajcie, załóżcie to!\" Starzec gestykuluje jak szalony, kołysząc rudą brodą niczym wahadłem.</p>"
                                    }
                                ],[
                                    {
                                        IT:"<p>I fumi dell'alcool annebbiano la tua testa. Sei stato rapito? I tuoi compagni di bevute sono a pochi passi di distanza, confusi quanto te e... armati di tutto punto?</p>",
                                        EN:"<p>Alcohol fumes cloud your head. Have you been kidnapped? Are your drinking buddies just a few feet away, as confused as you, and... fully armed?</p>",
                                        PL:"<p>Opary alkoholu mącą ci w głowie. Czy zostałeś porwany? Czy twoi kompani od kielicha są o kilka kroków, równie zdezorientowani co ty i... uzbrojeni po zęby?</p>"
                                    }
                                ],[
                                    {
                                        IT:"<p>\"Presto... saltate in questo portale...\" Uno specchio di luce sospeso a mezz'aria risucchia tutto il gruppo. Riesci solo a sentire le ultime parole del vecchio pazzo...</p>",
                                        EN:"<p>\"Quick... jump into this portal...\" A mirror of light suspended in mid-air sucks the entire group in. You can only hear the old madman's last words...</p>",
                                        PL:"<p>\"Szybko... skoczcie do tego portalu...\" Lustro światła zawieszone w powietrzu wciąga całą grupę. Słyszysz tylko ostatnie słowa szalonego starca...</p>"
                                    }
                                ],[
                                    {
                                        IT:"<p>\"Dovete diventare degli Eroi... entro stasera!\" <i>(Andare a <span class='gotopage' page='1'></span>)</i></p>",
                                        EN:"<p>\"You must become Heroes... by tonight!\" <i>(Go to <span class='gotopage' page='1'></span>)</i></p>",
                                        PL:"<p>\"Musicie zostać Bohaterami... do wieczora!\" <i>(Przejdź do <span class='gotopage' page='1'></span>)</i></p>"
                                    }
                                ]
                            ],
                            achievementsCondition:{
                                IT:"<p>In questa modalit&agrave; non si applica alcun Traguardo.</p>",
                                EN:"<p>In this mode, no Achievement applies.</p>",
                                PL:"<p>W tym trybie nie obowiązuje żadne Osiągnięcie.</p>"
                            },
                            achievements:[],
                            treasureBag:{
                                EN:"{label.shot2TreasureBagDescription}"
                            },
                            questPhase:{
                                EN:"{label.campaign2shotsQuestPhaseDescription}"
                            },
                            pages:[
                                {
                                    type:"cover",
                                    name:{
                                        IT:"Copertina",
                                        EN:"Cover",
                                        PL:"Okładka"
                                    }
                                },{
                                    type:"map",
                                    actMap:[
                                        {
                                            questFlags:{ forge:[ "forceForge" ] },
                                            act:0,
                                            map:0
                                        },{
                                            questFlags:{ forge:[ "forceForge" ] },
                                            act:0,
                                            map:1
                                        },{
                                            questFlags:{ forge:[ "forceForge" ] },
                                            act:0,
                                            map:2
                                        },{
                                            questFlags:{ forge:[ "forceForge" ] },
                                            act:1,
                                            map:0
                                        },{
                                            questFlags:{ forge:[ "forceForge" ] },
                                            act:1,
                                            map:1
                                        },{
                                            questFlags:{ forge:[ "forceForge" ] },
                                            act:1,
                                            map:2
                                        }
                                    ],
                                    bossAsAct:[
                                        {
                                            act:1,
                                            map:0
                                        },{
                                            act:1,
                                            map:1
                                        }
                                    ],
                                    name:{
                                        IT:"Missione A",
                                        EN:"Mission A",
                                        PL:"Misja A"
                                    },
                                    progression:{
                                        story:[
                                            [
                                                {
                                                    EN:"<p>The chaos has subsided but your gaze does not leave your weapon.</p>",
                                                    IT:"<p>Il caos si &egrave; placato ma il tuo sguardo non lascia la tua arma.</p>",
                                                    PL:"<p>Chaos się uspokoił, ale twój wzrok nie opuszcza broni.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>You have become strong... very strong. But how is it possible that all this has happened so quickly?</p>",
                                                    IT:"<p>Sei diventato forte... molto forte. Ma come &egrave; possibile che tutto questo sia accaduto cos&igrave; in fretta?</p>",
                                                    PL:"<p>Stałeś się silny... bardzo silny. Ale jak to możliwe, że wszystko to wydarzyło się tak szybko?</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>Your companions do not seem to share your perplexity: they noisily exchange the loot with smiles plastered on their faces.</p>",
                                                    IT:"<p>I tuoi compagni non sembrano condividere la tua perplessit&agrave;: si scambiano rumorosamente il bottino con il sorriso stampato sul volto.</p>",
                                                    PL:"<p>Twoi towarzysze zdają się nie podzielać twojego zakłopotania: hałaśliwie wymieniają się łupem z uśmiechami przyklejonymi do twarzy.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>Finally you come across, peering into the shadows, a look as worried as yours...</p>",
                                                    IT:"<p>Finalmente incroci, scrutando nell'ombra, uno sguardo preoccupato come il tuo...</p>",
                                                    PL:"<p>W końcu, wpatrując się w cień, napotykasz spojrzenie równie zatroskane jak twoje...</p>"
                                                }
                                            ]
                                        ],
                                        rewards:[
                                            {
                                                IT:"Tutti gli Eroi raggiungono il livello 6.",
                                                EN:"All Heroes level up to level 6.",
                                                PL:"Wszyscy Bohaterowie awansują na poziom 6."
                                            },
                                            {
                                                IT:"Ogni Eroe pu&ograve; eseguire azioni di Scambio ed Equipaggiamento tutte le volte che desidera.",
                                                EN:"Each Hero can perform Free Trade and Equip actions as many times as many times as it wishes.",
                                                PL:"Każdy Bohater może wykonać akcje Wymiany i Ekwipunku dowolną liczbę razy.",
                                            },
                                            {
                                                IT:"&Egrave; possibile eseguire una singola azione di Forgia, indipendentemente dal numero di giocatori. Non &egrave; possibile forgiare oggetti Epici in oggetti Leggendari.",
                                                EN:"A single Forge action may be performed, regardless of the number of players. You can’t forge Epic items into Legendary items.",
                                                PL:"Można wykonać jedną akcję Kucia, niezależnie od liczby graczy. Nie można przekuwać przedmiotów Epickich w Legendarne."
                                            },
                                            {
                                                IT:"Ogni Eroe manterr&agrave; solo gli oggetti equipaggiati sulla propria dashboard per la Missione B. Tutti gli oggetti in eccesso verranno rimessi nel proprio mazzo oggetti.",
                                                EN:"Each Hero will only keep the items equipped on their dashboard for Mission B. Any extra items will be shuffled back to its Item deck.",
                                                PL:"Każdy Bohater zachowa na Misję B tylko przedmioty założone na swojej planszy. Wszystkie nadmiarowe przedmioty zostaną wtasowane z powrotem do talii Przedmiotów."
                                            },
                                            {
                                                IT:"Tutti gli Eroi impostano i loro PE a 0 girano il Segnalino Livello sul lato 6-10.",
                                                EN:"All Heroes set their XP to 0 and flip their Level Token to the 6-10 side.",
                                                PL:"Wszyscy Bohaterowie ustawiają swoje PD na 0 i odwracają żeton Poziomu na stronę 6-10."
                                            }
                                        ],
                                        nextMissionStory:[
                                            [
                                                {
                                                    EN:"<p>\"It's still too little, damn it...\" The old red steps out of the shadows.</p>",
                                                    IT:"<p>\"E' ancora troppo poco, maledizione...\" Il vecchio rosso mette un piede fuori dall'ombra.</p>",
                                                    PL:"<p>\"To wciąż za mało, do diabła...\" Stary rudzielec wychodzi z cienia.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>Silence falls. A new portal, dark as night and smelling of death, opens before his outstretched hand.</p>",
                                                    IT:"<p>Cala il silenzo. Un nuovo portale, buio come la notte e dall lezzo di morte, si apre davanti alla sua mano tesa.</p>",
                                                    PL:"<p>Zapada cisza. Nowy portal, ciemny jak noc i cuchnący śmiercią, otwiera się przed jego wyciągniętą dłonią.</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>\"...but we don't have time. You have to save this world. Now.\"</p>",
                                                    IT:"<p>\"...ma non abbiamo tempo. Dovete salvare questo mondo. Ora.\"</p>",
                                                    PL:"<p>\"...ale nie mamy czasu. Musicie ocalić ten świat. Teraz.\"</p>"
                                                }
                                            ],[
                                                {
                                                    EN:"<p>You and your companions can't move a muscle, frozen in that solemn and worried manner. Then, everything around you goes dark.</p>",
                                                    IT:"<p>Tu e i tuoi compagni non riuscite a muovere un muscolo, bloccati da quel fare solenne e preoccupato. Poi, tutto intorno diventa buio.</p>",
                                                    PL:"<p>Ty i twoi towarzysze nie możecie poruszyć ani mięśniem, znieruchomieli przez ten uroczysty i zatroskany sposób bycia. Potem wszystko wokół pogrąża się w mroku.</p>"
                                                }
                                            ]
                                        ],
                                        nextMissionDirection:[
                                            {
                                                IT:"Andare a <span class='gotopage' page='2'></span>.",
                                                EN:"Go to <span class='gotopage' page='2'></span>.",
                                                PL:"Przejdź do <span class='gotopage' page='2'></span>."
                                            }
                                        ]
                                    }
                                },{
                                    type:"map",
                                    specialRules:[ "greatRiches", "highRisk", "darknessTrack" ],
                                    actMap:[
                                        {
                                            act:2,
                                            map:0
                                        },{
                                            act:2,
                                            map:1
                                        }
                                    ],
                                    bossAsAct:[
                                        {
                                            act:2,
                                            map:2
                                        },{
                                            act:2,
                                            map:1
                                        }
                                    ],
                                    name:{
                                        IT:"Missione B",
                                        EN:"Mission B",
                                        PL:"Misja B"
                                    },
                                    progression:{
                                        ending:[
                                            [
                                                {
                                                    IT:"<p>Anche se solo per un pelo, tu e i tuoi compagni ce l'avete fatta! Avete eliminato la minaccia!</p>",
                                                    EN:"<p>Even if it was just a hair's breadth, you and your companions made it! You eliminated the threat!</p>",
                                                    PL:"<p>Choćby o włos, tobie i twoim towarzyszom się udało! Wyeliminowaliście zagrożenie!</p>"
                                                }
                                            ],
                                            [
                                                {
                                                    IT:"<p>La gioia ti attraversa, come mille scariche elettriche. Poi, d'improvviso, balena un pensiero freddo e scuro. Sei davvero un Eroe, se qualcuno ti ha costretto ad esserlo? Meriti la gloria anche se non l'hai cercata?</p>",
                                                    EN:"<p>Joy runs through you, like a thousand electric shocks. Then, suddenly, a cold and dark thought flashes. Are you really a Hero, if someone forced you to be one? Do you deserve glory even if you didn't seek it?</p>",
                                                    PL:"<p>Radość przenika cię jak tysiąc wyładowań elektrycznych. Nagle przemyka zimna, mroczna myśl. Czy naprawdę jesteś Bohaterem, skoro ktoś cię do tego zmusił? Czy zasługujesz na chwałę, nawet jeśli jej nie szukałeś?</p>"
                                                }
                                            ],
                                            [
                                                {
                                                    IT:"<p>Uno scroscio dei calici che sbattono tra loro ti sveglia di soprassalto. I compagni di bevute stanno brindando come al solito.</p>",
                                                    EN:"<p>The crash of glasses clinking together jolts you awake. Your drinking companions are toasting as usual.</p>",
                                                    PL:"<p>Brzęk stukających się kielichów gwałtownie cię budzi. Twoi kompani od kieliszka wznoszą toast jak zwykle.</p>"
                                                }
                                            ],
                                            [
                                                {
                                                    IT:"<p>Sar&agrave; per la vittoria appena conquistata o quella che avreste potuto raggiungere? Il tuo sguardo balena verso i loro vestiti...</p>",
                                                    EN:"<p>Is it for the victory you just achieved or the one you could have achieved? Your gaze flashes towards their clothes...</p>",
                                                    PL:"<p>Czy to za zwycięstwo, które właśnie odnieśliście, czy za to, które moglibyście osiągnąć? Twój wzrok przemyka ku ich ubraniom...</p>"
                                                }
                                            ],
                                            [
                                                {
                                                    IT:"<p>Avete vinto!</p>",
                                                    EN:"<p>You win!</p>",
                                                    PL:"<p>Wygraliście!</p>"
                                                }
                                            ]
                                        ]
                                    }
                                }
                            ]
                        }
                    ]
                },
                {
                    type:"globalLabels",
                    data:{
                        campaignPreparation:{
                            EN:"2-shot campaigns follow very different rules than the standard Campaign. Instead, they follow the <a target=_blank href='https://boardgamegeek.com/thread/3460934/2-shot-campaign'>house rules</a> designed by BGG user <a target=_blank href='https://boardgamegeek.com/user/Rough_neck'>Roughneck CC</a>.</p><p>Print the extra materials, prepare the Heroes following the One-shot rules, and replace all the Level Tokens with a copy of the one you just printed.",
                            IT:"Le campagne 2-shot seguono delle regole molto diverse rispetto a quelle della Campagna standard. Seguono invece le <a target=_blank href='https://boardgamegeek.com/thread/3460934/2-shot-campaign'>house rules</a> progettate dall'utente BGG <a target=_blank href='https://boardgamegeek.com/user/Rough_neck'>Roughneck CC</a>.</p><p>Stampate i materiali extra, preparate gli Eroi seguendo le regole di un'Avventura one-shot e sostituite tutti i Segnalini Livello con una copia di quello appena stampato.",
                            PL:"Kampanie 2-shot rządzą się zupełnie innymi zasadami niż standardowa Kampania. Zamiast tego korzystają z <a target=_blank href='https://boardgamegeek.com/thread/3460934/2-shot-campaign'>zasad domowych</a> zaprojektowanych przez użytkownika BGG <a target=_blank href='https://boardgamegeek.com/user/Rough_neck'>Roughneck CC</a>.</p><p>Wydrukujcie dodatkowe materiały, przygotujcie Bohaterów zgodnie z zasadami przygody one-shot i zastąpcie wszystkie Żetony Poziomu kopią tego, który właśnie wydrukowaliście."
                        }
                    }
                },{
                    type:"campaignRewardModels",
                    data:[
                        {
                            label:{
                                EN:"Accept a medium Red One challenge and gain an item.",
                                PL:"Przyjmij średnie Wyzwanie Starego Czerwonego i zdobądź przedmiot."
                            },
                            words:[
                                [
                                    "probe",
                                    "poll",
                                    "feel"
                                ],[
                                    "match",
                                    "test",
                                    "watch"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:0 },
                                        { act:0, map:1 },
                                        { act:0, map:2 },
                                        { act:1, map:0 },
                                        { act:1, map:1 },
                                        { act:1, map:2 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeIntensity:1, challengeRewardTags:[ [ "itemQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:0 },
                                        { act:2, map:1 },
                                        { act:2, map:2 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeIntensity:2, challengeRewardTags:[ [ "glory" ] ] }
                                    ]
                                }
                            ]
                        },{
                            label:{
                                EN:"Accept a hard Red One challenge and gain an item.",
                                PL:"Przyjmij trudne Wyzwanie Starego Czerwonego i zdobądź przedmiot."
                            },
                            words:[
                                [
                                    "threat",
                                    "scan",
                                    "parse"
                                ],[
                                    "dare",
                                    "trial",
                                    "check"
                                ]
                            ],
                            models:[
                                {
                                    at:[
                                        { act:0, map:0 },
                                        { act:0, map:1 },
                                        { act:0, map:2 },
                                        { act:1, map:0 },
                                        { act:1, map:1 },
                                        { act:1, map:2 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeIntensity:1, challengeRewardTags:[ [ "itemQuality2" ] ] }
                                    ]
                                },{
                                    at:[
                                        { act:2, map:0 },
                                        { act:2, map:1 },
                                        { act:2, map:2 }
                                    ],
                                    flags:[
                                        { challenges:"yes", challengeIntensity:3, challengeRewardTags:[ [ "glory" ] ] }
                                    ]
                                }
                            ]
                        }
                    ]
                },{
                    type:"specialRules",
                    data:{
                        greatRiches:[
                            {
                                priority:16,
                                type:"rule",
                                name:{
                                    IT:"Grandi ricchezze...",
                                    EN:"Great riches...",
                                    PL:"Wielkie bogactwa..."
                                },
                                explanation:{
                                    IT:"I gettoni del tesoro nei Forzieri sono di 1 livello pi&ugrave; alti in rarit&agrave;. (i Comuni sono Rari, i Rari sono Epici, gli Epici sono Leggendari)",
                                    EN:"Treasure Tokens in Chests are 1 level higher in rarity. (Common are Rare, Rare are Epic, Epic are Legendary)",
                                    PL:"Żetony Skarbu w Skrzyniach są o 1 poziom wyższej rzadkości. (Zwykłe stają się Rzadkie, Rzadkie stają się Epickie, Epickie stają się Legendarne)"
                                }
                            }
                        ],
                        highRisk:[
                            {
                                priority:15,
                                type:"rule",
                                name:{
                                    IT:"...Ad alto rischio",
                                    EN:"...Great risks",
                                    PL:"...Wielkie ryzyko"
                                },
                                explanation:{
                                    IT:"Quando un Eroe elimina un nemico guadagna questi tesori al posto di quelli stampati sulla carta Nemico:<ul><li><b>Orda di Livello 6/7</b>: 1 Tesoro Comune</li><li><b>Orda di Livello 8/9</b>: 1 Tesoro Comune</li><li><b>Orda di Livello 10</b>: 2 Tesori Comuni</li><li><b>Mostro Errante di Livello 6/7</b>: 1 Tesoro Comune, 3 Tesori Epici</li><li><b>Mostro Errante di Livello 8/9</b>: 2 Tesori Comune, 1 Tesoro Leggendario</li><li><b>Mostro Errante di Livello 10</b>: 3 Tesori Leggendari</li></ul>",
                                    EN:"When a Hero eliminates an enemy it gains these treasures instead of those printed on the Enemy card:<ul><li><b>Level 6/7 Mob</b>: 1 Common Treasure</li><li><b>Level 8/9 Mob</b>: 1 Common Treasure</li><li><b>Level 10 Mob</b>: 2 Common Treasures</li><li><b>Level 6/7 Roaming Monster</b>: 1 Common Treasure, 3 Epic Treasures</li><li><b>Level 8/9 Roaming Monster</b>: 2 Common Treasure, 1 Legendary Treasure</li><li><b>Level 10 Roaming Monster</b>: 3 Legendary Treasures</li></ul>",
                                    PL:"Gdy Bohater eliminuje wroga, zdobywa te skarby zamiast tych wydrukowanych na karcie Wroga:<ul><li><b>Horda Poziomu 6/7</b>: 1 Zwykły Skarb</li><li><b>Horda Poziomu 8/9</b>: 1 Zwykły Skarb</li><li><b>Horda Poziomu 10</b>: 2 Zwykłe Skarby</li><li><b>Grasujący Potwór Poziomu 6/7</b>: 1 Zwykły Skarb, 3 Epickie Skarby</li><li><b>Grasujący Potwór Poziomu 8/9</b>: 2 Zwykłe Skarby, 1 Legendarny Skarb</li><li><b>Grasujący Potwór Poziomu 10</b>: 3 Legendarne Skarby</li></ul>"
                                }
                            }
                        ],
                        darknessTrack:[
                            {
                                priority:14,
                                type:"rule",
                                name:{
                                    IT:"A un passo dalla fine",
                                    EN:"One step away from the end",
                                    PL:"O krok od końca"
                                },
                                explanation:{
                                    IT:"Utilizza il Tracciato Oscurit&agrave; \"Sfida difficile\" per giocare a questa missione.",
                                    EN:"Use the Hard Challenge Darkness Track to play this Quest.",
                                    PL:"Do rozegrania tej Misji użyj toru Mroku Trudnego Wyzwania."
                                }
                            }
                        ]
                    }
                }
            ]
        }
    ];

});