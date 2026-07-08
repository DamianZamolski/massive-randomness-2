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
            id:"quests-ravaged",
            needs:[ "quests-default", "md2-hellscape" ],
            provides:[ "quests", "quests-ravaged", "untranslated-fr" ],
            label:{
                EN:"Ravaged Mountains campaign inspired quest models",
                PL:"Modele misji inspirowane kampanią Ravaged Mountains"
            },
            content:[
                {
                    type:"quests",
                    data:[
                        {
                            forCampaign:[ "2shots", "full", "nomini" ], // Not enough objectives for mini-campaign
                            forMaps:[2],
                            type:"collectBossAndExit",
                            objective:{
                                EN:"Collect a token, open the exit room, fight a boss, clear the final room and bring the token to the exit to win.",
                                PL:"Zbierz żeton, otwórz komnatę wyjścia, pokonaj bossa, oczyść ostatnią komnatę i zanieś żeton do wyjścia, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Ravaged Mountains \"Chuchotements Dans la Nuit\"",
                                EN:"Inspired by the Ravaged Mountains quest \"Chuchotements Dans la Nuit\"",
                                PL:"Zainspirowane misją Ravaged Mountains „Chuchotements Dans la Nuit”"
                            },
                            suggestedTilesCount:5,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                see:[
                                                    {
                                                        IT:[ "I vostri occhi si sono posati su" ],
                                                        EN:[ "Your eyes have settled on" ],
                                                        PL:[ "Wasze oczy spoczęły na" ]
                                                    },{
                                                        IT:[ "Superate le colline, appare" ],
                                                        EN:[ "Over the hills, it appears" ],
                                                        PL:[ "Za wzgórzami ukazuje się" ]
                                                    },{
                                                        IT:[ "Le grotte si aprono verso" ],
                                                        EN:[ "The caves open towards" ],
                                                        PL:[ "Jaskinie otwierają się ku" ]
                                                    }
                                                ],
                                                horror:[
                                                    {
                                                        IT:[ "una nuova fossa comune" ],
                                                        EN:[ "a new mass grave" ],
                                                        PL:[ "nowa masowa mogiła" ]
                                                    },{
                                                        IT:[ "una catasta di cadaveri" ],
                                                        EN:[ "a pile of corpses" ],
                                                        PL:[ "stos zwłok" ]
                                                    },{
                                                        IT:[ "una piazza chiazzata di sangue" ],
                                                        EN:[ "a square stained with blood" ],
                                                        PL:[ "plac splamiony krwią" ]
                                                    }
                                                ],
                                                already:[
                                                    {
                                                        IT:[ "Avete assistito a questo stesso spettacolo nelle vostre ultime 3 tappe:" ],
                                                        EN:[ "You have witnessed this same spectacle in your last 3 stops:" ],
                                                        PL:[ "Byliście świadkami tego samego widoku w waszych ostatnich 3 przystankach:" ]
                                                    },{
                                                        IT:[ "Sta succedendo fin troppo spesso:" ],
                                                        EN:[ "It is happening all too often:" ],
                                                        PL:[ "Zdarza się to zbyt często:" ]
                                                    },{
                                                        IT:[ "Ancora una volta," ],
                                                        EN:[ "Once again," ],
                                                        PL:[ "Po raz kolejny," ]
                                                    }
                                                ],
                                                horrorDescription:[
                                                    {
                                                        IT:[ "uomini, donne e bambini, nessuno &egrave; sopravvissuto" ],
                                                        EN:[ "men, women, and children. No one survived" ],
                                                        PL:[ "mężczyźni, kobiety i dzieci. Nikt nie przeżył" ]
                                                    },{
                                                        IT:[ "un massacro annunciato da un inquietante silenzio" ],
                                                        EN:[ "a massacre is announced by an eerie silence" ],
                                                        PL:[ "masakrę zwiastuje niesamowita cisza" ]
                                                    },{
                                                        IT:[ "innocenti uccisi senza alcun apparente motivo" ],
                                                        EN:[ "innocents are killed for no apparent reason" ],
                                                        PL:[ "niewinni giną bez wyraźnego powodu" ]
                                                    }
                                                ],
                                                traces:[
                                                    {
                                                        IT:[ "Tutte le tracce indicano che", "le Tracce" ],
                                                        EN:[ "All traces indicate that", "the Traces" ],
                                                        PL:[ "Wszystkie ślady wskazują, że", "Ślady" ]
                                                    },{
                                                        IT:[ "Una sottile scia di indizi suggerisce che", "la Scia" ],
                                                        EN:[ "A thin trail of clues suggests that", "the Trail" ],
                                                        PL:[ "Cienki trop poszlak sugeruje, że", "Trop" ]
                                                    },{
                                                        IT:[ "Dalle tracce sembra che", "i Segni" ],
                                                        EN:[ "From the traces, it seems that", "the Signs" ],
                                                        PL:[ "Ze śladów wynika, że", "Znaki" ]
                                                    }
                                                ],
                                                what:[
                                                    {
                                                        IT:[ "le creature sono arrivate dalle montagne devastate", "Raggiungendole", "delle Creature" ],
                                                        EN:[ "the creatures have arrived from the devastated mountains", "Reaching them", "of the Creatures" ],
                                                        PL:[ "stworzenia przybyły ze zniszczonych gór", "Docierając do nich", "Stworzeń" ]
                                                    },{
                                                        IT:[ "i carnefici dovrebbero trovarsi poco distanti", "Raggiungendoli", "dei Carnefici" ],
                                                        EN:[ "the executioners should be not far away", "Reaching them", "of the Executioners" ],
                                                        PL:[ "kaci powinni być niedaleko", "Docierając do nich", "Katów" ]
                                                    },{
                                                        IT:[ "stavolta non siete lontani dagli assassini", "Raggiungendoli", "degli Assassini" ],
                                                        EN:[ "this time you are not far from the assassins", "Reaching them", "of the Assassins" ],
                                                        PL:[ "tym razem nie jesteście daleko od zabójców", "Docierając do nich", "Zabójców" ]
                                                    }
                                                ],
                                                reach:[
                                                    {
                                                        IT:[ "Andando li" ],
                                                        EN:[ "Going there" ],
                                                        PL:[ "Idąc tam" ]
                                                    },{
                                                        EN:[ "{label.what@1}" ]
                                                    },{
                                                        IT:[ "Ora finalmente" ],
                                                        EN:[ "Now finally" ],
                                                        PL:[ "Teraz wreszcie" ]
                                                    }
                                                ],
                                                target:[
                                                    {
                                                        IT:[ "potrete porre fine a questi massacri" ],
                                                        EN:[ "you can put an end to these massacres" ],
                                                        PL:[ "możecie położyć kres tym masakrom" ]
                                                    },{
                                                        IT:[ "potrete ottenere vendetta" ],
                                                        EN:[ "you can get revenge" ],
                                                        PL:[ "możecie się zemścić" ]
                                                    },{
                                                        IT:[ "potrete compiere la vostra missione" ],
                                                        EN:[ "you can complete your mission" ],
                                                        PL:[ "możecie wypełnić swoją misję" ]
                                                    }
                                                ],
                                                info:[
                                                    {
                                                        IT:[ "le informazioni sui piani dell'Oscurit&agrave;", "le Informazioni" ],
                                                        EN:[ "the information on the Darkness plans", "the Information" ],
                                                        PL:[ "informacje o planach Mroku", "Informacje" ]
                                                    },{
                                                        IT:[ "la mappa dei prossimi obiettivi dell'Oscurit&agrave;", "la Mappa" ],
                                                        EN:[ "the map of the Darkness next objectives", "the Map" ],
                                                        PL:[ "mapę kolejnych celów Mroku", "Mapa" ]
                                                    },{
                                                        IT:[ "le prove", "le Prove" ],
                                                        EN:[ "the evidence", "the Evidence" ],
                                                        PL:[ "dowody", "Dowody" ]
                                                    }
                                                ],
                                                collectAllItems:[
                                                    {
                                                        IT:[ "a eliminare tutte le tane", "raccogliendo tutti i segnalini Corruzione {symbol.corruptionToken}" ],
                                                        EN:[ "to eliminate all the nests", "collecting all the Corruption Tokens {symbol.corruptionToken}" ],
                                                        PL:[ "wyeliminować wszystkie gniazda", "zbierając wszystkie żetony Spaczenia {symbol.corruptionToken}" ],
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.info:capital@1} {label.what@2}"
                                        },{
                                            EN:"{label.horror:capital@0}"
                                        },{
                                            EN:"{label.traces:capital@1} {label.what@2}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.see@0} {label.horror@0}. {label.already@0} {label.horrorDescription@0}. {label.traces@0} {label.what@0}. {label.reach@0} {label.target@0}."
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
                                                        IT:"Il Recupero",
                                                        EN:"The Recovery",
                                                        PL:"Odzysk"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Recuperare {label.info@0}",
                                                        EN:"Recover {label.info@0}",
                                                        PL:"Odzyskaj {label.info@0}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"La Fuga",
                                                        EN:"The Escape",
                                                        PL:"Ucieczka"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Portare le informazioni all'uscita e completare un turno senza che rimangano Nemici nella stanza",
                                                        EN:"Take the information to the exit and complete a turn without any Enemies remaining in the room",
                                                        PL:"Zanieś informacje do wyjścia i zakończ turę bez żadnych Wrogów pozostałych w komnacie"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Le Tane",
                                                        EN:"The Nests",
                                                        PL:"Gniazda"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Un Eroe nella Zona di un segnalino Corruzione {symbol.corruptionToken} pu&ograve; spendere 1 azione per scartarlo e guadagnare 5 PE.",
                                                        EN:"A Hero in a Corruption token {symbol.corruptionToken} Zone can spend 1 action to discard it and gain 5 XP.",
                                                        PL:"Bohater w Strefie żetonu Spaczenia {symbol.corruptionToken} może wydać 1 akcję, aby go odrzucić i zyskać 5 PD."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Un Eroe nella zona di un segnalino Corruzione {symbol.corruptionToken} pu&ograve; spendere 1 azione per scartarlo e pescare un segnalino dal sacchetto dei Tesori.",
                                                        EN:"A Hero in a Corruption token {symbol.corruptionToken} Zone can spend 1 action to discard it and draw a token from the Treasure bag.",
                                                        PL:"Bohater w Strefie żetonu Spaczenia {symbol.corruptionToken} może wydać 1 akcję, aby go odrzucić i dobrać żeton z worka Skarbów."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Le Informazioni",
                                                        EN:"The Information",
                                                        PL:"Informacje"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Il segnalino Obiettivo sul lato grigio rappresenta {label.info@0} che gli Eroi stanno cercando. Qualsiasi Eroe nella sua Zona pu&ograve; spendere 1 azione per raccoglierlo. Pu&ograve; essere scambiato come un oggetto.",
                                                        EN:"The Objective token on the gray side represents {label.info@0} the Heroes seek. Any Hero in its Zone can spend 1 action to pick it up. It can be exchanged as an item.",
                                                        PL:"Żeton Celu odsłonięty szarą stroną reprezentuje {label.info@0}, których szukają Bohaterowie. Każdy Bohater w jego Strefie może wydać 1 akcję, aby go podnieść. Można go wymieniać jak przedmiot."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"La Sentinella",
                                                        EN:"The Sentinel",
                                                        PL:"Wartownik"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Quando un Eroe apre la porta contrassegnata da un contorno rosso, dopo avendo risolto la carta Porta corrispondente, generare un Mostro Errante di livello 5 nella Zona contrassegnata dal segnalino Obiettivo grigio.",
                                                        EN:"When a Hero opens the door with the red outline, after resolving the corresponding Door card, spawn a level 5 Roaming Monster in the Zone marked with the gray Objective token.",
                                                        PL:"Gdy Bohater otworzy drzwi oznaczone czerwonym obramowaniem, po rozpatrzeniu odpowiadającej karty Drzwi umieść Grasującego Potwora poziomu 5 w Strefie oznaczonej szarym żetonem Celu."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT: "Quando un Eroe apre la porta contrassegnata da un contorno rosso, dopo avendo risolto la carta Porta corrispondente, generare {label.campaignBoss@0} nella Zona contrassegnata dal segnalino Obiettivo grigio.",
                                                        EN: "When a Hero opens the door with the red outline, after resolving the corresponding Door card, spawn {label.campaignBoss@0} in the Zone marked by the gray Objective token.",
                                                        PL: "Gdy Bohater otworzy drzwi oznaczone czerwonym obramowaniem, po rozpatrzeniu odpowiadającej karty Drzwi umieść {label.campaignBoss@0} w Strefie oznaczonej szarym żetonem Celu."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"La Fuga",
                                                        EN:"The Escape",
                                                        PL:"Ucieczka"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Se l'Eroe che possiede il segnalino Obiettivo sul lato grigio termina il suo turno nella zona del segnalino Obiettivo sul lato colorato e la sua stanza non contiene alcun nemico {label.questVictory@0}.",
                                                        EN:"If the Hero with the Objective token on the gray side ends his turn in the zone of the Objective token on the colored side and its room does not contain any enemies {label.questVictory@0}.",
                                                        PL:"Jeśli Bohater posiadający żeton Celu odsłonięty szarą stroną zakończy swoją turę w strefie żetonu Celu odsłoniętego kolorową stroną, a w jego komnacie nie ma żadnych Wrogów, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "pathToPrison-short" ],
                                            gameMode: [ "collectBossAndExit" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "none" ],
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
                                                { tags:[
                                                    [ "visitAllRooms", "collectAllItems" ]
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
                        },{
                            forCampaign:[ "2shots", "full", "mini" ],
                            forMaps:[2],
                            type:"nestBossStealExit",
                            objective:{
                                EN:"Find nests, eliminate spawned strong enemies, unlock the boss room, collect a token and bring it to the exit to win.",
                                PL:"Znajdź gniazda, wyeliminuj przywołanych silnych wrogów, odblokuj komnatę bossa, zbierz żeton i zanieś go do wyjścia, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Ravaged Mountains \"En Marchant Sur Des &OElig;ufs\"",
                                EN:"Inspired by the Ravaged Mountains quest \"En Marchant Sur Des &OElig;ufs\"",
                                PL:"Zainspirowane misją Ravaged Mountains „En Marchant Sur Des &OElig;ufs”"
                            },
                            suggestedTilesCount:5,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                info:[
                                                    {
                                                        IT:[ "Le informazioni recuperate" ],
                                                        EN:[ "The recovered information", "is" ],
                                                        PL:[ "Odzyskane informacje", "są" ]
                                                    },{
                                                        IT:[ "Le pagine del libro trafugato" ],
                                                        EN:[ "The pages of the stolen book", "are" ],
                                                        PL:[ "Strony skradzionej księgi", "są" ]
                                                    },{
                                                        IT:[ "Le scritture sulla tavoletta" ],
                                                        EN:[ "The writings on the tablet", "are" ],
                                                        PL:[ "Zapiski na tablicy", "są" ]
                                                    }
                                                ],
                                                locked:[
                                                    {
                                                        IT:[ "sono magicamente protette" ],
                                                        EN:[ "{label.info@1} magically protected" ],
                                                        PL:[ "{label.info@1} magicznie chronione" ]
                                                    },{
                                                        IT:[ "sono illeggibili" ],
                                                        EN:[ "{label.info@1} illegible" ],
                                                        PL:[ "{label.info@1} nieczytelne" ]
                                                    },{
                                                        IT:[ "sembrano non avere senso" ],
                                                        EN:[ "{label.info@1} unreadable" ],
                                                        PL:[ "{label.info@1} niemożliwe do odczytania" ]
                                                    }
                                                ],
                                               cantRead:[
                                                    {
                                                        IT:[ "ed &egrave; impossibile per loro decifrarle", "grazie {label.artifact@1} potranno tradurle" ],
                                                        EN:[ "and they can't decipher them", "thanks {label.artifact@1} they could translate them" ],
                                                        PL:[ "i nie potrafią ich rozszyfrować", "dzięki {label.artifact@1} mogliby je przetłumaczyć" ]
                                                    },{
                                                        IT:[ "e gli Eroi non riescono a leggerle", "grazie {label.artifact@1} potranno decifrarle" ],
                                                        EN:[ "and the Heroes cannot read them", "thanks {label.artifact@1} they could decipher them" ],
                                                        PL:[ "a Bohaterowie nie potrafią ich odczytać", "dzięki {label.artifact@1} mogliby je rozszyfrować" ]
                                                    },{
                                                        IT:[ "e non c'&egrave; modo di comprenderle", "grazie {label.artifact@1} potranno decodificarle" ],
                                                        EN:[ "and there is no way to understand them", "thanks {label.artifact@1} they could decode them" ],
                                                        PL:[ "i nie ma sposobu, aby je zrozumieć", "dzięki {label.artifact@1} mogliby je odkodować" ]
                                                    }
                                                ],
                                                artifact:[
                                                    {
                                                        IT:[ "la Lente della Distorsione", "alla quale" ],
                                                        EN:[ "the Lens of Distortion", "to which" ],
                                                        PL:[ "Soczewka Zniekształcenia", "której" ]
                                                    },{
                                                        IT:[ "il Cifrario Arcano", "al quale" ],
                                                        EN:[ "the Arcane Cipher", "to which" ],
                                                        PL:[ "Arkański Szyfr", "któremu" ]
                                                    },{
                                                        IT:[ "l'Occhio Sapiente", "al quale" ],
                                                        EN:[ "the Wise Eye", "to which" ],
                                                        PL:[ "Mądre Oko", "któremu" ]
                                                    }
                                                ],
                                                informer:[
                                                    {
                                                        IT:[ "La sentinella sconfitta" ],
                                                        EN:[ "The defeated sentinel" ],
                                                        PL:[ "Pokonany wartownik" ]
                                                    },{
                                                        IT:[ "Il sacerdote del tempio" ],
                                                        EN:[ "The temple priest" ],
                                                        PL:[ "Kapłan świątyni" ]
                                                    },{
                                                        IT:[ "Il mago della Alta Torre" ],
                                                        EN:[ "The High Tower wizard" ],
                                                        PL:[ "Czarodziej z Wysokiej Wieży" ]
                                                    }
                                                ],
                                                information:[
                                                    {
                                                        IT:[ "ha parlato loro dell'esistenza di un oggetto magico", "l'oggetto magico" ],
                                                        EN:[ "told them about the existence of a magical object", "the magical object" ],
                                                        PL:[ "opowiedział im o istnieniu magicznego przedmiotu", "magiczny przedmiot" ]
                                                    },{
                                                        IT:[ "ha rivelato loro l'esistenza di un antico artefatto", "l'antico artefatto" ],
                                                        EN:[ "revealed to them the existence of an ancient artifact", "the ancient artifact" ],
                                                        PL:[ "wyjawił im istnienie starożytnego artefaktu", "starożytny artefakt" ]
                                                    },{
                                                        IT:[ "ha mormorato qualcosa circa un oggetto perduto", "l'oggetto perduto" ],
                                                        EN:[ "mumbled something about a lost object", "the lost object" ],
                                                        PL:[ "wymamrotał coś o zaginionym przedmiocie", "zaginiony przedmiot" ]
                                                    }
                                                ],
                                                learn:[
                                                    {
                                                        IT:[ "e conoscere meglio i punti di forza e di debolezza del nemico" ],
                                                        EN:[ "and learn more about the enemy's strengths and weaknesses" ],
                                                        PL:[ "i dowiedzieć się więcej o mocnych i słabych stronach wroga" ]
                                                    },{
                                                        IT:[ "e scoprire dove avverr&agrave; il rituale" ],
                                                        EN:[ "and find out where the ritual would take place" ],
                                                        PL:[ "i odkryć, gdzie odbędzie się rytuał" ],
                                                    },{
                                                        IT:[ "e rivelare finalmente i piani dell'Oscurit&agrave;" ],
                                                        EN:[ "and finally reveal the plans of the Darkness" ],
                                                        PL:[ "i wreszcie ujawnić plany Mroku" ]
                                                    }
                                                ],
                                                safe:[
                                                    {
                                                        IT:[ "Il fatto che sia tenuto al sicuro" ],
                                                        EN:[ "The fact that it is kept safe" ],
                                                        PL:[ "Fakt, że jest trzymany w bezpiecznym miejscu" ]
                                                    },{
                                                        IT:[ "Il fatto che sia nascosto" ],
                                                        EN:[ "The fact that it is hidden" ],
                                                        PL:[ "Fakt, że jest ukryty" ]
                                                    },{
                                                        IT:[ "Il fatto che sia custodito" ],
                                                        EN:[ "The fact that it is guarded" ],
                                                        PL:[ "Fakt, że jest strzeżony" ]
                                                    }
                                                ],
                                                place:[
                                                    {
                                                        IT:[ "in incubatore di Oscurit&agrave;" ],
                                                        EN:[ "in a Darkness incubator" ],
                                                        PL:[ "w inkubatorze Mroku" ]
                                                    },{
                                                        IT:[ "nella tana del mostro che terrorizza la citt&agrave; da tempo" ],
                                                        EN:[ "in the lair of the monster that terrorizes the city for some time" ],
                                                        PL:[ "w legowisku potwora, który od pewnego czasu terroryzuje miasto" ]
                                                    },{
                                                        IT:[ "nei pressi del prossimo obiettivo" ],
                                                        EN:[ "near the next objective" ],
                                                        PL:[ "w pobliżu następnego celu" ]
                                                    }
                                                ],
                                                opportunity:[
                                                    {
                                                        IT:[ "permetterebbe agli Eroi di prendere due piccioni con una fava..." ],
                                                        EN:[ "would allow the Heroes to kill two birds with one stone..." ],
                                                        PL:[ "pozwoliłby Bohaterom upiec dwie pieczenie na jednym ogniu..." ]
                                                    },{
                                                        IT:[ "non fa perdere agli Eroi altro tempo prezioso..." ],
                                                        EN:[ "does not waste the Heroes any more precious time..." ],
                                                        PL:[ "nie każe Bohaterom tracić kolejnego cennego czasu..." ]
                                                    },{
                                                        IT:[ "mette subito gli Eroi in marcia..." ],
                                                        EN:[ "immediately gets the Heroes on the move..." ],
                                                        PL:[ "natychmiast stawia Bohaterów na nogi..." ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                collectOptionalItems:[
                                                    {
                                                        IT:[ "a rimuovere tutti i nidi", "rimuovendo {label.collectOptionalItems@3} nidi", "{tokensCount.corruption}" ],
                                                        EN:[ "to remove all the nests", "removing {label.collectOptionalItems@3} nests", "{tokensCount.corruption}"],
                                                        PL:[ "usunąć wszystkie gniazda", "usuwając {label.collectOptionalItems@3} gniazd", "{tokensCount.corruption}"]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.artifact:capital@0}"
                                        },{
                                            EN:"{label.info:capital@0}"
                                        },{
                                            EN:"{label.information:capital@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.info@0} {label.locked@0} {label.cantRead@0}. {label.informer@0} {label.information@0}, {label.artifact@0}, {label.cantRead@1} {label.learn@0}. {label.safe@0} {label.place@0} {label.opportunity@0}"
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
                                                        IT:"I Mostri",
                                                        EN:"The Monsters",
                                                        PL:"Potwory"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Eliminare i Mostri Erranti che escono da {label.collectOptionalItems@2} nidi",
                                                        EN:"Eliminate the Roaming Monsters that come out of {label.collectOptionalItems@2} nests",
                                                        PL:"Wyeliminuj Grasujące Potwory wychodzące z {label.collectOptionalItems@2} gniazd"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"I Nidi",
                                                        EN:"The Nests",
                                                        PL:"Gniazda"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Distruggere {label.collectOptionalItems@2} nidi",
                                                        EN:"Destroy {label.collectOptionalItems@2} nests",
                                                        PL:"Zniszcz {label.collectOptionalItems@2} gniazd"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"La Fuga",
                                                        EN:"The Escape",
                                                        PL:"Ucieczka"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Raccogliere {label.artifact@0} e raggiungere l'uscita",
                                                        EN:"Collect {label.artifact@0} and reach the exit",
                                                        PL:"Zbierz {label.artifact@0} i dotrzyj do wyjścia"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"La Stanza Bloccata",
                                                        EN:"The Locked Room",
                                                        PL:"Zablokowana Komnata"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Gli Eroi non possono aprire la porta con il contorno rosso. I Nemici possono muoversi liberamente attraverso questa porta.",
                                                        EN:"Heroes cannot open the door with the red outline. Enemies can move freely through this door.",
                                                        PL:"Bohaterowie nie mogą otworzyć drzwi oznaczonych czerwonym obramowaniem. Wrogowie mogą swobodnie przez nie przechodzić."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"I Nidi",
                                                        EN:"The Nests",
                                                        PL:"Gniazda"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Quando un Eroe apre la porta di una stanza contenente un segnalino Corruzione {symbol.corruptionToken} non non pescare una carta Porta. Generare un Mostro Errante di un livello pi&ugrave; alto rispetto al livello del Dungeon nella zona del segnalino Corruzione {symbol.corruptionToken}. Un Eroe pu&ograve; spendere 1 PM per rimuovere il segnalino Corruzione e ogni Eroe guadagna 3 PE.",
                                                        EN:"When a Hero opens the door of a room containing a Corruption token {symbol.corruptionToken}, it doesn't draw a Door card. Spawn a Roaming Monster 1 level higher than the Dungeon level on the Corruption token {symbol.corruptionToken}  zone. A Hero can spend 1 MP to remove the Corruption token and each Hero gains 3 XP.",
                                                        PL:"Gdy Bohater otwiera drzwi komnaty zawierającej żeton Spaczenia {symbol.corruptionToken}, nie dobiera karty Drzwi. Umieść Grasującego Potwora o poziom wyższego niż poziom Podziemi w strefie żetonu Spaczenia {symbol.corruptionToken}. Bohater może wydać 1 PR, aby usunąć żeton Spaczenia, a każdy Bohater zyskuje 3 PD."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Quando un Eroe apre la porta di una stanza contenente un segnalino Corruzione {symbol.corruptionToken} non non pescare una carta Porta. Generare un Mostro Errante di un livello pi&ugrave; alto rispetto al livello del Dungeon nella zona del segnalino Corruzione {symbol.corruptionToken}. Un Eroe pu&ograve; spendere 1 PM per rimuovere il segnalino Corruzione.",
                                                        EN:"When a Hero opens the door of a room containing a Corruption token {symbol.corruptionToken}, it doesn't draw a Door card. Spawn a Roaming Monster 1 level higher than the Dungeon level on the Corruption token {symbol.corruptionToken} zone. A Hero can spend 1 MP to remove the Corruption token.",
                                                        PL:"Gdy Bohater otwiera drzwi komnaty zawierającej żeton Spaczenia {symbol.corruptionToken}, nie dobiera karty Drzwi. Umieść Grasującego Potwora o poziom wyższego niż poziom Podziemi w strefie żetonu Spaczenia {symbol.corruptionToken}. Bohater może wydać 1 PR, aby usunąć żeton Spaczenia."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"Quando un Eroe apre la porta di una stanza contenente un segnalino Corruzione {symbol.corruptionToken} non non pescare una carta Porta. Generare un Mostro Errante di un livello pi&ugrave; alto rispetto al livello del Dungeon nella zona del segnalino Corruzione {symbol.corruptionToken}. Un Eroe pu&ograve; spendere 1 PM per rimuovere il segnalino Corruzione e tutti gli Eroi guadagnano {label.miniCampaignObjectivesXp:split:tokensCount.corruption:1} PE.",
                                                        EN:"When a Hero opens the door of a room containing a Corruption token {symbol.corruptionToken}, it doesn't draw a Door card. Spawn a Roaming Monster 1 level higher than the Dungeon level on the Corruption token {symbol.corruptionToken} zone. A Hero can spend 1 MP to remove the Corruption token and all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.corruption:1} XP.",
                                                        PL:"Gdy Bohater otwiera drzwi komnaty zawierającej żeton Spaczenia {symbol.corruptionToken}, nie dobiera karty Drzwi. Umieść Grasującego Potwora o poziom wyższego niż poziom Podziemi w strefie żetonu Spaczenia {symbol.corruptionToken}. Bohater może wydać 1 PR, aby usunąć żeton Spaczenia, a wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.corruption:1} PD."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Liberare il Passaggio",
                                                        EN:"Clear the Passage",
                                                        PL:"Oczyść Przejście"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Una volta rimossi {label.collectOptionalItems@2} nidi, la porta con il contorno rosso pu&ograve; essere aperta normalmente. Generare un Mostro Errante di un livello pi&ugrave; alto rispetto al livello del Dungeon nella zona del segnalino Obiettivo sul lato grigio.",
                                                        EN:"Once {label.collectOptionalItems@2} nests have been removed, the door with the red outline can be opened normally. Spawn a Roaming Monster 1 level higher than the Dungeon level in the Objective token on the gray side Zone.",
                                                        PL:"Gdy usunięto {label.collectOptionalItems@2} gniazd, drzwi oznaczone czerwonym obramowaniem można otworzyć normalnie. Umieść Grasującego Potwora o poziom wyższego niż poziom Podziemi w Strefie żetonu Celu odsłoniętego szarą stroną."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Il Protettore",
                                                        EN:"The Defender",
                                                        PL:"Obrońca"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT: "Quando un Eroe apre la porta con il contorno rosso, non pescare una carta Porta ma generare un Mostro Errante di livello 5 nella Zona del segnalino Obiettivo sul lato grigio.",
                                                        EN: "When a Hero opens the door with the red outline, do not draw a Door card but spawn a Level 5 Roaming Monster in the Objective marker on the gray side Zone.",
                                                        PL: "Gdy Bohater otworzy drzwi oznaczone czerwonym obramowaniem, nie dobieraj karty Drzwi, lecz umieść Grasującego Potwora poziomu 5 w Strefie żetonu Celu odsłoniętego szarą stroną."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT: "Quando un Eroe apre la porta con il contorno rosso, non pescare una carta Porta ma generare {label.campaignBoss@0} nella Zona del segnalino Obiettivo sul lato grigio.",
                                                        EN: "When a Hero opens the door with the red outline, do not draw a Door card but spawn {label.campaignBoss@0} in the Objective marker on the gray side Zone.",
                                                        PL: "Gdy Bohater otworzy drzwi oznaczone czerwonym obramowaniem, nie dobieraj karty Drzwi, lecz umieść {label.campaignBoss@0} w Strefie żetonu Celu odsłoniętego szarą stroną."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.artifact:capital@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Un Eroe pu&ograve; spendere 1 PM per raccogliere il segnalino Obiettivo sul lato grigio come oggetto standard. Pu&ograve; essere scambiato normalmente con un altro Eroe.",
                                                        EN:"A Hero can spend 1 MP to pick up the Objective token on the gray side as a standard item. It can be exchanged normally with another Hero.",
                                                        PL:"Bohater może wydać 1 PR, aby podnieść żeton Celu odsłonięty szarą stroną jak standardowy przedmiot. Można go normalnie wymieniać z innym Bohaterem."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"Un Eroe pu&ograve; spendere 1 PM per raccogliere il segnalino Obiettivo sul lato grigio come oggetto standard e tutti gli Eroi guadagnano {label.miniCampaignObjectivesXp:split:tokensCount.corruption:1} PE. Pu&ograve; essere scambiato normalmente con un altro Eroe.",
                                                        EN:"A Hero can spend 1 MP to pick up the Objective token on the gray side as a standard item and all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.corruption:1} XP. It can be exchanged normally with another Hero.",
                                                        PL:"Bohater może wydać 1 PR, aby podnieść żeton Celu odsłonięty szarą stroną jak standardowy przedmiot, a wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.corruption:1} PD. Można go normalnie wymieniać z innym Bohaterem."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"La Fuga",
                                                        EN:"The Escape",
                                                        PL:"Ucieczka"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Dopo che il segnalino Obiettivo sul lato grigio &egrave; stato raccolto, qualsiasi Eroe pu&ograve; spendere 1 PM nella Zona del segnalini Obiettivo sul lato colorato per lasciare il Dungeon. Non appena tutti gli Eroi hanno lasciato il Dungeon, {label.questVictory@0}.",
                                                        EN:"After the Objective token on the gray side has been picked up, any Hero can spend 1 MP in the Objective token on the colored side Zone to leave the Dungeon. As soon as all Heroes have left the Dungeon, {label.questVictory@0}.",
                                                        PL:"Po podniesieniu żetonu Celu odsłoniętego szarą stroną dowolny Bohater może wydać 1 PR w Strefie żetonu Celu odsłoniętego kolorową stroną, aby opuścić Podziemia. Gdy tylko wszyscy Bohaterowie opuszczą Podziemia, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "towerDefense" ],
                                            gameMode: [ "nestBossStealExit" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "none" ],
                                            skin:[ "default" ],
                                            size: [ "none" ],
                                            bridges:[ "none" ],
                                            corridors: [ "nestBossStealExit" ]
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full", "mini" ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms", "collectOptionalItemsCorruption" ]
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
                        },{
                            forCampaign:[ "2shots", "full", "mini" ],
                            forMaps:[2],
                            type:"eliminateBuffBoss",
                            objective:{
                                EN:"Eliminate enemy buffs and beat the boss to win.",
                                PL:"Usuń wzmocnienia wrogów i pokonaj bossa, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Ravaged Mountains \"Les Piliers Magiques\"",
                                EN:"Inspired by the Ravaged Mountains quest \"Les Piliers Magiques\"",
                                PL:"Zainspirowane misją Ravaged Mountains „Les Piliers Magiques”"
                            },
                            suggestedTilesCount:5,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                enemy:[
                                                    {
                                                        IT:[ "Le forze dell'Oscurit&agrave;", "minacciose" ],
                                                        EN:[ "The forces of Darkness", "threatening" ],
                                                        PL:[ "Siły Mroku", "groźne" ]
                                                    },{
                                                        IT:[ "Le truppe nemiche" , "minacciose"],
                                                        EN:[ "The enemy troops" , "threatening"],
                                                        PL:[ "Wrogie oddziały", "groźne" ]
                                                    },{
                                                        IT:[ "Gli invasori", "minacciosi" ],
                                                        EN:[ "The invaders", "threatening" ],
                                                        PL:[ "Najeźdźcy", "groźni" ]
                                                    }
                                                ],
                                                commander:[
                                                    {
                                                        IT:[ "il loro Comandante", "il Comandante", "abbatterlo" ],
                                                        EN:[ "their Commander", "the Commander", "taking him down" ],
                                                        PL:[ "ich Dowódca", "Dowódca", "pokonanie go" ]
                                                    },{
                                                        IT:[ "l'oscuro Assassino", "l'Assassino", "abbatterlo" ],
                                                        EN:[ "the dark Assassin", "the Assassin", "taking him down" ],
                                                        PL:[ "mroczny Zabójca", "Zabójca", "pokonanie go" ]
                                                    },{
                                                        IT:[ "il loro brutale Guerriero", "il Guerriero", "abbatterlo" ],
                                                        EN:[ "their brutal Warrior", "the Warrior", "taking him down" ],
                                                        PL:[ "ich brutalny Wojownik", "Wojownik", "pokonanie go" ]
                                                    }
                                                ],
                                                menace:[
                                                    {
                                                        IT:[ "stanno diventando sempre pi&ugrave; {label.enemy@1}" ],
                                                        EN:[ "are becoming more and more {label.enemy@1}" ],
                                                        PL:[ "stają się coraz bardziej {label.enemy@1}" ]
                                                    },{
                                                        IT:[ "si stanno espandendo oltre i confini" ],
                                                        EN:[ "are expanding beyond the borders" ],
                                                        PL:[ "rozprzestrzeniają się poza granice" ]
                                                    },{
                                                        IT:[ "sono fuori controllo" ],
                                                        EN:[ "are out of control" ],
                                                        PL:[ "wymknęły się spod kontroli" ]
                                                    }
                                                ],
                                                but:[
                                                    {
                                                        IT:[ "ma gli Eroi sono riusciti a scovare i loro servitori pi&ugrave; importanti" ],
                                                        EN:[ "but the Heroes managed to track down their most important servants" ],
                                                        PL:[ "ale Bohaterom udało się wytropić ich najważniejszych sług" ]
                                                    },{
                                                        IT:[ "ma gli Eroi hanno scoperto il loro quartier generale" ],
                                                        EN:[ "but the Heroes discovered their headquarters" ],
                                                        PL:[ "ale Bohaterowie odkryli ich kwaterę główną" ]
                                                    },{
                                                        EN:[ "ma gli Eroi sono riusciti ad infiltrarsi tra loro file" ],
                                                        IT:[ "but the Heroes managed to infiltrate their lines" ],
                                                        PL:[ "ale Bohaterom udało się przeniknąć w ich szeregi" ]
                                                    }
                                                ],
                                                action:[
                                                    {
                                                        IT:[ "Sabotarli &egrave; fondamentale per rallentare i loro piani" ],
                                                        EN:[ "Sabotaging them is essential to slow down their plans" ],
                                                        PL:[ "Sabotowanie ich jest kluczowe, aby spowolnić ich plany" ]
                                                    },{
                                                        IT:[ "Devono cercare di rallentare la loro avanzata a tutti i costi" ],
                                                        EN:[ "They must try to slow down their advance at all costs" ],
                                                        PL:[ "Muszą za wszelką cenę spróbować spowolnić ich natarcie" ]
                                                    },{
                                                        IT:[ "Possono finalmente colpirli nel loro punto debole" ],
                                                        EN:[ "They can finally strike them in their weak spot" ],
                                                        PL:[ "Mogą wreszcie uderzyć w ich słaby punkt" ]
                                                    }
                                                ],
                                                place:[
                                                    {
                                                        IT:[ "Il loro nascondiglio &egrave; attraversato da potenti correnti magiche..." ],
                                                        EN:[ "Their hideout is crossed by powerful magical flows..." ],
                                                        PL:[ "Ich kryjówkę przecinają potężne prądy magiczne..." ]
                                                    },{
                                                        IT:[ "Il loro covo &egrave; protetto da un potente incantesimo..." ],
                                                        EN:[ "Their lair is protected by a powerful spell..." ],
                                                        PL:[ "Ich legowisko chroni potężne zaklęcie..." ]
                                                    },{
                                                        IT:[ "Una misteriosa forza protegge l'intera area..." ],
                                                        EN:[ "A mysterious force protects the entire area..." ],
                                                        PL:[ "Tajemnicza siła chroni cały obszar..." ]
                                                    }
                                                ],
                                                target:[
                                                    {
                                                        IT:[ "ma non c'&egrave; dubbio che {label.commander@0} si trovi nei dintorni!" ],
                                                        EN:[ "but there is no doubt that {label.commander@0} is nearby!" ],
                                                        PL:[ "ale nie ma wątpliwości, że {label.commander@0} jest w pobliżu!" ]
                                                    },{
                                                        IT:[ "e questo vuol dire solo che {label.commander@0} si trova li!" ],
                                                        EN:[ "and that only means that {label.commander@0} is there!" ],
                                                        PL:[ "a to oznacza tylko, że {label.commander@0} tam jest!" ]
                                                    },{
                                                        IT:[ "di certo {label.commander@0} &egrave; di pattuglia!" ],
                                                        EN:[ "of course {label.commander@0} is on patrol!" ],
                                                        PL:[ "z pewnością {label.commander@0} jest na patrolu!" ]
                                                    }
                                                ],
                                                mission:[
                                                    {
                                                        IT:[ "{label.commander:capital@2} non sar&agrave; facile" ],
                                                        EN:[ "{label.commander:capital@2} won't be easy" ],
                                                        PL:[ "{label.commander:capital@2} nie będzie łatwe" ]
                                                    },{
                                                        IT:[ "{label.commander:capital@2} sar&agrave; dura" ],
                                                        EN:[ "{label.commander:capital@2} won't be hard" ],
                                                        PL:[ "{label.commander:capital@2} nie będzie trudne" ]
                                                    },{
                                                        IT:[ "{label.commander:capital@2} non sar&agrave; una passeggiata" ],
                                                        EN:[ "{label.commander:capital@2} is no walk in the park" ],
                                                        PL:[ "{label.commander:capital@2} to nie przechadzka" ]
                                                    }
                                                ],
                                                advantage:[
                                                    {
                                                        IT:[ "ma infliggerebbe una grave battuta d'arresto ai preparativi del nemico." ],
                                                        EN:[ "but it would seriously set back the enemy's preparations." ],
                                                        PL:[ "ale poważnie opóźniłoby to przygotowania wroga." ]
                                                    },{
                                                        IT:[ "ma non possono tirarsi indietro proprio ora." ],
                                                        EN:[ "but they cannot back down now." ],
                                                        PL:[ "ale nie mogą się teraz wycofać." ]
                                                    },{
                                                        IT:[ "ma &egrave; il momento di rispondere agli attacchi." ],
                                                        EN:[ "but it is time to respond to the attacks." ],
                                                        PL:[ "ale nadszedł czas, aby odpowiedzieć na ataki." ]
                                                    }
                                                ],
                                                go:[
                                                    {
                                                        IT:[ "Non c'&egrave; tempo da perdere!" ],
                                                        EN:[ "There is no time to waste!" ],
                                                        PL:[ "Nie ma czasu do stracenia!" ]
                                                    },{
                                                        IT:[ "Avanti!" ],
                                                        EN:[ "Forward!" ],
                                                        PL:[ "Naprzód!" ]
                                                    },{
                                                        IT:[ "Per il Regno!" ],
                                                        EN:[ "For the Kingdom!" ],
                                                        PL:[ "Za Królestwo!" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                collectAllItems:[
                                                    {
                                                        IT:[ "a eliminare tutte le tane", "raccogliendo tutti i segnalini Corruzione {symbol.corruptionToken}" ],
                                                        EN:[ "to eliminate all the nests", "collecting all the Corruption Tokens {symbol.corruptionToken}" ],
                                                        PL:[ "wyeliminować wszystkie gniazda", "zbierając wszystkie żetony Spaczenia {symbol.corruptionToken}" ],
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            IT:"Le Colonne Magiche",
                                            EN:"The Magic Pillars",
                                            PL:"Magiczne Filary"
                                        },{
                                            EN:"{label.commander:capital@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.enemy@0} {label.menace@0} {label.but@0}. {label.action@0}. {label.place@0} {label.target@0} {label.mission@0} {label.advantage@0} {label.go@0}"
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
                                                        IT:"I Pilastri",
                                                        EN:"The Pillars",
                                                        PL:"Filary"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Distruggere i pilastri magici",
                                                        EN:"Destroy the Magic Pillars",
                                                        PL:"Zniszcz Magiczne Filary"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        EN:"{label.commander:capital@1}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Uccidere {label.commander@1} e fuggire",
                                                        EN:"Kill {label.commander@1} and escape",
                                                        PL:"Zabij {label.commander@1} i uciekaj"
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
                                                        IT:"Generare un Mostro Errante di livello 5 nella Zona del segnalino Tempo {symbol.timeToken} e rimuovere il segnalino. Questo Mostro Errante &egrave; {label.commander@1} e inizier&agrave; ad attivarsi solo una volta aperta la porta con il contorno rosso. Non &egrave; influenzato dagli effetti delle carte Porta.",
                                                        EN:"Spawn a Level 5 Roaming Monster in the Time token Zone {symbol.timeToken} and remove the token. This Roaming Monster is {label.commander@1} and will only start activating once the red-outlined door is opened. It is not affected by the effects of Door cards.",
                                                        PL:"Umieść Grasującego Potwora poziomu 5 w Strefie żetonu Czasu {symbol.timeToken} i usuń żeton. Ten Grasujący Potwór to {label.commander@1} i zacznie się aktywować dopiero po otwarciu drzwi oznaczonych czerwonym obramowaniem. Nie wpływają na niego efekty kart Drzwi."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Generare {label.campaignBoss@0} nella Zona del segnalino Tempo {symbol.timeToken}  e rimuovere il segnalino. Questo Mostro Errante &egrave; {label.commander@1} e inizier&agrave; ad attivarsi solo una volta aperta la porta con il contorno rosso. Non &egrave; influenzato dagli effetti delle carte Porta.",
                                                        EN:"Spawn {label.campaignBoss@0} in the Time token Zone {symbol.timeToken} and remove the token. This Roaming Monster is {label.commander@1} and will only start activating once the red-outlined door is opened. It is not affected by the effects of Door Cards.",
                                                        PL:"Umieść {label.campaignBoss@0} w Strefie żetonu Czasu {symbol.timeToken} i usuń żeton. Ten Grasujący Potwór to {label.commander@1} i zacznie się aktywować dopiero po otwarciu drzwi oznaczonych czerwonym obramowaniem. Nie wpływają na niego efekty kart Drzwi."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Le Aree Magiche",
                                                        EN:"The Magic Zones",
                                                        PL:"Magiczne Strefy"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"L'intero Dungeon &egrave; influenzato dalla magia che emana dai pilastri."+
                                                        "<p>Il pilastro situato sulla tessera {tileLabel.second} d&agrave; un bonus di 1 dado giallo {symbol.yellowDie} a tutti i Nemici che usano un'arma corpo corpo {symbol.rangeMelee}.</p>"+
                                                        "<p>Il pilastro situato sulla tessera {tileLabel.third} d&agrave; un bonus di 1 dado giallo {symbol.yellowDie} a tutti i Nemici che usano un'arma a distanza {symbol.rangeRanged}.</p>"+
                                                        "<p>Il pilastro situato sulla tessera {tileLabel.fourth} d&agrave; un bonus di 1 dado giallo {symbol.yellowDie} a tutti i Nemici che usano la magia {symbol.rangeMagic}.</p>"+
                                                        "<p>La magia di ogni pilastro influenza tutte le tessere del Dungeon e non solo quello su cui si trova il pilastro.</p>",
                                                        EN:"The entire Dungeon is affected by the magic emanating from the pillars."+
                                                        "<p>The pillar on the {tileLabel.second} tile gives a bonus of 1 yellow die {symbol.yellowDie} to all Enemies using a melee weapon {symbol.rangeMelee}.</p>"+
                                                        "<p>The pillar on the {tileLabel.third} tile gives a bonus of 1 yellow die {symbol.yellowDie} to all Enemies using a ranged weapon {symbol.rangeRanged}.</p>"+
                                                        "<p>The pillar on the {tileLabel.fourth} tile gives a bonus of 1 yellow die {symbol.yellowDie} to all Enemies that use magic {symbol.rangeMagic}.</p>"+
                                                        "<p>The magic of each pillar affects all tiles in the Dungeon, not just the one the pillar is on.</p>",
                                                        PL:"Cały loch jest pod wpływem magii emanującej z filarów."+
                                                        "<p>Filar na kafelku {tileLabel.second} daje premię 1 żółtej kości {symbol.yellowDie} wszystkim Wrogom używającym broni do walki wręcz {symbol.rangeMelee}.</p>"+
                                                        "<p>Filar na kafelku {tileLabel.third} daje premię 1 żółtej kości {symbol.yellowDie} wszystkim Wrogom używającym broni dystansowej {symbol.rangeRanged}.</p>"+
                                                        "<p>Filar na kafelku {tileLabel.fourth} daje premię 1 żółtej kości {symbol.yellowDie} wszystkim Wrogom używającym magii {symbol.rangeMagic}.</p>"+
                                                        "<p>Magia każdego filaru wpływa na wszystkie kafelki lochu, nie tylko na ten, na którym stoi filar.</p>"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Eliminare i Pilastri",
                                                        EN:"Eliminate the Pillars",
                                                        PL:"Zniszcz Filary"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Ogni pilastro ha 6 PV, non ha difese e pu&ograve; essere attaccato come un nemico. Una volta distrutto, il pilastro viene rimosso dal tabellone di gioco e il suo effetto non si applica pi&ugrave;.",
                                                        EN:"Each pillar has 6 HP, no defenses, and can be attacked like an enemy. Once destroyed, the pillar is removed from the game board and its effect no longer applies.",
                                                        PL:"Każdy filar ma 6 PŻ, nie ma obrony i można go atakować jak wroga. Po zniszczeniu filar zostaje usunięty z planszy, a jego efekt przestaje obowiązywać."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"Ogni pilastro ha 6 PV, non ha difese e pu&ograve; essere attaccato come un nemico. Una volta distrutto, il pilastro viene rimosso dal tabellone di gioco, tutti gli Eroi guadagnano {label.miniCampaignObjectivesXp:split:4} PE e il suo effetto non si applica pi&ugrave;.",
                                                        EN:"Each pillar has 6 HP, no defenses, and can be attacked like an enemy. Once destroyed, the pillar is removed from the game board, all Heroes gets {label.miniCampaignObjectivesXp:split:4} XP, and its effect no longer applies.",
                                                        PL:"Każdy filar ma 6 PŻ, nie ma obrony i można go atakować jak wroga. Po zniszczeniu filar zostaje usunięty z planszy, wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:4} PD, a jego efekt przestaje obowiązywać."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Le Tane",
                                                        EN:"The Nests",
                                                        PL:"Gniazda"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Un Eroe nella Zona di un segnalino Corruzione {symbol.corruptionToken} pu&ograve; spendere 1 azione per scartarlo e guadagnare 5 PE.",
                                                        EN:"A Hero in a Corruption token {symbol.corruptionToken} Zone can spend 1 action to discard it and gain 5 XP.",
                                                        PL:"Bohater w Strefie żetonu Spaczenia {symbol.corruptionToken} może wydać 1 akcję, aby go odrzucić i zyskać 5 PD."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Un Eroe nella zona di un segnalino Corruzione {symbol.corruptionToken} pu&ograve; spendere 1 azione per scartarlo e pescare un segnalino dal sacchetto dei Tesori.",
                                                        EN:"A Hero in a Corruption token {symbol.corruptionToken} Zone can spend 1 action to discard it and draw a token from the Treasure bag.",
                                                        PL:"Bohater w Strefie żetonu Spaczenia {symbol.corruptionToken} może wydać 1 akcję, aby go odrzucić i dobrać żeton z worka Skarbów."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"La Fuga",
                                                        EN:"The Escape",
                                                        PL:"Ucieczka"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Una volta eliminato {label.commander@1}, qualsiasi Eroe pu&ograve; spendere 1 PM nella Zona del segnalini Obiettivo sul lato colorato per lasciare il Dungeon. Non appena tutti gli Eroi hanno lasciato il Dungeon, {label.questVictory@0}.",
                                                        EN:"Once {label.commander@1} is eliminated, any Hero can spend 1 MP in the Objective marker on the colored side Zone to leave the Dungeon. As soon as all Heroes have left the Dungeon, {label.questVictory@0}.",
                                                        PL:"Gdy {label.commander@1} zostanie wyeliminowany, dowolny Bohater może wydać 1 PR w Strefie żetonu Celu odsłoniętego kolorową stroną, aby opuścić Podziemia. Gdy tylko wszyscy Bohaterowie opuszczą Podziemia, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "path-long" ],
                                            gameMode: [ "eliminateBuffBoss" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "eliminateBuffBoss" ]
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full", "mini" ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms", "collectAllItems" ]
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
                        },{
                            forCampaign:[ ], // Uses large maps and one-shot level cap.
                            type:"cleanBuffBoss",
                            objective:{
                                EN:"Delivery 4 tokens to 2 destinations, beat the boss, and reach the exit to win.",
                                PL:"Dostarcz 4 żetony do 2 miejsc przeznaczenia, pokonaj bossa i dotrzyj do wyjścia, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato all'avventura di Ravaged Mountains \"Les Ge&ocirc;les de Granit\"",
                                EN:"Inspired by the Ravaged Mountains quest \"Les Ge&ocirc;les de Granit\"",
                                PL:"Zainspirowane misją Ravaged Mountains „Les Ge&ocirc;les de Granit”"
                            },
                            suggestedTilesCount:5,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                prisoners:[
                                                    {
                                                        IT:[ "L'Oscurit&agrave; ha molti nemici" ],
                                                        EN:[ "The Darkness has many enemies" ],
                                                        PL:[ "Mrok ma wielu wrogów" ]
                                                    },{
                                                        IT:[ "In molti si oppongono al Male" ],
                                                        EN:[ "Many oppose Evil" ],
                                                        PL:[ "Wielu sprzeciwia się Złu" ]
                                                    },{
                                                        IT:[ "Oltre a voi, molti altri Eroi si sono battuti contro l'Oscurit&agrave;" ],
                                                        EN:[ "Besides you, many other Heroes have fought against the Darkness" ],
                                                        PL:[ "Poza wami wielu innych Bohaterów walczyło z Mrokiem" ]
                                                    }
                                                ],
                                                value:[
                                                    {
                                                        IT:[ "e alcuni valgono pi&ugrave; da vivi che da morti." ],
                                                        EN:[ "and some are worth more alive than dead." ],
                                                        PL:[ "a niektórzy są warci więcej żywi niż martwi." ]
                                                    },{
                                                        IT:[ "e alcuni di loro sono imprigionati e tenuti in vita come trofei." ],
                                                        EN:[ "and some of them are imprisoned and kept alive as trophies." ],
                                                        PL:[ "a niektórzy z nich są więzieni i trzymani przy życiu jako trofea." ]
                                                    },{
                                                        IT:[ "e alcuni di loro sono stati catturati in attesa di essere giustiziati." ],
                                                        EN:[ "and some of them have been captured awaiting execution." ],
                                                        PL:[ "a niektórzy z nich zostali pojmani w oczekiwaniu na egzekucję." ]
                                                    }
                                                ],
                                                discover:[
                                                    {
                                                        IT:[ "Gli Eroi hanno finalmente scoperto la posizione di una delle prigioni in cui sono tenuti." ],
                                                        EN:[ "The Heroes have finally discovered the location of one of the prisons where they are being held." ],
                                                        PL:[ "Bohaterowie w końcu odkryli położenie jednego z więzień, w których są przetrzymywani." ]
                                                    },{
                                                        IT:[ "Un informatore ha mostrato agli Eroi dove sono tenuti prigioneri." ],
                                                        EN:[ "An informant has shown the Heroes where the prisoners are." ],
                                                        PL:[ "Informator wskazał Bohaterom, gdzie są więźniowie." ]
                                                    },{
                                                        IT:[ "Una croce su una mappa costata cara indica una di quelle prigioni." ],
                                                        EN:[ "A cross on a costly map indicates one of those prisons." ],
                                                        PL:[ "Krzyżyk na drogo zdobytej mapie wskazuje jedno z tych więzień." ]
                                                    }
                                                ],
                                                security:[
                                                    {
                                                        IT:[ "Purtroppo, per assicurarsi che non provino a fuggire, {label.keeper@0}" ],
                                                        EN:[ "Unfortunately, to ensure they don't try to escape, {label.keeper@0}" ],
                                                        PL:[ "Niestety, aby nie próbowali uciec, {label.keeper@0}" ]
                                                    },{
                                                        IT:[ "{label.keeper:capital@0} non possono permettersi che fuggano un'altra volta, per cui" ],
                                                        EN:[ "{label.keeper:capital@0} can't afford for them to escape again, so they" ],
                                                        PL:[ "{label.keeper:capital@0} nie mogą pozwolić, by znów uciekli, więc" ]
                                                    },{
                                                        IT:[ "{label.keeper:capital@1} sono stati puniti per la loro ingenuit&agrave;, per cui stavolta" ],
                                                        EN:[ "{label.keeper:capital@1} have been punished for their naivety, so this time they" ],
                                                        PL:[ "{label.keeper:capital@1} zostali ukarani za swoją naiwność, więc tym razem" ]
                                                    }
                                                ],
                                                transform:[
                                                    {
                                                        IT:[ "hanno trasformato i prigionieri in statue di pietra." ],
                                                        EN:[ "have transformed the prisoners into stone statues." ],
                                                        PL:[ "zamienili więźniów w kamienne posągi." ]
                                                    }
                                                ],
                                                mission:[
                                                    {
                                                        IT:[ "Gli Eroi dovranno spezzare questo incantesimo e liberarli!" ],
                                                        EN:[ "The Heroes must break this spell and free them!" ],
                                                        PL:[ "Bohaterowie muszą złamać to zaklęcie i ich uwolnić!" ]
                                                    },{
                                                        IT:[ "Gli Eroi dovranno trovare un modo per liberarli!" ],
                                                        EN:[ "The Heroes must find a way to free them!" ],
                                                        PL:[ "Bohaterowie muszą znaleźć sposób, aby ich uwolnić!" ]
                                                    },{
                                                        IT:[ "Gli Eroi devono liberarli a tutti i costi!" ],
                                                        EN:[ "The Heroes must free them at all costs!" ],
                                                        PL:[ "Bohaterowie muszą ich uwolnić za wszelką cenę!" ]
                                                    }
                                                ],
                                                guardian:[
                                                    {
                                                        IT:[ "il Guardiano", "questo &egrave;", "eliminato" ],
                                                        EN:[ "the Guardian", "this is", "eliminated" ],
                                                        PL:[ "Strażnik", "to jest", "wyeliminowany" ]
                                                    },{
                                                        IT:[ "la Sentinella", "questa &egrave;", "eliminata" ],
                                                        EN:[ "the Sentinel", "this is", "eliminated" ],
                                                        PL:[ "Wartownik", "to jest", "wyeliminowany" ]
                                                    },{
                                                        IT:[ "la Vedetta", "questa &egrave;", "eliminata" ],
                                                        EN:[ "the Lookout", "this is", "eliminated" ],
                                                        PL:[ "Zwiadowca", "to jest", "wyeliminowany" ]
                                                    }
                                                ],
                                                keeper:[
                                                    {
                                                        IT:[ "i Carcerieri", "molti Carcerieri" ],
                                                        EN:[ "the Jailers", "many Jailers" ],
                                                        PL:[ "Strażnicy Więzienni", "wielu Strażników Więziennych" ]
                                                    },{
                                                        IT:[ "i Secondini", "molti Secondini" ],
                                                        EN:[ "the Prison Guards", "many Prison Guards" ],
                                                        PL:[ "Strażnicy Więzienia", "wielu Strażników Więzienia" ]
                                                    },{
                                                        IT:[ "i Custodi", "molti Custodi" ],
                                                        EN:[ "the Keepers", "many Keepers" ],
                                                        PL:[ "Dozorcy", "wielu Dozorców" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            IT:"Il Carcere di Granito",
                                            EN:"The Granite Prison",
                                            PL:"Granitowe Więzienie"
                                        },{
                                            EN:"{label.keeper:capital@0}"
                                        },{
                                            EN:"{label.guardian:capital@0}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.prisoners@0} {label.value@0} {label.discover@0} {label.security@0} {label.transform@0} {label.mission@0}"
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
                                                        IT:"Libera",
                                                        EN:"Free",
                                                        PL:"Uwolnij"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Liberare tutti i prigionieri pietrificati",
                                                        EN:"Free all the petrified prisoners",
                                                        PL:"Uwolnij wszystkich skamieniałych więźniów"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Elimina",
                                                        EN:"Eliminate",
                                                        PL:"Wyeliminuj"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Eliminare {label.guardian@0} e fuggire",
                                                        EN:"Kill {label.guardian@0} and escape",
                                                        PL:"Zabij {label.guardian@0} i uciekaj",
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
                                                        IT:"Posiziona 2 segnalini Salute su ciascun segnalino Obiettivo sul lato grigio.",
                                                        EN:"Place 2 Health tokens on each Objective token on the gray side.",
                                                        PL:"Umieść 2 żetony Zdrowia na każdym żetonie Celu odsłoniętym szarą stroną."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"I Prigionieri",
                                                        EN:"The Prisoners",
                                                        PL:"Więźniowie"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Ciascun segnalino Tempo {symbol.timeToken} rappresenta un prigioniero pietrificato. Qualsiasi Eroe nella sua Zona pu&ograve; spendere 1 azione per raccoglierlo. Pu&ograve; essere scambiato come un oggetto.",
                                                        EN:"Each Time token {symbol.timeToken} represents a petrified prisoner. Any Hero in its Zone can spend 1 action to pick it up. It can be exchanged like an item.",
                                                        PL:"Każdy żeton Czasu {symbol.timeToken} reprezentuje skamieniałego więźnia. Dowolny Bohater w jego Strefie może wydać 1 akcję, aby go podnieść. Można go wymieniać jak przedmiot."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.keeper:capital@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Quando un Eroe apre una porta che conduce ad una Stanza contenente un segnalino Tempo {symbol.timeToken}, pescare normalmente la carta Porta. Oltre alle indicazioni su questa carta, generare un'Orda del livello attuale del Dungeon nella Zona del segnalino Tempo {symbol.timeToken}, anche per le stanze in cui la carta Porta indica l'assenza di nemici.",
                                                        EN:"When a Hero opens a door that leads to a Room containing a Time token {symbol.timeToken}, draw the Door card normally. In addition to the indications on this card, spawn a Horde of the current Dungeon level in the Time token {symbol.timeToken} Zone, even for rooms where the Door card indicates the absence of enemies.",
                                                        PL:"Gdy Bohater otwiera drzwi prowadzące do Komnaty zawierającej żeton Czasu {symbol.timeToken}, dobierz kartę Drzwi normalnie. Poza wskazówkami na tej karcie, przyzwij Hordę na aktualnym poziomie Podziemi w Strefie żetonu Czasu {symbol.timeToken}, nawet w przypadku komnat, w których karta Drzwi wskazuje brak wrogów."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Spezzare la Maledizione",
                                                        EN:"Break the Curse",
                                                        PL:"Złamanie Klątwy"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Un Eroe con almeno un segnalino Tempo {symbol.timeToken} che si trova nella Zona di un segnalino Obiettivo sul lato grigio pu&ograve; spendere 1 azione per spezzare la maledizione di un prigioniero. Per farlo, rimuovere un segnalino Salute da quel segnalino Obiettivo sul lato grigio e scartare 1 segnalino Tempo {symbol.timeToken} dall'Eroe: questo indica che il prigioniero &egrave; stato liberato. Quando un segnalino Obiettivo sul lato grigio non ha pi&ugrave; alcun segnalino Salute viene scartato.",
                                                        EN:"A Hero with at least one Time token {symbol.timeToken} on an Objective token on the gray side Zone can spend 1 action to break one prisoner curse. To do so, remove a Health token from that Objective token on the gray side and discard 1 Time token {symbol.timeToken} from the Hero: this indicates that the prisoner has been freed. When an Objective token on the gray side has no Health tokens left, it is discarded.",
                                                        PL:"Bohater z co najmniej jednym żetonem Czasu {symbol.timeToken}, który znajduje się w Strefie żetonu Celu odsłoniętego szarą stroną, może wydać 1 akcję, aby złamać klątwę jednego więźnia. Aby to zrobić, usuń żeton Zdrowia z tego żetonu Celu odsłoniętego szarą stroną i odrzuć 1 żeton Czasu {symbol.timeToken} od Bohatera: oznacza to, że więzień został uwolniony. Gdy żeton Celu odsłonięty szarą stroną nie ma już żadnych żetonów Zdrowia, zostaje odrzucony."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"I Rinforzi",
                                                        EN:"Reinforcements",
                                                        PL:"Posiłki"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Quando un Eroe apre la porta contrassegnata da un contorno rosso, genera 1 Mostro Errante del livello del Dungeon su ciascuno dei segnalini Corruzione {symbol.corruptionToken} e rimuovi i segnalini.",
                                                        EN:"When a Hero opens the door marked with a red outline, spawn 1 Dungeon level Roaming Monster on each Corruption token {symbol.corruptionToken} and remove the tokens.",
                                                        PL:"Gdy Bohater otwiera drzwi oznaczone czerwonym obramowaniem, przyzwij 1 Grasującego Potwora na poziomie Podziemi na każdym żetonie Spaczenia {symbol.corruptionToken} i usuń te żetony."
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
                                                        IT:"Quando il secondo prigioniero viene liberato, generare un Mostro Errante di livello 5 nella Zona del segnalino Obiettivo sul lato colorato: {label.guardian@1} {label.guardian@0}.",
                                                        EN:"When the second prisoner is freed, spawn a level 5 Roaming Monster in the Objective token on the colored side Zone: {label.guardian@1} {label.guardian@0}.",
                                                        PL:"Gdy drugi więzień zostaje uwolniony, przyzwij Grasującego Potwora poziomu 5 w Strefie żetonu Celu odsłoniętego kolorową stroną: {label.guardian@1} {label.guardian@0}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"La Fuga",
                                                        EN:"The Escape",
                                                        PL:"Ucieczka"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Una volta {label.guardian@2} {label.guardian@0} e salvati tutti i {tokensCount.time} prigionieri, qualsiasi Eroe pu&ograve; spendere 1 PM nella Zona del segnalini Obiettivo sul lato colorato per lasciare il Dungeon. Non appena tutti gli Eroi hanno lasciato il Dungeon, {label.questVictory@0}.",
                                                        EN:"Once {label.guardian@0} is eliminated and all {tokensCount.time} prisoners are freed, any Hero can spend 1 MP in the Objective marker on the colored side Zone to leave the Dungeon. As soon as all Heroes have left the Dungeon, {label.questVictory@0}.",
                                                        PL:"Gdy {label.guardian@0} zostanie wyeliminowany, a wszyscy {tokensCount.time} więźniowie uwolnieni, dowolny Bohater może wydać 1 PR w Strefie żetonu Celu odsłoniętego kolorową stroną, aby opuścić Podziemia. Gdy tylko wszyscy Bohaterowie opuszczą Podziemia, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "largeMaze" ],
                                            gameMode: [ "cleanBuffBoss" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "cleanBuffBoss" ],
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