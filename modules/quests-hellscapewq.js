ModManager.modules.push(function(){

    const
        QUESTVICTORY = [
            {
                IT:[ "la Missione termina con una vittoria", "terminare la Missione con una vittoria" ],
                EN:[ "the Mission ends with a victory", "end the Mission with a victory" ],
                PL:[ "Misja kończy się zwycięstwem", "zakończcie Misję zwycięstwem" ]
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

            id:"quests-hellscapewq",
            needs:[ "quests-default", "md2-hellscape" ],
            provides:[ "quests", "quests-hellscapewq", "untranslated-fr" ],
            label:{
                EN:"MD2: Hellscape Web Quest inspired quest models",
                PL:"MD2: Hellscape Web Quest — inspirowane modele misji"
            },
            content:[
                {
                    type:"quests",
                    data:[
                        {
                            forCampaign:[ "2shots", "full", "nomini" ], // Not enough objectives for mini-campaign
                            forActs:[1,2],
                            forMaps:[0,1],
                            type:"collect",
                            objective:{
                                EN:"One Hero is spreading sickness. Deliver the cure item to a zone safely to win.",
                                PL:"Jeden z Bohaterów roznosi chorobę. Bezpiecznie dostarczcie przedmiot-lekarstwo do strefy, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato alla Web Quest \"The Cure\"",
                                EN:"Inspired by the Web Quest \"The Cure\"",
                                PL:"Zainspirowane Web Questem \"The Cure\""
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                asIf:[
                                                    {
                                                        IT:[ "Come se tutto ci&ograve; che ha causato non bastasse," ],
                                                        EN:[ "As if everything it brought was not enough," ],
                                                        PL:[ "Jakby wszystko, co się dotąd wydarzyło, nie wystarczało," ]
                                                    },{
                                                        IT:[ "Dopo aver distrutto la maggior parte dei villaggi circostanti," ],
                                                        EN:[ "After destroying most of the surrounding villages," ],
                                                        PL:[ "Po zniszczeniu większości okolicznych wiosek," ]
                                                    },{
                                                        IT:[ "La sua sete di distruzione &egrave; implacabile e" ],
                                                        EN:[ "His thirst for destruction is relentless and" ],
                                                        PL:[ "Jego żądza zniszczenia jest nieustępliwa i" ]
                                                    }
                                                ],
                                                problem:[
                                                    {
                                                        IT:[ "La Maledizione opera in modi misteriosi e nefasti.", "ora la Maledizione sta consumando le persone dall'interno attraverso una nuova malattia", "La Maledizione Nefasta", "dalla", "Piaga della Maledizione", "La Maledizione si Diffonde", "della", "Malattia" ],
                                                        EN:[ "The Curse works in mysterious and nefarious ways.", "now the Curse is consuming people from the inside through a new plague", "The Nefarious Curse", "by the", "Plague of the Curse", "The Curse Spreads", "of the", "Plague" ],
                                                        PL:[ "Klątwa działa w tajemniczy i nikczemny sposób.", "teraz Klątwa pożera ludzi od środka poprzez nową zarazę", "Nikczemna Klątwa", "", "Zarazą Klątwy", "Klątwa się Rozprzestrzenia", "", "Zarazy" ]
                                                    },{
                                                        IT:[ "La Melma Nera sembra essere inarrestabile.", "ora ha diffuso una terribile malattia, in grado di consumare qualsiasi essere vivente pochi giorni", "La Malattia della Melma Nera", "dalla", "Malattia della Melma Nera", "La Malattia si Diffonde", "della", "Malattia" ],
                                                        EN:[ "The Black Slime seems to be unstoppable.", "now it has spread a terrible disease, capable of consuming any living being within a few days", "The Disease of the Black Slime", "by the", "Disease of the Black Slime", "The Disease Spreads", "of the", "Disease"],
                                                        PL:[ "Czarna Maź wydaje się nie do powstrzymania.", "teraz rozprzestrzeniła straszliwą chorobę, zdolną pochłonąć każdą żywą istotę w ciągu kilku dni", "Choroba Czarnej Mazi", "", "Chorobą Czarnej Mazi", "Choroba się Rozprzestrzenia", "", "Choroby"]
                                                    },{
                                                        IT:[ "Gli alchimisti hanno perso il controllo della terribile Radice Maligna che stavano studiando.", "ora sta portando una malattia mortale nei villaggi e nelle citt&agrave;, capace di consumare ogni essere vivente", "La Malattia Maligna", "dalla", "Malattia Maligna", "La Malattia si Diffonde", "della", "Malattia" ],
                                                        EN:[ "The alchemists have lost control of the terrible Evil Root they were studying.", "it is now bringing a deadly disease to villages and cities, capable of consuming every living being", "The Evil Disease", "by the" , "Malignant Disease", "The Disease Spreads", "of the", "Disease" ],
                                                        PL:[ "Alchemicy stracili kontrolę nad straszliwym Złym Korzeniem, który badali.", "teraz sprowadza on śmiertelną chorobę do wiosek i miast, zdolną pochłonąć każdą żywą istotę", "Zła Choroba", "" , "Złośliwą Chorobą", "Choroba się Rozprzestrzenia", "", "Choroby" ]
                                                    }
                                                ],
                                                alsoUs:[
                                                    {
                                                        IT:[ "- e gli Eroi non fanno eccezione!" ],
                                                        EN:[ "- and the Heroes are no exception!" ],
                                                        PL:[ "- a Bohaterowie nie są wyjątkiem!" ]
                                                    },{
                                                        IT:[ "- inclusi gli Eroi!" ],
                                                        EN:[ "- including Heroes!" ],
                                                        PL:[ "- w tym Bohaterów!" ]
                                                    },{
                                                        IT:[ "- inclusi noi!" ],
                                                        EN:[ "- including us!" ],
                                                        PL:[ "- w tym nas!" ]
                                                    }
                                                ],
                                                however:[
                                                    {
                                                        IT:[ "Tuttavia," ],
                                                        EN:[ "However," ],
                                                        PL:[ "Jednak," ]
                                                    },{
                                                        IT:[ "Ma non tutto &egrave; perduto... Si dice in giro che" ],
                                                        EN:[ "But all is not lost... Word on the street is that" ],
                                                        PL:[ "Ale nie wszystko stracone... Chodzą słuchy, że" ]
                                                    },{
                                                        IT:[ "Ma," ],
                                                        EN:[ "But," ],
                                                        PL:[ "Ale," ]
                                                    }
                                                ],
                                                where:[
                                                    {
                                                        IT:[ "nel profondo di un sotterraneo creduto perduto," ],
                                                        EN:[ "deep down in a believed-to-be-lost dungeon," ],
                                                        PL:[ "głęboko w podziemiach uważanych za zaginione," ]
                                                    },{
                                                        IT:[ "in un antico tempio," ],
                                                        EN:[ "in an ancient temple," ],
                                                        PL:[ "w starożytnej świątyni," ]
                                                    },{
                                                        IT:[ "sul luogo di un oscuro rituale," ],
                                                        EN:[ "to the site of a dark ritual," ],
                                                        PL:[ "w miejscu mrocznego rytuału," ]
                                                    }
                                                ],
                                                cure:[
                                                    {
                                                        IT:[ "sembra che uno stregone abbia lasciato una sorta di cura.", "Cura", "la", "nella Zona della Cura", "cura" ],
                                                        EN:[ "a sorcerer seems to have left behind some sort of cure.", "Cure", "the", "in the Cure's Zone", "cure" ],
                                                        PL:[ "wydaje się, że pewien czarnoksiężnik zostawił po sobie coś w rodzaju lekarstwa.", "Lekarstwo", "", "w Strefie Lekarstwa", "lekarstwo" ]
                                                    },{
                                                        IT:[ "sembra che un cultista abbia dimenticato una qualche pozione curativa.", "Pozione", "la", "nella Zona della Pozione", "pozione" ],
                                                        EN:[ "it seems like a cultist forgot some healing potion.", "Potion", "the", "in the Potion's Zone", "potion" ],
                                                        PL:[ "wygląda na to, że pewien kultysta zapomniał jakiejś leczniczej mikstury.", "Mikstura", "", "w Strefie Mikstury", "miksturę" ]
                                                    },{
                                                        IT:[ "pare sia stata abbandonata una fiala contenente una cura miracolosa.", "Fiala", "la", "nella Zona della Fiala", "fiala" ],
                                                        EN:[ "it seems a vial containing a miracle cure has been abandoned.", "Vial", "the", "in the Vial's Zone", "vial" ],
                                                        PL:[ "wygląda na to, że porzucono fiolkę zawierającą cudowne lekarstwo.", "Fiolka", "", "w Strefie Fiolki", "fiolkę" ]
                                                    }
                                                ],
                                                whatToDo:[
                                                    {
                                                        IT:[ "Il piano sembra semplice:" ],
                                                        EN:[ "The plan seems simple:" ],
                                                        PL:[ "Plan wydaje się prosty:" ]
                                                    },{
                                                        IT:[ "Non dobbiamo fare altro da fare che" ],
                                                        EN:[ "All we have to do is" ],
                                                        PL:[ "Wszystko, co musimy zrobić, to" ]
                                                    },{
                                                        IT:[ "Il nostro obiettivo &egrave; chiaro:" ],
                                                        EN:[ "Our goal is clear:" ],
                                                        PL:[ "Nasz cel jest jasny:" ]
                                                    }
                                                ],
                                                plan:[
                                                    {
                                                        IT:[ "prendere {label.cure@2} {label.cure@4} e scappare!" ],
                                                        EN:[ "grab {label.cure@2} {label.cure@4} and leave!" ],
                                                        PL:[ "zdobyć {label.cure@2} {label.cure@4} i uciec!" ]
                                                    },{
                                                        IT:[ "trovare {label.cure@2} {label.cure@4} sopravvivere fino all'uscita!" ],
                                                        EN:[ "find {label.cure@2} {label.cure@4} survive to the exit!" ],
                                                        PL:[ "znaleźć {label.cure@2} {label.cure@4} i przetrwać do wyjścia!" ]
                                                    },{
                                                        IT:[ "raggiungere l'uscita del Dungeon con {label.cure@2} {label.cure@4} in mano e tutti interi!" ],
                                                        EN:[ "reach the exit of the Dungeon with {label.cure@2} {label.cure@4} in hand and in one piece!" ],
                                                        PL:[ "dotrzeć do wyjścia z Podziemi, niosąc {label.cure@2} {label.cure@4} i w jednym kawałku!" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                noInfection:[
                                                    {
                                                        IT:[ "ridurre l'infezione {label.problem@6} {label.problem@7}", "con 1 solo Eroe infettato {label.problem@3} {label.problem@4}" ],
                                                        EN:[ "reduce the infection {label.problem@6} {label.problem@7}", "with just 1 Hero infected {label.problem@3} {label.problem@4}" ],
                                                        PL:[ "zmniejszyć infekcję {label.problem@6} {label.problem@7}", "przy tylko 1 zainfekowanym Bohaterze {label.problem@3} {label.problem@4}" ],
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.cure:capital@2} {label.cure@1}"
                                        },{
                                            EN:"{label.problem@2}"
                                        },{
                                            EN:"{label.problem@5}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.problem@0} {label.asIf@0} {label.problem@1} {label.alsoUs@0} {label.however@0} {label.where@0} {label.cure@0} {label.whatToDo@0} {label.plan@0}"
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
                                            PL:"Wykonajcie cele w podanej kolejności:"
                                        }
                                    ],
                                    rules:[
                                        [
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Cercare e Proteggere {label.cure@2} {label.cure@1}",
                                                        EN:"Find and Protect {label.cure@2} {label.cure@1}",
                                                        PL:"Znajdź i Chroń {label.cure@2} {label.cure@1}",
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Raccogli {label.cure@2} {label.cure@1} e non farti mettere KO mentre la trasporti",
                                                        EN:"Pick up {label.cure@2} {label.cure@1} and don't get KO'd while carrying it",
                                                        PL:"Podnieś {label.cure@2} {label.cure@1} i nie daj się znokautować, gdy je niesiesz"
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
                                                        IT:"Tutti gli Eroi devono uscire dal Dungeon",
                                                        EN:"All Heroes must exit the Dungeon",
                                                        PL:"Wszyscy Bohaterowie muszą opuścić Podziemia"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.problem@2}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Prima di iniziare la partita, i giocatori scelgono 1 Eroe che verr&agrave; infettato {label.problem@3} {label.problem@4}. Posiziona un segnalino {symbol.corruptionToken} sulla Plancia di quell'Eroe per contrassegnarlo. Gli Eroi Infetti subiscono 1 Ferita all'inizio di ogni loro turno.",
                                                        EN:"Before starting the game, players choose 1 Hero to start infected {label.problem@3} {label.problem@4}. Place a {symbol.corruptionToken} token on that Hero's dashboard to mark this. Infected Heroes take 1 Wound at the start of each of their turns.",
                                                        PL:"Przed rozpoczęciem gry gracze wybierają 1 Bohatera, który rozpoczyna zainfekowany {label.problem@3} {label.problem@4}. Umieśćcie żeton {symbol.corruptionToken} na Planszy tego Bohatera, aby to zaznaczyć. Zainfekowani Bohaterowie otrzymują 1 Ranę na początku każdej swojej tury."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.problem@5}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Alla fine del turno di qualsiasi Eroe, se c'&egrave; almeno un Eroe infetto che condivide una Zona con Eroi non infetti, anche quegli Eroi non infetti vengono infettati {label.problem@3} {label.problem@4} (posizionare 1 segnalino {symbol.corruptionToken} sulla loro Plancia dell'Eroe per indicarlo), e da ora in poi subiscono anche loro gli effetti {label.problem@6} {label.problem@7}.",
                                                        EN:"At the end of any Hero's turn, if there is at least one infected Hero sharing a Zone with non-infected Heroes, those non-infected Heroes also become infected {label.problem@3} {label.problem@4} (place 1 {symbol.corruptionToken} token on their Hero's Dashboard to mark this), and from now on they suffer the Plague's effects as well.",
                                                        PL:"Na końcu tury dowolnego Bohatera, jeśli co najmniej jeden zainfekowany Bohater dzieli Strefę z niezainfekowanymi Bohaterami, ci niezainfekowani Bohaterowie również zostają zainfekowani {label.problem@3} {label.problem@4} (umieśćcie 1 żeton {symbol.corruptionToken} na ich Planszy Bohatera, aby to zaznaczyć) i od teraz również cierpią z powodu efektów Zarazy."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.cure:capital@2} {label.cure@1}..."
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo con il lato colorato a faccia in su rappresentano {label.cure@2} {label.cure@1}. Qualsiasi Eroe che si trova {label.cure@3} pu&ograve; spendere 1 MP per raccoglierla e guadagnare immediatamente 5 PE. {label.cure:capital@2} {label.cure@1} pu&ograve; essere scambiata come un oggetto.",
                                                        EN:"The color-side-up Objective tokens represent {label.cure@2} {label.cure@1}. Any Hero standing {label.cure@3} may spend 1 MP to pick it up and immediately gain 5 XP. {label.cure:capital@2} {label.cure@1} may be traded as an item.",
                                                        PL:"Żetony Celu odsłonięte kolorową stroną reprezentują {label.cure@2} {label.cure@1}. Dowolny Bohater stojący {label.cure@3} może wydać 1 PR, aby je podnieść i natychmiast zdobyć 5 PD. {label.cure:capital@2} {label.cure@1} można wymieniać jak przedmiot."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo con il lato colorato a faccia in su rappresentano {label.cure@2} {label.cure@1}. Qualsiasi Eroe che si trova {label.cure@3} pu&ograve; spendere 1 MP per raccoglierla. {label.cure:capital@2} {label.cure@1} pu&ograve; essere scambiata come un oggetto.",
                                                        EN:"The color-side-up Objective tokens represent {label.cure@2} {label.cure@1}. Any Hero standing {label.cure@3} may spend 1 MP to pick it up. {label.cure:capital@2} {label.cure@1} may be traded as an item.",
                                                        PL:"Żetony Celu odsłonięte kolorową stroną reprezentują {label.cure@2} {label.cure@1}. Dowolny Bohater stojący {label.cure@3} może wydać 1 PR, aby je podnieść. {label.cure:capital@2} {label.cure@1} można wymieniać jak przedmiot."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"...&egrave; Fragile",
                                                        EN:"...is Fragile",
                                                        PL:"...jest Delikatne"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Se un Eroe viene messo KO mentre trasporta {label.cure@2} {label.cure@1}, la Missione termina con la sconfitta.",
                                                        EN:"If a Hero is KO'd while carrying {label.cure@2} {label.cure@1}, the Mission ends in defeat.",
                                                        PL:"Jeśli Bohater zostanie znokautowany, niosąc {label.cure@2} {label.cure@1}, Misja kończy się porażką."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Fuga!",
                                                        EN:"Escape!",
                                                        PL:"Ucieczka!"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Dopo che {label.cure@2} {label.cure@1} &egrave; stata raccolta, qualsiasi Eroe pu&ograve; spendere 1 PM nella Zona del segnalini Obiettivo grigio per lasciare il Dungeon. Non appena tutti gli Eroi hanno lasciato il Dungeon, {label.questVictory@0}.",
                                                        EN:"After {label.cure@2} {label.cure@1} has been picked up, any Hero may spend 1 MP in the gray Objective token Zone to leave the Dungeon. As soon as all Heroes have left the Dungeon, {label.questVictory@0}.",
                                                        PL:"Po podniesieniu {label.cure@2} {label.cure@1} dowolny Bohater może wydać 1 PR w Strefie szarego żetonu Celu, aby opuścić Podziemia. Gdy tylko wszyscy Bohaterowie opuszczą Podziemia, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "pathToRooms" ],
                                            gameMode: [ "theCure" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "noBridges" ],
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full" ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms", "noInfection" ]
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
                                                    IT:"Eliminare {boss.bossBadName@0}, che blocca la fuga degli Eroi",
                                                    EN:"Eliminate {boss.bossBadName@0}, which blocks the Heroes escape",
                                                    PL:"Wyeliminujcie {boss.bossBadName@0}, który blokuje Bohaterom ucieczkę",
                                                }
                                            }
                                        ],
                                        preparation:{
                                            IT:"<p>Rimuovere tutti i segnalini Obiettivo e {symbol.corruptionToken} dall'inventario degli Eroi. {label.problem:capital@2} non ha pi&ugrave; effetto.</p>",
                                            EN:"<p>Remove all Objective and {symbol.corruptionToken} tokens from the Heroes' inventories. {label.problem:capital@2} has no longer effect.</p>",
                                            PL:"<p>Usuńcie wszystkie żetony Celu i {symbol.corruptionToken} z ekwipunku Bohaterów. {label.problem:capital@2} nie ma już efektu.</p>"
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
                            forCampaign:[ ], // Uses specific level mobs
                            type:"grind",
                            objective:{
                                EN:"Eliminate very strong Mob Leaders to win.",
                                PL:"Wyeliminuj bardzo silnych Dowódców Zgrai, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato alla Web Quest \"Ruthless Leaders\"",
                                EN:"Inspired by the Web Quest \"Ruthless Leaders\"",
                                PL:"Zainspirowane Web Questem \"Ruthless Leaders\""
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                cause:[
                                                    {
                                                        IT:[ "Sappiamo che l'Oscurit&agrave;", "Oscura", "Oscuri", "il Signore dell'Oscurit&agrave;" ],
                                                        EN:[ "We know that the Darkness", "Dark", "Dark", "the Lord of the Darkness" ],
                                                        PL:[ "Wiemy, że Mrok", "Mroczny", "Mroczni", "Władca Mroku" ]
                                                    },{
                                                        IT:[ "I Sacerdoti raccontano che l'Antico Monolite", "Arcana", "Arcani", "il Custode del Monolite" ],
                                                        EN:[ "The Priests say that the Ancient Monolith", "Arcane", "Arcane", "the Monolith Keeper" ],
                                                        PL:[ "Kapłani mówią, że Pradawny Monolit", "Tajemna", "Tajemni", "Strażnik Monolitu" ]
                                                    },{
                                                        IT:[ "Lo abbiamo visto troppe volte. La Piaga Nera", "Corrotta", "Corrotti", "la Genesi della Piaga Nera" ],
                                                        EN:[ "We've seen it too many times. The Black Plague", "Corrupted", "Corrupted", "the Black Plague Genesis" ],
                                                        PL:[ "Widzieliśmy to zbyt wiele razy. Czarna Zaraza", "Skażona", "Skażeni", "Zarodek Czarnej Zarazy" ]
                                                    }
                                                ],
                                                effect:[
                                                    {
                                                        IT:[ "ha il potere di corrompere e trasformare chiunque tocchi in mostri malvagi." ],
                                                        EN:[ "has the power to corrupt and transform anyone it touches into evil monsters." ],
                                                        PL:[ "ma moc, by paczyć i przemieniać każdego, kogo dotknie, w złe potwory." ]
                                                    },{
                                                        IT:[ "riesce a impadronirsi delle anime, trasformando ogni essere vivente in belve senza senno." ],
                                                        EN:[ "manages to take over souls, transforming every living being into a senseless beast." ],
                                                        PL:[ "potrafi zawładnąć duszami, przemieniając każdą żywą istotę w bezmyślną bestię." ]
                                                    },{
                                                        IT:[ "si nutre del senno dei viventi, lasciando solo un guscio vuoto." ],
                                                        EN:[ "feeds on the wisdom of the living, leaving only an empty shell." ],
                                                        PL:[ "żywi się rozumem żywych, pozostawiając jedynie pustą skorupę." ]
                                                    }
                                                ],
                                                but:[
                                                    {
                                                        IT:[ "Ma alcune creature sembrano nate malvagie, quindi diventano ancora pi&ugrave; crudeli e brutali.", "Progenie" ],
                                                        EN:[ "But some creatures just seem to be born evil, so they become even more cruel and brutal.", "Spawn" ],
                                                        PL:[ "Ale niektóre stworzenia zdają się rodzić złe, więc stają się jeszcze okrutniejsze i bardziej brutalne.", "Pomiot" ]
                                                    },{
                                                        IT:[ "Ma alcune creature ne hanno un piccolo frammento nel cuore, diventando creature spietate.", "Ferita" ],
                                                        EN:[ "But some creatures have a small fragment of it in their hearts, becoming ruthless creatures.", "Wound" ],
                                                        PL:[ "Ale niektóre stworzenia mają jego mały fragment w sercach, stając się bezlitosnymi istotami.", "Rana" ]
                                                    },{
                                                        IT:[ "Ma alcune creature riescono a mantenere il controllo di se stessi, diventando freddi e sadici assassini.", "Coscienza" ],
                                                        EN:[ "But some creatures manage to maintain control of themselves, becoming cold and sadistic killers.", "Consciousness" ],
                                                        PL:[ "Ale niektóre stworzenia potrafią zachować nad sobą kontrolę, stając się zimnymi i sadystycznymi zabójcami.", "Świadomość" ]
                                                    }
                                                ],
                                                enemies:[
                                                    {
                                                        IT:[ "&egrave; qui che si possono trovare questi spietati portatori di morte", "Portatori" ],
                                                        EN:[ "It is here that these ruthless bringers of death can be found,", "Bringers" ],
                                                        PL:[ "To tutaj można znaleźć tych bezlitosnych zwiastunów śmierci,", "Zwiastuni" ]
                                                    },{
                                                        IT:[ "Qu&igrave; si radunano questi terribili assassini", "Assassini" ],
                                                        EN:[ "Here these terrible murderers gather,", "Murderers" ],
                                                        PL:[ "Tutaj gromadzą się ci straszliwi mordercy,", "Mordercy" ]
                                                    },{
                                                        IT:[ "Questo &egrave; il covo di questi orribili criminali", "Criminali" ],
                                                        EN:[ "Here these terrible criminals gather,", "Criminals" ],
                                                        PL:[ "Tutaj gromadzą się ci straszliwi zbrodniarze,", "Zbrodniarze" ]
                                                    }
                                                ],
                                                doing:[
                                                    {
                                                        IT:[ "alla guida dei loro servitori." ],
                                                        EN:[ "leading their minions around." ],
                                                        PL:[ "prowadząc za sobą swoich Popleczników." ]
                                                    },{
                                                        IT:[ "seguiti dai loro di sottoposti." ],
                                                        EN:[ "followed by their subordinates." ],
                                                        PL:[ "śledzeni przez swoich podwładnych." ]
                                                    },{
                                                        IT:[ "circondati dai loro fedeli gregari." ],
                                                        EN:[ "surrounded by their faithful followers." ],
                                                        PL:[ "otoczeni swoimi wiernymi poplecznikami." ]
                                                    }
                                                ],
                                                evaluate:[
                                                    {
                                                        IT:[ "Saranno pure un po' pi&ugrave; forti," ],
                                                        EN:[ "They might be a bit stronger," ],
                                                        PL:[ "Może i są nieco silniejsi," ]
                                                    },{
                                                        IT:[ "Possono fare molta paura..." ],
                                                        EN:[ "They can be very scary..." ],
                                                        PL:[ "Potrafią napędzić strachu..." ]
                                                    },{
                                                        IT:[ "Sembrano difficili da eliminare," ],
                                                        EN:[ "They seem difficult to eliminate," ],
                                                        PL:[ "Wydają się trudni do wyeliminowania," ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                come:[
                                                    {
                                                        IT:[ "ma arriveremo preparati ad affrontarli." ],
                                                        EN:[ "but we will come prepared for them." ],
                                                        PL:[ "ale przyjdziemy na nich przygotowani." ]
                                                    },{
                                                        IT:[ "ma noi non saremo certo da meno." ],
                                                        EN:[ "but we will certainly not be outdone." ],
                                                        PL:[ "ale my z pewnością nie damy się prześcignąć." ]
                                                    },{
                                                        IT:[ "ma sapremo dare filo da torcere." ],
                                                        EN:[ "but we will be able to give them a hard time." ],
                                                        PL:[ "ale damy im się we znaki." ]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            IT:"La {label.but:capital@1} {label.cause:capital@1}",
                                            EN:"The {label.cause:capital@1} {label.but:capital@1}",
                                            PL:"{label.cause:capital@1} {label.but:capital@1}"
                                        },{
                                            IT:"{label.enemies:capital@1} {label.cause:capital@2}",
                                            EN:"{label.cause:capital@2} {label.enemies:capital@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.cause@0} {label.effect@0} {label.but@0} {label.enemies@0} {label.doing@0} {label.evaluate@0} {label.come@0}"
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
                                                        IT:"Sconfiggere i Comandanti",
                                                        EN:"Defeat the Leaders",
                                                        PL:"Pokonaj Dowódców"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Uccidere 2 Comandanti di livello 5",
                                                        EN:"Kill 2 Level 5 Leaders",
                                                        PL:"Zabij 2 Dowódców na 5 poziomie"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Inizio Rapido",
                                                        EN:"Jumpstart",
                                                        PL:"Szybki Start"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Tutti gli eroi iniziano con 5 PE. Prima del primo round, esegui una Fase di Avanzamento, quindi gli eroi iniziano la prima Fase degli Eroi al livello 2.",
                                                        EN:"All Heroes start with 5 XP. Before the first round, perform a Level Up Phase, so Heroes start the 1st Hero Phase at Level 2.",
                                                        PL:"Wszyscy Bohaterowie zaczynają z 5 PD. Przed pierwszą rundą wykonajcie Fazę Awansu, więc Bohaterowie rozpoczynają 1. Fazę Bohaterów na 2 poziomie."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Comandanti Spietati",
                                                        EN:"Ruthless Leaders",
                                                        PL:"Bezlitośni Dowódcy"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I Comandanti di questo Dungeon sono pi&ugrave; brutali del solito. Invece del normale ammontare di Salute, i Comandanti ne hanno il doppio. Inoltre, se possibile, i Comandanti tirano sempre +1 {symbol.blackDie} in difesa e in attacco. Quando un Comandante viene ucciso, ogni Eroe guadagna 4 PE, invece dei soliti 2 PE. "+
                                                            "Una volta uccisi 2 Comandanti di livello 5, {label.questVictory@0}",
                                                        EN:"The Leaders of this Dungeon are more brutal than usual. Instead of their regular Health, Leaders have twice the amount of Health. Also, if possible, Leaders always roll +1 {symbol.blackDie} to defense and attack. When a Leader is killed, each Hero gains 4 XP, instead of the usual 2 XP. "+
                                                            "When 2 Level 5 Leaders have been killed, {label.questVictory@0}",
                                                        PL:"Dowódcy w tych Podziemiach są brutalniejsi niż zwykle. Zamiast normalnego Zdrowia, Dowódcy mają go dwukrotnie więcej. Ponadto, jeśli to możliwe, Dowódcy zawsze rzucają +1 {symbol.blackDie} w obronie i ataku. Gdy Dowódca zostaje zabity, każdy Bohater zdobywa 4 PD zamiast zwykłych 2 PD. "+
                                                            "Gdy zabijecie 2 Dowódców na 5 poziomie, {label.questVictory@0}"
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "roaming" ],
                                            gameMode: [ "arena" ],
                                            difficulty:[ "hard" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "square" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "noBridges" ],
                                        }
                                    ],
                                    boss:{
                                        rules:[
                                            {
                                                type:"objective",
                                                name:{
                                                    IT:"Sconfiggere {label.cause@3}",
                                                    EN:"Defeat {label.cause@3}",
                                                    PL:"Pokonaj {label.cause@3}",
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
                        },
                        {
                            forCampaign:[ "2shots", "full", "mini" ],
                            forActs:[1,2],
                            forMaps:[2],
                            type:"collect",
                            objective:{
                                EN:"Some zones apply element effects to Heroes. Eliminate a strong Roaming Monster to win.",
                                PL:"Niektóre strefy nakładają efekty żywiołów na Bohaterów. Wyeliminuj silnego Grasującego Potwora, aby wygrać."
                            },
                            variants:{
                                EN:"With custom fire/frost variants.",
                                PL:"Z własnymi wariantami ognia/mrozu."
                            },
                            by:{
                                IT:"Ispirato alla Web Quest \"Into the Flames of Hell\"",
                                EN:"Inspired by the Web Quest \"Into the Flames of Hell\"",
                                PL:"Zainspirowane Web Questem \"Into the Flames of Hell\""
                            },
                            suggestedTilesCount:3,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                hazard:[
                                                    {
                                                        IT:[
                                                            "fire", "{symbol.fireToken}"," Gli eroi tirano {symbol.orangeDie} invece di {symbol.yellowDie} durante la risoluzione del {symbol.fireToken}.",
                                                            "il Signore Ardente", "La stanza del Signore Ardente", "L'influsso del Signore Ardente",
                                                            "il Dominatore del Fuoco", "La stanza del Dominatore del Fuoco", "Il Dominio del Fuoco",
                                                            "il Demone Fiammeggiante", "La stanza del Demone Fiammeggiante", "L'influsso Fiammeggiante",
                                                            "dalle fiamme", "in fiamme", "le fiamme si allarghino su tutta la capitale", "il fuoco",
                                                            "divorando ogni cosa", "al caldo", "a respirare",
                                                            "di quelle fiamme", "di Fuoco",
                                                            "Braceri", "Bracere", "il Fuoco",
                                                            "va a Fuoco",
                                                            "estinguere", "Estinguere", "estinguendo"
                                                        ],
                                                        EN:[
                                                            "fire", "{symbol.fireToken}", " Heroes roll {symbol.orangeDie} instead of {symbol.yellowDie} when resolving {symbol.fireToken}.",
                                                            "the Fiery Lord", "the Fiery Lord's Chamber", "The Fiery Lord's Presence",
                                                            "the Firebender", "The Firebender's Room", "Firebending",
                                                            "the Flaming Demon", "The Flaming Demon's Room", "The Flaming Influence",
                                                            "by flames", "on fire", "the flames from spreading throughout the capital", "the fire",
                                                            "devouring everything", "to the heat", "breathe",
                                                            "of those scorching flames", "Fire",
                                                            "Braziers", "Brazier", "the Fire",
                                                            "is on Fire",
                                                            "extinguish", "Quench",
                                                            "a", "extinguishing"
                                                        ],
                                                        PL:[
                                                            "fire", "{symbol.fireToken}", " Bohaterowie rzucają {symbol.orangeDie} zamiast {symbol.yellowDie} podczas rozpatrywania {symbol.fireToken}.",
                                                            "Ognisty Władca", "Komnata Ognistego Władcy", "Obecność Ognistego Władcy",
                                                            "Zaklinacz Ognia", "Komnata Zaklinacza Ognia", "Zaklinanie Ognia",
                                                            "Płonący Demon", "Komnata Płonącego Demona", "Płomienny Wpływ",
                                                            "przez płomienie", "w ogniu", "rozprzestrzenieniu się płomieni po całej stolicy", "ogień",
                                                            "pochłaniając wszystko", "do żaru", "oddychać",
                                                            "tych piekących płomieni", "Ognia",
                                                            "Paleniska", "Palenisko", "Ogień",
                                                            "płoną",
                                                            "ugasić", "Ugaś",
                                                            "", "gasząc"
                                                        ]
                                                    },{
                                                        IT:[
                                                            "frost", "{symbol.frostToken}","",
                                                            "il Signore del Gelo", "La stanza del Signore del Gelo", "L'influsso del Signore del Gelo",
                                                            "il Dominatore Gelido", "La stanza del Dominatore Gelido", "Il Dominio del Gelo",
                                                            "il Demone Gelido", "La stanza del Demone Gelido", "L'influsso Gelido",
                                                            "dal gelo", "nella morsa del ghiaccio", "il ghiaccio invada la capitale", "il ghiaccio",
                                                            "immobilizzando ogni cosa", "al gelo", "a muoversi",
                                                            "di quel gelo", "di Ghiaccio",
                                                            "Cumuli di Ghiaccio", "Cumulo di Ghiaccio", "il Ghiaccio",
                                                            "&egrave; Ghiacciato",
                                                            "frantumare", "Frantumare", "frantumando"
                                                        ],
                                                        EN:[
                                                            "frost", "{symbol.frostToken}","",
                                                            "the Frost Lord", "the Frost Lord's Chamber", "The Frost Lord's Presence",
                                                            "the Frostbender", "The Frostbender's room", "Frostbending",
                                                            "the Frost Demon", "The Frost Demon's Room", "The Frosting Influence",
                                                            "by frost", "in the grip of the ice", "the ice invades the capital", "the ice",
                                                            "immobilizing everything", "to the freeze", "to move",
                                                            "of that frost", "Ice",
                                                            "Heaps of Ice", "Heap of Ice", "the Ice",
                                                            "is Frozen",
                                                            "shatter", "Shatter",
                                                            "an", "shattering"
                                                        ],
                                                        PL:[
                                                            "frost", "{symbol.frostToken}","",
                                                            "Władca Mrozu", "Komnata Władcy Mrozu", "Obecność Władcy Mrozu",
                                                            "Zaklinacz Mrozu", "Komnata Zaklinacza Mrozu", "Zaklinanie Mrozu",
                                                            "Demon Mrozu", "Komnata Demona Mrozu", "Lodowaty Wpływ",
                                                            "przez mróz", "w uścisku lodu", "zalaniu stolicy przez lód", "lód",
                                                            "unieruchamiając wszystko", "do chłodu", "się poruszać",
                                                            "tego mrozu", "Lodu",
                                                            "Stosy Lodu", "Stos Lodu", "Lód",
                                                            "są zamarznięte",
                                                            "skruszyć", "Skrusz",
                                                            "", "krusząc"
                                                        ]
                                                    }
                                                ],
                                                place:[
                                                    {
                                                        IT:[ "Gli angoli pi&ugrave; oscuri dell'Aldil&agrave; sono consumati {label.hazard@12}.", "Per continuare la loro incursione nell'Aldil&agrave;," ],
                                                        EN:[ "The darkest corners of Afterlife are consumed {label.hazard@12}.", "To continue their incursion on Afterlife," ],
                                                        PL:[ "Najmroczniejsze zakątki Zaświatów zostały pochłonięte {label.hazard@12}.", "Aby kontynuować swoją inwazję na Zaświaty," ]
                                                    },{
                                                        IT:[ "Il tempio al centro della citt&agrave; &egrave; {label.hazard@13}.", "Per evitare che {label.hazard@14}," ],
                                                        EN:[ "The temple in the center of the city is {label.hazard@13}.", "To prevent {label.hazard@14}," ],
                                                        PL:[ "Świątynia w centrum miasta jest {label.hazard@13}.", "Aby zapobiec {label.hazard@14}," ]
                                                    },{
                                                        IT:[ "I rintocchi di una campana echeggiano per i corridoi. In un attimo, il dungeon &egrave; invaso {label.hazard@12}.", "Prima che gli Eroi possano fuggire," ],
                                                        EN:[ "The tolling of a bell echoes through the corridors. In an instant, the dungeon is engulfed {label.hazard@12}.", "Before the Heroes can escape," ],
                                                        PL:[ "Bicie dzwonu niesie się echem po korytarzach. W jednej chwili Podziemia zostają pochłonięte {label.hazard@12}.", "Zanim Bohaterowie zdołają uciec," ]
                                                    }
                                                ],
                                                flames:[
                                                    {
                                                        IT:[ "{label.hazard:capital@15} corre lungo i corridoi e le pareti." ],
                                                        EN:[ "{label.hazard:capital@15} runs along the corridors and walls." ],
                                                        PL:[ "{label.hazard:capital@15} pełznie wzdłuż korytarzy i ścian." ]
                                                    },{
                                                        IT:[ "{label.hazard:capital@15} sembra serpeggiare ovunque, {label.hazard@16}." ],
                                                        EN:[ "{label.hazard:capital@15} seems to snake everywhere, {label.hazard@16}." ],
                                                        PL:[ "{label.hazard:capital@15} zdaje się pełzać wszędzie, {label.hazard@16}." ]
                                                    },{
                                                        IT:[ "{label.hazard:capital@15} sta inghiottendo ogni cosa senza piet&agrave;." ],
                                                        EN:[ "{label.hazard:capital@15} is consuming everything with no mercy." ],
                                                        PL:[ "{label.hazard:capital@15} pochłania wszystko bez litości." ]
                                                    }
                                                ],
                                                enemies:[
                                                    {
                                                        IT:[ "Le creature dell'Oscurit&agrave; sono abituate {label.hazard@17}," ],
                                                        EN:[ "Creatures from Darkness are used {label.hazard@17}," ],
                                                        PL:[ "Stworzenia z Mroku są przywykłe {label.hazard@17}," ]
                                                    },{
                                                        IT:[ "Un incantesimo di protezione difende i mostri," ],
                                                        EN:[ "A protection spell defends the monsters," ],
                                                        PL:[ "Zaklęcie ochronne broni potwory," ]
                                                    },{
                                                        IT:[ "I nemici sembrano non subire alcun effetto," ],
                                                        EN:[ "Enemies appear to be unaffected," ],
                                                        PL:[ "Wrogowie zdają się niewrażliwi," ]
                                                    }
                                                ],
                                                suffer:[
                                                    {
                                                        IT:[ "ma gli Eroi resistono a fatica." ],
                                                        EN:[ "but the Heroes barely resist." ],
                                                        PL:[ "ale Bohaterowie ledwo wytrzymują." ]
                                                    },{
                                                        IT:[ "ma gli Eroi riescono a malapena {label.hazard@18}." ],
                                                        EN:[ "but the Heroes can barely {label.hazard@18}." ],
                                                        PL:[ "ale Bohaterowie ledwo mogą {label.hazard@18}." ]
                                                    },{
                                                        IT:[ "ma gli Eroi sono invece in gran difficolt&agrave;." ],
                                                        EN:[ "but the Heroes are instead in great difficulty." ],
                                                        PL:[ "ale Bohaterowie mają za to wielkie trudności." ]
                                                    }
                                                ],
                                                objective:[
                                                    {
                                                        IT:[ "gli Eroi devono sconfiggere la fonte {label.hazard@19}" ],
                                                        EN:[ "the Heroes must defeat the source {label.hazard@19}" ],
                                                        PL:[ "Bohaterowie muszą pokonać źródło {label.hazard@19}" ]
                                                    },{
                                                        IT:[ "gli Eroi devono eliminare il responsabile" ],
                                                        EN:[ "the Heroes must eliminate the person responsible" ],
                                                        PL:[ "Bohaterowie muszą wyeliminować winowajcę" ]
                                                    },{
                                                        IT:[ "gli Eroi devono affrontare chi ha causato tutto questo" ],
                                                        EN:[ "the Heroes must face who caused all this" ],
                                                        PL:[ "Bohaterowie muszą stawić czoła temu, kto to wszystko sprawił" ]
                                                    }
                                                ],
                                                enemy:[
                                                    {
                                                        IT:[ "{label.hazard@3}", "{label.hazard@4}", "{label.hazard@5}" ],
                                                        EN:[ "{label.hazard@3}", "{label.hazard@4}", "{label.hazard@5}" ]
                                                    },{
                                                        IT:[ "{label.hazard@6}", "{label.hazard@7}", "{label.hazard@8}" ],
                                                        EN:[ "{label.hazard@6}", "{label.hazard@7}", "{label.hazard@8}" ]
                                                    },{
                                                        IT:[ "{label.hazard@9}", "{label.hazard@10}", "{label.hazard@11}" ],
                                                        EN:[ "{label.hazard@9}", "{label.hazard@10}", "{label.hazard@11}" ]
                                                    }
                                                ],
                                                target:[
                                                    {
                                                        IT:[ "{label.hazard@21}", "{label.hazard@22}", "i", "il", "tutti i", "un", "quel" ],
                                                        EN:[ "{label.hazard@21}", "{label.hazard@22}", "the", "the", "all", "a", "that" ],
                                                        PL:[ "{label.hazard@21}", "{label.hazard@22}", "", "", "wszystkie", "", "to" ]
                                                    },{
                                                        IT:[ "Fontane {label.hazard@20}", "Fontana {label.hazard@20}", "le", "la", "tutte le", "una", "quella" ],
                                                        EN:[ "{label.hazard@20} Fountains", "{label.hazard@20} Fountain", "the", "the", "all", "{label.hazard@27}", "that" ],
                                                        PL:[ "Fontanny {label.hazard@20}", "Fontanna {label.hazard@20}", "", "", "wszystkie", "", "tę" ]
                                                    },{
                                                        IT:[ "Pozzi {label.hazard@20}", "Pozzo {label.hazard@20}", "i", "il", "tutti i", "un", "quel" ],
                                                        EN:[ "{label.hazard@20} Pits", "{label.hazard@20} Pit", "the", "the", "all", "{label.hazard@27}", "that" ],
                                                        PL:[ "Doły {label.hazard@20}", "Dół {label.hazard@20}", "", "", "wszystkie", "", "ten" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                collectOptionalItems:[
                                                    {
                                                        IT:[ "a {label.hazard@25} {label.target@4} {label.target@0}", "{label.hazard@27} {label.collectOptionalItems@3} {label.target@0}", "{tokensCount.objective}" ],
                                                        EN:[ "to {label.hazard@25} {label.target@4} {label.target@2} {label.target@0}", "{label.hazard@28} {label.collectOptionalItems@3} {label.target@0}", "{tokensCount.objective}"],
                                                        PL:[ "aby {label.hazard@25} {label.target@4} {label.target@2} {label.target@0}", "{label.hazard@28} {label.collectOptionalItems@3} {label.target@0}", "{tokensCount.objective}"]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.target@2} {label.target@0}"
                                        },{
                                            EN:"{label.enemy:capital@0}"
                                        },{
                                            EN:"{label.target:capital@2} {tokensCount.objective} {label.target@0}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.place@0} {label.flames@0} {label.enemies@0} {label.suffer@0} {label.place@1} {label.objective@0}: {label.enemy@0}."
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
                                                        EN:"{label.hazard:capital@25} {label.target@2} {label.target@0}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"{label.hazard@26} {label.target@4} {label.target@0} nel Dungeon",
                                                        EN:"{label.hazard@26} {label.target@4} {label.target@0} in the Dungeon",
                                                        PL:"{label.hazard@26} {label.target@4} {label.target@0} w Podziemiach"
                                                    }
                                                ],
                                                campaignSummary:[
                                                    {
                                                        IT:"{label.hazard@26} {label.collectOptionalItems@2} {label.target@0} nel Dungeon",
                                                        EN:"{label.hazard@26} {label.collectOptionalItems@2} {label.target@0} in the Dungeon",
                                                        PL:"{label.hazard@26} {label.collectOptionalItems@2} {label.target@0} w Podziemiach"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Sconfiggere {label.enemy@0}",
                                                        EN:"Defeat {label.enemy@0}",
                                                        PL:"Pokonaj {label.enemy@0}"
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
                                                        IT:"Preparazione Speciale",
                                                        EN:"Special Preparation",
                                                        PL:"Specjalne Przygotowanie"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Evoca un Mostro Errante di livello 5 sul segnalino Corruzione {symbol.corruptionToken} e rimuovi il segnalino. Rimuovi le sue carte dagli altri mazzi dei Mostri Erranti.",
                                                        EN:"Spawn a Level 5 Roaming Monster on the Corruption token {symbol.corruptionToken} and remove the token. Remove its cards on the other Roaming Monster decks.",
                                                        PL:"Przywołaj Grasującego Potwora na 5 poziomie na żetonie Spaczenia {symbol.corruptionToken} i usuń żeton. Usuń jego karty z pozostałych talii Grasujących Potworów."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"Evoca {label.campaignBoss@0} sul segnalino Corruzione {symbol.corruptionToken} e rimuovi il segnalino. Rimuovi le sue carte dagli altri mazzi dei Mostri Erranti.",
                                                        EN:"Spawn {label.campaignBoss@0} on the Corruption token {symbol.corruptionToken} and remove the token. Remove its cards on the other Roaming Monster decks.",
                                                        PL:"Przywołaj {label.campaignBoss@0} na żetonie Spaczenia {symbol.corruptionToken} i usuń żeton. Usuń jego karty z pozostałych talii Grasujących Potworów."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.enemy:capital@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"{label.enemy:capital@0} non si attiva e non pu&ograve; essere bersaglio di alcun attacco, capacit&agrave; o abilit&agrave; e n&eacute; subire Ferite finch&eacute; la sua Camera non viene rivelata. Quando {label.enemy@0} viene sconfitto {label.questVictory@0}.",
                                                        EN:"{label.enemy:capital@0} does not activate and cannot be the target of any attack, skill, or ability, nor take Wounds until its Chamber has been revealed. When {label.enemy@0} is defeated, {label.questVictory@0}.",
                                                        PL:"{label.enemy:capital@0} nie aktywuje się i nie może być celem żadnego ataku, umiejętności ani zdolności, ani otrzymywać Ran, dopóki jego Komnata nie zostanie odkryta. Gdy {label.enemy@0} zostaje pokonany, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.enemy@2}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I nemici non subiscono {label.hazard@1}. Se un nemico avrebbe dovuto prendere un segnalino {label.hazard@1}, scartalo.{label.hazard@2}",
                                                        EN:"Enemies don't take {label.hazard@1}. If an Enemy would take a {label.hazard@1} token, discard that token instead.{label.hazard@2}",
                                                        PL:"Wrogowie nie otrzymują {label.hazard@1}. Jeśli Wróg miałby wziąć żeton {label.hazard@1}, odrzućcie ten żeton zamiast tego.{label.hazard@2}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.hazard:capital@25} {label.hazard@23}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo rappresentano {label.target@2} {label.target@0}. Qualsiasi Eroe in una Zona con un segnalino Obiettivo pu&ograve; spendere un'azione per {label.hazard@25} {label.target@6} {label.target@1}, rimuovendo il segnalino dal Dungeon.",
                                                        EN:"Objective tokens represent {label.target@2} {label.target@0}. Any Hero in a Zone with an Objective token can spend one action to {label.hazard@25} {label.target@6} {label.target@1}, removing the token from the Dungeon.",
                                                        PL:"Żetony Celu reprezentują {label.target@2} {label.target@0}. Dowolny Bohater w Strefie z żetonem Celu może wydać jedną akcję, aby {label.hazard@25} {label.target@6} {label.target@1}, usuwając żeton z Podziemi."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo rappresentano {label.target@2} {label.target@0}. Qualsiasi Eroe in una Zona con un segnalino Obiettivo pu&ograve; spendere un'azione per {label.hazard@25} {label.target@6} {label.target@1}, rimuovendo il segnalino dal Dungeon e tutti gli Eroi guadagnano {label.miniCampaignObjectivesXp:split:tokensCount.objective} PE.",
                                                        EN:"Objective tokens represent {label.target@2} {label.target@0}. Any Hero in a Zone with an Objective token can spend one action to {label.hazard@25} {label.target@6} {label.target@1}, removing the token from the Dungeon and all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.objective} XP.",
                                                        PL:"Żetony Celu reprezentują {label.target@2} {label.target@0}. Dowolny Bohater w Strefie z żetonem Celu może wydać jedną akcję, aby {label.hazard@25} {label.target@6} {label.target@1}, usuwając żeton z Podziemi, a wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.objective} PD."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Questo Dungeon {label.hazard@24}",
                                                        EN:"This Dungeon {label.hazard@24}",
                                                        PL:"Te Podziemia {label.hazard@24}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Ogni volta che un Eroe entra in una Zona con uno o pi&ugrave; segnalini {label.hazard@1}, rimuovete quei segnalini. Poi quell'Eroe prende un pari numero di segnalini {label.hazard@1}. Se un eroe termina il suo turno nel raggio di {symbol.rangeMagic} da {label.target@5} {label.target@1}, prende 1 {label.hazard@1}.",
                                                        EN:"Whenever a Hero enters a Zone with one or more {label.hazard@1} token, remove that tokens. Then that Hero takes the same amount of {label.hazard@1} tokens. If a Hero ends their turn in {symbol.rangeMagic} range from {label.target@5} {label.target@1}, they take 1 {label.hazard@1}.",
                                                        PL:"Gdy Bohater wchodzi do Strefy z jednym lub więcej żetonem {label.hazard@1}, usuńcie te żetony. Następnie ten Bohater bierze tę samą liczbę żetonów {label.hazard@1}. Jeśli Bohater kończy turę w zasięgu {symbol.rangeMagic} od {label.target@5} {label.target@1}, otrzymuje 1 {label.hazard@1}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "roamingToRoom-small" ],
                                            gameMode: [ "elementalLord" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "elemental" ],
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
                                                    IT:"Eliminare {boss.bossBadName@0} e porre fine al suo piano",
                                                    EN:"Eliminate {boss.bossBadName@0} and put an end to its plan",
                                                    PL:"Wyeliminuj {boss.bossBadName@0} i połóż kres jego planowi"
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
                            _debug:true,
                            forCampaign:[ ], // Uses large maps and one-shot level cap.
                            type:"collect",
                            objective:{
                                EN:"Reach the highest level and eliminate Roaming Monsters to win.",
                                PL:"Osiągnij najwyższy poziom i wyeliminuj Grasujące Potwory, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato alla Web Quest \"Diabolic Challenge\"",
                                EN:"Inspired by the Web Quest \"Diabolic Challenge\"",
                                PL:"Zainspirowane Web Questem \"Diabolic Challenge\""
                            },
                            suggestedTilesCount:6,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                discover:[
                                                    {
                                                        IT:[ "Dopo aver passato l'intera vita sul campo di battaglia abbiamo finalmente scoperto come porre fine a questa infinita spirale di violenza.", "L'Ultima Spira" ],
                                                        EN:[ "After spending our entire lives on the battlefield we have finally discovered how to put an end to this endless spiral of violence.", "The Last Spire" ],
                                                        PL:[ "Po spędzeniu całego życia na polu bitwy w końcu odkryliśmy, jak położyć kres tej niekończącej się spirali przemocy.", "Ostatnia Iglica" ],
                                                    },{
                                                        IT:[ "Abbiamo chiuso gli occhi alla verit&agrave; per troppo tempo, per paura di doverla affrontare.", "Aprire gli Occhi" ],
                                                        EN:[ "We have closed our eyes to the truth for too long, for fear of having to face it.", "Opened Eyes" ],
                                                        PL:[ "Zbyt długo zamykaliśmy oczy na prawdę, w obawie przed koniecznością stawienia jej czoła.", "Otwarte Oczy" ],
                                                    },{
                                                        IT:[ "Le parole dell'Oracolo continuavano a rimbalzarci per la testa. Ormai sapevamo la verit&agrave;.", "La Verit&agrave;" ],
                                                        EN:[ "The Oracle's words kept bouncing around our heads. By now we knew the truth.", "The Truth" ],
                                                        PL:[ "Słowa Wyroczni wciąż tłukły nam się po głowach. Teraz znaliśmy już prawdę.", "Prawda" ],
                                                    }
                                                ],
                                                event:[
                                                    {
                                                        IT:[
                                                            "Una dinastia millenaria di generali oscuri e sanguinari trama nell'ombra affinch&eacute; questa guerra non abbia mai fine, inviando senza sosta i loro eserciti nelle nostre citt&agrave; per piegarci al loro volere.",
                                                            "i", "Generali", "Stendardi del Sangue", "che indeboliscono i soldati alleati che combattono nelle citt&agrave;", "lo Stendardo"
                                                        ],
                                                        EN:[
                                                            "A thousand-year-old dynasty of dark and bloodthirsty generals plots in the shadows to ensure this war never ends, relentlessly sending their armies into our cities to bend us to their will.",
                                                            "the", "Generals", "Blood Banners", "which weaken allied soldiers fighting in the cities", "the Banner"
                                                        ],
                                                        PL:[
                                                            "Tysiącletnia dynastia mrocznych i krwiożerczych generałów knuje w cieniu, aby ta wojna nigdy się nie skończyła, bez ustanku wysyłając swoje armie do naszych miast, by nagiąć nas do swojej woli.",
                                                            "", "Generałowie", "Krwawe Sztandary", "które osłabiają sojuszniczych żołnierzy walczących w miastach", "Sztandar"
                                                        ],
                                                    },{
                                                        IT:[
                                                            "I nostri nemici si erano nascosti in una grotta naturale formatasi proprio vicino il villaggio, dal quale inviavano in un attimo e senza sosta le loro truppe di mostri sanguinari.",
                                                            "gli", "Strateghi", "Mappe dei Tunnel", "usate dai nemici per invadere il villaggio", "la Mappa"
                                                        ],
                                                        EN:[
                                                            "Our enemies were hiding in a natural cave formed right near the village, from which they sent their troops of bloodthirsty monsters in an instant and without stopping.",
                                                            "the", "Strategists", "Tunnel Maps", "used by enemies to invade the village", "the Map"
                                                        ],
                                                        PL:[
                                                            "Nasi wrogowie ukryli się w naturalnej jaskini powstałej tuż obok wioski, z której w mgnieniu oka i bez ustanku wysyłali swoje oddziały krwiożerczych potworów.",
                                                            "", "Stratedzy", "Mapy Tuneli", "używane przez wrogów do najazdów na wioskę", "Mapę"
                                                        ],
                                                    },{
                                                        IT:[
                                                            "Alla nascita, siamo stati maledetti dalla setta degli Sciamani a una vita di sangue e metallo. Siamo stati derubati della pace e della felicit&agrave; e la vita ci ha trasformato in inarrestabili macchine da guerra.",
                                                            "i", "Gran Sciamani", "Radici del Male", "che si nutrono dell'ira degli Eroi", "la Radice"
                                                        ],
                                                        EN:[
                                                            "At birth, we were cursed by the Shamans to a life of blood and metal. We have been robbed of peace and happiness and life has turned us into unstoppable war machines.",
                                                            "the", "Great Shamans", "Roots of Evil", "who feed on the wrath of the Heroes", "the Root"
                                                        ],
                                                        PL:[
                                                            "W chwili narodzin zostaliśmy przeklęci przez sektę Szamanów na życie z krwi i metalu. Odebrano nam pokój i szczęście, a życie zmieniło nas w niepowstrzymane machiny wojenne.",
                                                            "", "Wielcy Szamani", "Korzenie Zła", "które żywią się gniewem Bohaterów", "Korzeń"
                                                        ],
                                                    }
                                                ],
                                                pray:[
                                                    {
                                                        IT:[ "Possa la Luce proteggerci," ],
                                                        EN:[ "May the Light protect us," ],
                                                        PL:[ "Niech Światło nas chroni," ],
                                                    },{
                                                        IT:[ "Che la Giustizia guidi la nostra mano," ],
                                                        EN:[ "May Justice guide our hands," ],
                                                        PL:[ "Niech Sprawiedliwość poprowadzi nasze dłonie," ],
                                                    },{
                                                        IT:[ "Per loro non ci sar&agrave; un nuovo giorno," ],
                                                        EN:[ "For them there will be no new day," ],
                                                        PL:[ "Dla nich nie nadejdzie nowy dzień," ],
                                                    }
                                                ],
                                                plan:[
                                                    {
                                                        IT:[ "perch&eacute; oggi porremo fine a tutto questo" ],
                                                        EN:[ "because today we will put an end to all this" ],
                                                        PL:[ "ponieważ dziś położymy temu wszystkiemu kres" ],
                                                    },{
                                                        IT:[ "perch&eacute; oggi risolveremo la questione una volta per tutte" ],
                                                        EN:[ "because today we will resolve the issue once and for all" ],
                                                        PL:[ "ponieważ dziś raz na zawsze rozwiążemy tę sprawę" ],
                                                    },{
                                                        IT:[ "perch&eacute; risolveremo il problema alla radice" ],
                                                        EN:[ "because we will solve the problem at the root" ],
                                                        PL:[ "ponieważ rozwiążemy problem u samych korzeni" ],
                                                    }
                                                ],
                                                action:[
                                                    {
                                                        IT:[ "cercando i responsabili e distruggendoli!" ],
                                                        EN:[ "seeking the leaders and destroying them!" ],
                                                        PL:[ "szukając przywódców i niszcząc ich!" ],
                                                    },{
                                                        IT:[ "eliminandoli!" ],
                                                        EN:[ "eliminating them!" ],
                                                        PL:[ "eliminując ich!" ],
                                                    },{
                                                        IT:[ "spazzando via chiunque ci sia dietro!" ],
                                                        EN:[ "wiping out whoever is behind it!" ],
                                                        PL:[ "usuwając każdego, kto za tym stoi!" ],
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.event:capital@1} {label.event@2}"
                                        },{
                                            EN:"{label.event:capital@3}"
                                        },{
                                            EN:"{label.discover@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.discover@0} {label.event@0} {label.pray@0} {label.plan@0} {label.action@0}"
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
                                                        IT:"Sconfiggere {label.event@1} {label.event@2}",
                                                        EN:"Defeat {label.event@1} {label.event@2}",
                                                        PL:"Pokonaj {label.event@1} {label.event@2}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Eliminare 2 Mostri Erranti di livello 5",
                                                        EN:"Kill 2 Level 5 Roaming Monsters",
                                                        PL:"Zabij 2 Grasujące Potwory na 5 poziomie"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.event@3}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo rappresentano {label.event@3} {label.event@4}. Qualsiasi Eroe che si trova nella Zona di un segnalino Obiettivo pu&ograve; spendere 1 azione per distruggere {label.event@5} (rimuovere il segnalino dal Dungeon), poi ogni Eroe guadagna 5 PE.",
                                                        EN:"Objective tokens represent {label.event@3} {label.event@4}. Any Hero standing in an Objective token's Zone may spend 1 action to destroy {label.event@5} (remove the token from the Dungeon), then each Hero gains 5 XP.",
                                                        PL:"Żetony Celu reprezentują {label.event@3} {label.event@4}. Dowolny Bohater znajdujący się w Strefie żetonu Celu może wydać 1 akcję, aby zniszczyć {label.event@5} (usuń żeton z Podziemi), a następnie każdy Bohater zdobywa 5 PD."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.event:capital@1} {label.event@2}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Una volta eliminati i 2 {label.event@2}, {label.questVictory@0}.",
                                                        EN:"When the 2 {label.event@2} are slain, {label.questVictory@0}.",
                                                        PL:"Gdy 2 {label.event@2} zostaną zabici, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "largeMaze" ],
                                            gameMode: [ "largeTargets" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "largeMaze" ],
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
                                                    IT:"Elimina il Signore del Labirinto, {boss.bossBadName@0}",
                                                    EN:"Eliminate the Lord of the Maze, {boss.bossBadName@0}",
                                                    PL:"Wyeliminuj Władcę Labiryntu, {boss.bossBadName@0}"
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
                            forMaps:[0,1],
                            forActs:[1,2],
                            type:"collect",
                            objective:{
                                EN:"Collect some items to unlock the exit. Reach the exit zone to win.",
                                PL:"Zbierz przedmioty, aby odblokować wyjście. Dotrzyj do strefy wyjścia, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato alla Web Quest \"Hardcore Trial\"",
                                EN:"Inspired by the Web Quest \"Hardcore Trial\"",
                                PL:"Zainspirowane Web Questem \"Hardcore Trial\""
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                situation:[
                                                    {
                                                        IT: [ "Tutto &egrave; andato in malora." ],
                                                        EN: [ "Everything has gone to hell." ],
                                                        PL: [ "Wszystko poszło do piekła." ]
                                                    },{
                                                        IT: [ "Ecco la nostra solita sfortuna." ],
                                                        EN: [ "That's our usual bad luck." ],
                                                        PL: [ "Oto nasze zwykłe pechowe szczęście." ]
                                                    },{
                                                        IT: [ "Maledizione!" ],
                                                        EN: [ "Damn!" ],
                                                        PL: [ "Do diabła!" ]
                                                    }
                                                ],
                                                encore1:[
                                                    {
                                                        IT:[ "Chi pensava che fosse finita avrebbe fatto meglio a ripensarci." ],
                                                        EN:[ "Anyone who thought it was over had better think again." ],
                                                        PL:[ "Kto myślał, że to koniec, niech lepiej pomyśli jeszcze raz." ]
                                                    },{
                                                        IT:[ "Avremmo dovuto dare retta a quella Veggente!" ],
                                                        EN:[ "We should have listened to that Seer!" ],
                                                        PL:[ "Powinniśmy byli posłuchać tej Wróżki!" ]
                                                    },{
                                                        IT:[ "Tutta colpa di quella vecchia Mappa Maledetta!" ],
                                                        EN:[ "It's all the fault of that old Cursed Map!" ],
                                                        PL:[ "To wszystko wina tej starej Przeklętej Mapy!" ]
                                                    }
                                                ],
                                                blocked1:[
                                                    {
                                                        IT:[ "Siamo bloccati qui, nel profondo di questo luogo infernale,", "il domatore delle fiamme" ],
                                                        EN:[ "We're stuck here, deep down in this infernal place,", "the flame tamer" ],
                                                        PL:[ "Utknęliśmy tutaj, głęboko w tym piekielnym miejscu,", "poskramiacza płomieni" ]
                                                    },{
                                                        IT:[ "Ci siamo persi in queste segrete,", "il Signore delle Segrete" ],
                                                        EN:[ "We got lost in these dungeons,", "the Lord of the Dungeons" ],
                                                        PL:[ "Zgubiliśmy się w tych lochach,", "Władcę Lochów" ]
                                                    },{
                                                        IT:[ "Eccoci nel freddo e nel buio,", "che riposa nelle tenebre" ],
                                                        EN:[ "Here we are in the cold and in the dark,", "that rests in the darkness" ],
                                                        PL:[ "Oto jesteśmy w chłodzie i mroku,", "który spoczywa w ciemności" ]
                                                    }
                                                ],
                                                blocked2:[
                                                    {
                                                        IT:[ "dove la nostra luce brilla a fatica e l'Oscurit&agrave; nasconde le sue bestie pi&ugrave; temibili." ],
                                                        EN:[ "where our light can hardly shine and the Darkness keeps its greatest beasts armed to the teeth." ],
                                                        PL:[ "gdzie nasze światło ledwo się przebija, a Mrok trzyma swoje najstraszliwsze bestie uzbrojone po zęby." ]
                                                    },{
                                                        IT:[ "pronti per diventare cibo per le bestie che si aggirano per questo labirinto." ],
                                                        EN:[ "ready to become food for the beasts that roam this labyrinth." ],
                                                        PL:[ "gotowi stać się pożywieniem dla bestii przemierzających ten labirynt." ]
                                                    },{
                                                        IT:[ "a combattere le nostre paure con le poche forze rimaste." ],
                                                        EN:[ "to fight our fears with the little strength left." ],
                                                        PL:[ "by walczyć z naszymi lękami resztką sił." ]
                                                    }
                                                ],
                                                encore2:[
                                                    {
                                                        IT:[ "Gi&agrave;... sta per mettersi male quaggi&ugrave;." ],
                                                        EN:[ "Yeah, it's about to get ugly down here." ],
                                                        PL:[ "Tak... zaraz zrobi się tu paskudnie." ]
                                                    },{
                                                        IT:[ "Non eravamo pronti ad affrontare tutto questo..." ],
                                                        EN:[ "We weren't ready to face all this..." ],
                                                        PL:[ "Nie byliśmy gotowi stawić temu wszystkiemu czoła..." ]
                                                    },{
                                                        IT:[ "Ma non c'&egrave; tempo per rimuginare." ],
                                                        EN:[ "But there's no time to brood." ],
                                                        PL:[ "Ale nie ma czasu na rozmyślania." ]
                                                    }
                                                ],
                                                better:[
                                                    {
                                                        IT:[ "Sar&agrave; meglio {label.passage@0} {label.passage@1} {label.passage@2} che abbiamo trovato... e in fretta!" ],
                                                        EN:[ "We'd better {label.passage@0} {label.passage@1} {label.passage@2} we've found... and fast!" ],
                                                        PL:[ "Lepiej {label.passage@0} {label.passage@1} {label.passage@2}, które znaleźliśmy... i to szybko!" ]
                                                    },{
                                                        IT:[ "Dobbiamo sbrigarci a {label.passage@0} {label.passage@1} {label.passage@2}!" ],
                                                        EN:[ "We have to hurry to {label.passage@0} {label.passage@1} {label.passage@2}!" ],
                                                        PL:[ "Musimy się pospieszyć, aby {label.passage@0} {label.passage@1} {label.passage@2}!" ]
                                                    },{
                                                        IT:[ "Possiamo solo provare a {label.passage@0} {label.passage@1} {label.passage@2}... Non c'&egrave; tempo da perdere!" ],
                                                        EN:[ "We can only try to {label.passage@0} {label.passage@1} {label.passage@2}... There is no time to lose!" ],
                                                        PL:[ "Możemy tylko spróbować {label.passage@0} {label.passage@1} {label.passage@2}... Nie ma czasu do stracenia!" ]
                                                    }
                                                ],
                                                passage:[
                                                    {
                                                        IT:[ "sbloccare", "quel", "passaggio segreto", "Passaggio Segreto", "il", "un", "nella Zona del Passaggio Segreto", "&egrave; bloccato", "attraverso di esso", "Per aprirlo", "&egrave; aperto", "aprire", "situato" ],
                                                        EN:[ "unlock", "that", "secret passage", "Secret Passage", "the", "a", "in the Secret Passage Zone", "it is locked", "through it", "To open it", "is open", "open", "located" ],
                                                        PL:[ "odblokować", "to", "tajne przejście", "Tajne Przejście", "", "", "w Strefie Tajnego Przejścia", "jest ono zablokowane", "przez nie", "Aby je otworzyć", "jest otwarte", "Otwórz", "położone" ]
                                                    },{
                                                        IT:[ "sbloccare", "quella", "botola nascosta", "Botola Nascosta", "la", "una", "nella Zona della Botola Nascosta", "&egrave; bloccata", "attraverso di essa", "Per aprirla", "&egrave; aperta", "aprire", "situata" ],
                                                        EN:[ "unlock", "that", "hidden trap door", "Hidden Trap Door", "the", "a", "in the Hidden Trap Door Zone", "it is locked", "through it", "To open it", "is open", "open", "located" ],
                                                        PL:[ "odblokować", "tę", "ukrytą klapę", "Ukryta Klapa", "", "", "w Strefie Ukrytej Klapy", "jest ona zablokowana", "przez nią", "Aby ją otworzyć", "jest otwarta", "Otwórz", "położona" ]
                                                    },{
                                                        IT:[ "sbloccare", "quel", "passaggio per le fogne", "Passaggio per le Fogne", "il", "un", "nella Zona del Passaggio per le Fogne", "&egrave; bloccato", "attraverso di esso", "Per aprirlo", "&egrave; aperto", "aprire", "situato" ],
                                                        EN:[ "unlock", "that", "passage through the sewers", "Passage through the Sewers", "the", "a", "in the Passage through the Sewers Zone", "it is locked", "through it", "To open it", "is open", "open", "located" ],
                                                        PL:[ "odblokować", "to", "przejście przez kanały", "Przejście przez Kanały", "", "", "w Strefie Przejścia przez Kanały", "jest ono zablokowane", "przez nie", "Aby je otworzyć", "jest otwarte", "Otwórz", "położone" ]
                                                    }
                                                ],
                                                door:[
                                                    {
                                                        IT:[ "Porta di Pietra", "Porte di Pietra", "la", "le", "vengono sbloccate", "sono bloccate", "e possono essere aperte", "sbloccare" ],
                                                        EN:[ "Stone Door", "Stone Doors", "the", "the", "get unlocked", "are locked", "and may be opened", "unlock" ],
                                                        PL:[ "Kamienne Drzwi", "Kamienne Drzwi", "", "", "zostają odblokowane", "są zablokowane", "i mogą zostać otwarte", "Odblokuj" ]
                                                    },{
                                                        IT:[ "Muro di Fuoco", "Muri di Fuoco", "il", "i", "vengono disattivati", "non possono essere attraversate", "diventando porte che possono essere aperte", "disattivare" ],
                                                        EN:[ "Fire Wall", "Fire Walls", "the", "the", "get deactivated", "can't be passed", "become doors that can be opened", "deactivate" ],
                                                        PL:[ "Ściana Ognia", "Ściany Ognia", "", "", "zostają dezaktywowane", "nie mogą być przekraczane", "stając się drzwiami, które można otworzyć", "Dezaktywuj" ]
                                                    },{
                                                        IT:[ "Sbarre di Metallo", "Sbarre di Metallo", "le", "le", "vengono abbassate", "non possono essere attraversate", "diventando porte che possono essere aperte", "disattivare" ],
                                                        EN:[ "Metal Bars", "Metal Bars", "the", "the", "are lowered", "can't be passed", "become doors that can be opened", "deactivate" ],
                                                        PL:[ "Metalowe Kraty", "Metalowe Kraty", "", "", "zostają opuszczone", "nie mogą być przekraczane", "stając się drzwiami, które można otworzyć", "Dezaktywuj" ]
                                                    }
                                                ],
                                                key:[
                                                    {
                                                        IT:[ "Chiave di Pietra", "Chiavi di Pietra", "la", "le", "in una zona con una Chiave di Pietra", "di una", "per usarla", "per raccoglierla", "tutte" ],
                                                        EN:[ "Keystone", "Keystones", "the", "the", "in a Zone with a Keystone", "a", "to use it", "", "all" ],
                                                        PL:[ "Zwornik", "Zworniki", "", "", "w Strefie ze Zwornikiem", "", "aby go użyć", "aby go podnieść", "wszystkie" ]
                                                    },{
                                                        IT:[ "Gemma Cromata", "Gemme Cromate", "la", "le", "in una zona con una Gemma Cromata", "di una", "per usarla", "per raccoglierla", "tutte" ],
                                                        EN:[ "Chrome Gem", "Chrome Gems", "the", "the", "in a Zone with a Chrome Gem", "a", "to use it", "", "all" ],
                                                        PL:[ "Chromowany Klejnot", "Chromowane Klejnoty", "", "", "w Strefie z Chromowanym Klejnotem", "", "aby go użyć", "aby go podnieść", "wszystkie" ]
                                                    },{
                                                        IT:[ "Pezzo del Puzzle", "Pezzi del Puzzle", "il", "i", "in una zona con un Pezzo del Puzzle", "di un", "per usarlo", "per raccoglierlo", "tutti" ],
                                                        EN:[ "Puzzle Piece", "Puzzle Pieces", "the", "the", "in a Zone with a Puzzle Piece", "a", "to use it", "", "all" ],
                                                        PL:[ "Element Układanki", "Elementy Układanki", "", "", "w Strefie z Elementem Układanki", "", "aby go użyć", "aby go podnieść", "wszystkie" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                collectOptionalItems:[
                                                    {
                                                        IT:[ "a raccoggliere {label.key@8} {label.key@3} {label.key@1}", "raccogliendo {label.collectOptionalItems@3} {label.key@1}", "{tokensCount.objective}" ],
                                                        EN:[ "to collect {label.key@8} {label.key@3} {label.key@1}", "collecting {label.collectOptionalItems@3} {label.key@1}", "{tokensCount.objective}"],
                                                        PL:[ "aby zebrać {label.key@8} {label.key@3} {label.key@1}", "zbierając {label.collectOptionalItems@3} {label.key@1}", "{tokensCount.objective}"]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.key:capital@3} {label.key:capital@1}"
                                        },{
                                            EN:"{label.passage:capital@1} {label.passage@3}"
                                        },{
                                            EN:"{label.door:capital@3} {label.door@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.situation@0} {label.encore1@0} {label.blocked1@0} {label.blocked2@0} {label.encore2@0} {label.better@0}"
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
                                                        EN:"{label.door:capital@7} {label.door@3} {label.door@1}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Rivelare tutte le Camere nella tessera iniziale ({tileLabel.first})",
                                                        EN:"Reveal all Chambers in the starting Tile ({tileLabel.first})",
                                                        PL:"Odkryjcie wszystkie Komnaty na początkowym Kaflu ({tileLabel.first})"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Collezionare {label.key@3} {label.key@1}",
                                                        EN:"Collect {label.key@3} {label.key@1}",
                                                        PL:"Zbierz {label.key@3} {label.key@1}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Raccogliere {label.key@3} {label.key@1}",
                                                        EN:"Pick up {label.key@3} {label.key@1}",
                                                        PL:"Podnieś {label.key@3} {label.key@1}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        EN:"{label.passage:capital@11} {label.passage@4} {label.passage@3}",
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Usare {label.key@3} {label.key@1} nei luoghi indicati",
                                                        EN:"Use {label.key@3} {label.key@1} in the indicated locations",
                                                        PL:"Użyj {label.key@3} {label.key@1} we wskazanych miejscach"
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
                                                        IT:"Scappare attraverso {label.passage@4} {label.passage@3}",
                                                        EN:"Escape through {label.passage@4} {label.passage@3}",
                                                        PL:"Uciekaj przez {label.passage@4} {label.passage@3}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Rinforzi dell'Oscurit&agrave;",
                                                        EN:"Reinforcements of Darkness",
                                                        PL:"Posiłki Mroku"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Ogni segnalino Corruzione {symbol.corruptionToken} rappresenta una Zona di generazione dei Mostri Erranti e non &egrave; influenzato dalle carte Porta. Quando la sua Camera viene rivelata, oltre alla generazione regolare, generare un Mostro Errante nella Zona dei segnalini Corruzione, quindi scartare il segnalino.",
                                                        EN:"Each Corruption token {symbol.corruptionToken} represents a Roaming Monster spawn Zone and is not affected by Door cards. When its Chamber is revealed, in addition to the regular spawn, spawn a Roaming Monster in the Corruption token Zone, then discard the token.",
                                                        PL:"Każdy żeton Spaczenia {symbol.corruptionToken} reprezentuje Strefę przywołania Grasujących Potworów i nie podlega działaniu kart Drzwi. Gdy jego Komnata zostaje odkryta, oprócz zwykłego przywołania, przywołajcie Grasującego Potwora w Strefie żetonu Spaczenia, a następnie odrzućcie żeton."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.door:capital@3} {label.door@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Le porte contrassegnate da un contorno rosso rappresentano {label.door@3} {label.door@1}. Queste porte {label.door@5}. Non appena tutte le Camere con almeno 1 Zona nella Tessera iniziale ({tileLabel.first}) sono state rivelate, {label.door@3} {label.door@1} {label.door@4} {label.door@6} come solito.",
                                                        EN:"The doors marked with a red outline represent {label.door@3} {label.door@1}. These doors {label.door@5}. As soon as all Chambers with at least 1 Zone in the starting Tile ({tileLabel.first}) have been revealed, {label.door@3} {label.door@1} {label.door@4} and {label.door@6} as usual.",
                                                        PL:"Drzwi oznaczone czerwonym obramowaniem reprezentują {label.door@3} {label.door@1}. Te drzwi {label.door@5}. Gdy tylko wszystkie Komnaty z co najmniej 1 Strefą na początkowym Kaflu ({tileLabel.first}) zostaną odkryte, {label.door@3} {label.door@1} {label.door@4} {label.door@6} jak zwykle."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.key:capital@3} {label.key@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo con il lato colorato a faccia in su rappresentano {label.key@3} {label.key@1}. Qualsiasi Eroe che si trova {label.key@4} pu&ograve; spendere 1 PM {label.key@7}.",
                                                        EN:"The color-side-up Objective tokens represent {label.key@3} {label.key@1}. Any Hero standing {label.key@4} may spend 1 MP to pick it up.",
                                                        PL:"Żetony Celu odsłonięte kolorową stroną reprezentują {label.key@3} {label.key@1}. Dowolny Bohater znajdujący się {label.key@4} może wydać 1 PR {label.key@7}."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo con il lato colorato a faccia in su rappresentano {label.key@3} {label.key@1}. Qualsiasi Eroe che si trova {label.key@4} pu&ograve; spendere 1 PM {label.key@7} e tutti gli Eroi guadagnano {label.miniCampaignObjectivesXp:split:tokensCount.objective} PE.",
                                                        EN:"The color-side-up Objective tokens represent {label.key@3} {label.key@1}. Any Hero standing {label.key@4} may spend 1 MP to pick it up and all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.objective} XP.",
                                                        PL:"Żetony Celu odsłonięte kolorową stroną reprezentują {label.key@3} {label.key@1}. Dowolny Bohater znajdujący się {label.key@4} może wydać 1 PR {label.key@7}, a wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.objective} PD."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.passage:capital@4} {label.passage@3}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"C'&egrave; {label.passage@5} {label.passage@3} che conduce fuori da questo Dungeon, {label.passage@12} nella Zona con il segnalino Tempo {symbol.timeToken} in una Camera della Tessera iniziale ({tileLabel.first}), ma {label.passage@7}. {label.passage@9}, gli Eroi devono usare {label.key@3} {label.key@1} nei posti corretti, indicate dai segnalini Obiettivo grigi. Per farlo, un qualsiasi Eroe in possesso {label.key@5} {label.key@0} e che si trova in una zona con un segnalino obiettivo grigio, pu&ograve; spendere 1 PM {label.key@6} (scartare sia il segnalino Obiettivo sul lato grigio che quello sul lato colorato). Non appena i {tokensCount.objective} segnalini Obiettivo grigi sono stati rimossi, {label.passage@4} {label.passage@3} {label.passage@10}.",
                                                        EN:"There is {label.passage@5} {label.passage@3} that leads out of this Dungeon, {label.passage@12} in the Zone with the Time token {symbol.timeToken} of a Chamber of the starting Tile ({tileLabel.first}), but {label.passage@7}. {label.passage@9}, the Heroes must use {label.key@3} {label.key@1} in the correct locations, indicated by the gray Objective tokens. To do so, any Hero holding {label.key@5} {label.key@0} and standing in a gray Objective token Zone may spend 1 MP {label.key@6} (discard both gray and color-side-up Objective tokens). As soon as all {tokensCount.objective} gray Objective tokens have been removed, {label.passage@4} {label.passage@3} {label.passage@10}.",
                                                        PL:"Istnieje {label.passage@5} {label.passage@3}, które prowadzi na zewnątrz tych Podziemi, {label.passage@12} w Strefie z żetonem Czasu {symbol.timeToken} w Komnacie początkowego Kafla ({tileLabel.first}), ale {label.passage@7}. {label.passage@9}, Bohaterowie muszą użyć {label.key@3} {label.key@1} we właściwych miejscach, wskazanych przez szare żetony Celu. Aby to zrobić, dowolny Bohater trzymający {label.key@5} {label.key@0} i znajdujący się w Strefie z szarym żetonem Celu może wydać 1 PR {label.key@6} (odrzućcie zarówno szary, jak i odsłonięty kolorową stroną żeton Celu). Gdy tylko wszystkie {tokensCount.objective} szare żetony Celu zostaną usunięte, {label.passage@4} {label.passage@3} {label.passage@10}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"La Fuga",
                                                        EN:"Escape",
                                                        PL:"Ucieczka"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Una volta che {label.passage@4} {label.passage@3} {label.passage@10}, qualsiasi Eroe che si trova {label.passage@6} pu&ograve; fuggire {label.passage@8} spendendo 1 PM. Una volta che tutti gli Eroi sono fuggiti, {label.questVictory@0}.",
                                                        EN:"Once {label.passage@4} {label.passage@3} {label.passage@10}, any Hero standing {label.passage@6} may escape {label.passage@8} by spending 1 MP. Once all Heroes have escaped, {label.questVictory@0}.",
                                                        PL:"Gdy {label.passage@4} {label.passage@3} {label.passage@10}, dowolny Bohater znajdujący się {label.passage@6} może uciec {label.passage@8}, wydając 1 PR. Gdy wszyscy Bohaterowie uciekną, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "unlockAndEscape" ],
                                            gameMode: [ "unlockAndEscape" ],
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
                                                    IT:"Elimina {boss.bossBadName@0}, {label.blocked1@1}",
                                                    EN:"Eliminate {boss.bossBadName@0}, {label.blocked1@1}",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, {label.blocked1@1}"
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
                            type:"defuse",
                            objective:{
                                EN:"Unlock the exit and reach it to win.",
                                PL:"Odblokuj wyjście i dotrzyj do niego, aby wygrać."
                            },
                            variants:{
                                EN:"With custom fire/frost variants.",
                                PL:"Z własnymi wariantami ognia/mrozu."
                            },
                            by:{
                                IT:"Ispirato alla Web Quest \"Glacial Inferno\"",
                                EN:"Inspired by the Web Quest \"Glacial Inferno\"",
                                PL:"Zainspirowane Web Questem \"Glacial Inferno\""
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                hazard:[
                                                    {
                                                        IT:[ "frost", "{symbol.frostToken}", "di ghiaccio...", "ghiacciato", "glaciale", "Trappole di Ghiaccio", "incubo ghiacciato", "Corruzione del Gelo", "scongelare", "ghiacciati", "rompere il ghiaccio", "ghiacciate", "glaciali" ],
                                                        EN:[ "frost", "{symbol.frostToken}", "of ice...", "frozen", "glacial", "Ice Traps", "frost nightmare", "Ice Corruption", "unfreeze", "frozen", "break the ice", "frozen", "glacial" ],
                                                        PL:[ "frost", "{symbol.frostToken}", "z lodu...", "zamarznięty", "Lodowe", "Lodowe Pułapki", "lodowy koszmar", "Lodowe Spaczenie", "rozmrozić", "zamarznięte", "przełamać lód", "zamarznięte", "lodowe" ]
                                                    },{
                                                        IT:[ "fire", "{symbol.fireToken}", "di fuoco...", "ardente", "fiammeggiante", "Trappole di Fuoco" , "incubo fiammeggiante", "Corruzione del Fuoco", "estinguere", "ardenti", "estinguere il fuoco", "ardenti", "fiammeggianti" ],
                                                        EN:[ "fire", "{symbol.fireToken}", "of fire...", "burning", "flaming", "Fire Traps" , "burning nightmare", "Fire Corruption", "extinguish", "burning", "extinguish the fire", "burning", "flaming" ],
                                                        PL:[ "fire", "{symbol.fireToken}", "z ognia...", "płonący", "Płomienne", "Ogniste Pułapki", "płomienny koszmar", "Ogniste Spaczenie", "ugasić", "płonące", "ugasić ogień", "płonące", "płomienne" ]
                                                    }
                                                ],
                                                time:[
                                                    {
                                                        IT:[ "Ora che l'Oscurit&agrave; &egrave; stata contenuta e sconfitta,"],
                                                        EN:[ "With Darkness contained and defeated," ],
                                                        PL:[ "Teraz, gdy Mrok został powstrzymany i pokonany," ]
                                                    },{
                                                        IT:[ "La missione &egrave; compiuta e"],
                                                        EN:[ "The mission is accomplished and" ],
                                                        PL:[ "Misja została wykonana i" ]
                                                    },{
                                                        IT:[ "Tutto &egrave; andato a rotoli e"],
                                                        EN:[ "Everything is gone to pieces and" ],
                                                        PL:[ "Wszystko legło w gruzach i" ]
                                                    }
                                                ],
                                                placeLeave:[
                                                    {
                                                        IT:[ "gli Eroi devono abbandonare l'Inferno", "Inferno", "Inferno", "dall'Inferno", "dell'Inferno" ],
                                                        EN:[ "the Heroes now must leave Hell", "Hell", "Inferno", "the Hell", "of the Hell" ],
                                                        PL:[ "Bohaterowie muszą teraz opuścić Piekło", "Piekło", "Inferno", "Piekła", "z Piekła" ]
                                                    },{
                                                        IT:[ "gli Eroi devono fuggire dal Labirinto", "Labirinto", "Dedalo", "dal Labirinto", "del Labirinto" ],
                                                        EN:[ "the Heroes must escape from the Maze", "Maze", "Labyrinth", "the Labyrinth", "of the Labyrinth" ],
                                                        PL:[ "Bohaterowie muszą uciec z Labiryntu", "Labirynt", "Labirynt", "Labiryntu", "z Labiryntu" ]
                                                    },{
                                                        IT:[ "gli Eroi devono svignarsela dal Tempio", "Tempio", "Cattetrale", "dal Tempio", "del Tempio" ],
                                                        EN:[ "the Heroes must escape from the Temple", "Temple", "Cathedral", "the Temple", "of the Temple" ],
                                                        PL:[ "Bohaterowie muszą uciec ze Świątyni", "Świątynia", "Katedra", "Świątyni", "ze Świątyni" ]
                                                    }
                                                ],
                                                placeThrough:[
                                                    {
                                                        IT:[ "attraverso un angolo dimenticato e {label.hazard@4} di questo posto." ],
                                                        EN:[ "through a forgotten and {label.hazard@3} corner of this place." ],
                                                        PL:[ "przez zapomniany i {label.hazard@3} zakątek tego miejsca." ]
                                                    },{
                                                        IT:[ "attraversando i suoi corridoi, ora {label.hazard@9}." ],
                                                        EN:[ "crossing its corridors, now {label.hazard@9}." ],
                                                        PL:[ "przemierzając jego korytarze, teraz {label.hazard@9}." ]
                                                    },{
                                                        IT:[ "superando le sue {label.hazard@5}." ],
                                                        EN:[ "surpassing its {label.hazard@5}." ],
                                                        PL:[ "pokonując jego {label.hazard@5}." ]
                                                    }
                                                ],
                                                exitPlace:[
                                                    {
                                                        IT:[ "L'uscita si nasconde dietro" ],
                                                        EN:[ "The exit lies behind" ],
                                                        PL:[ "Wyjście kryje się za" ]
                                                    },{
                                                        IT:[ "Tra gli Eroi e la libert&agrave; si ergono" ],
                                                        EN:[ "Between the Heroes and freedom stands" ],
                                                        PL:[ "Między Bohaterami a wolnością stoją" ]
                                                    },{
                                                        IT:[ "Ad attenderli ci sono" ],
                                                        EN:[ "Waiting for them, there are" ],
                                                        PL:[ "Czekają na nich" ]
                                                    }
                                                ],
                                                exitAppearance:[
                                                    {
                                                        IT:[ "decine e decine di strati" ],
                                                        EN:[ "dozen of layers" ],
                                                        PL:[ "dziesiątki warstw" ]
                                                    },{
                                                        IT:[ "muri invalicabili" ],
                                                        EN:[ "impassable walls" ],
                                                        PL:[ "nieprzebyte mury" ]
                                                    },{
                                                        IT:[ "imponenti colonne" ],
                                                        EN:[ "imposing columns" ],
                                                        PL:[ "potężne kolumny" ]
                                                    }
                                                ],
                                                holes:[
                                                    {
                                                        IT:[ "i Geyser", "geyser", "il Geyser", "un Geyser", "i", "{label.hazard@9}", "riattivato" ],
                                                        EN:[ "the Geysers", "geysers", "the Geyser", "a Geyser" ],
                                                        PL:[ "Gejzery", "gejzery", "Gejzer", "Gejzer" ]
                                                    },{
                                                        IT:[ "gli Interruttori", "interruttori", "l'Interruttore", "un Interruttore", "i", "{label.hazard@9}", "riattivato" ],
                                                        EN:[ "the Switches", "switches", "the Switch", "a Switch" ],
                                                        PL:[ "Przełączniki", "przełączniki", "Przełącznik", "Przełącznik" ]
                                                    },{
                                                        IT:[ "le Leve", "leve", "la Leva", "una Leva", "le", "{label.hazard@11}", "riattivata" ],
                                                        EN:[ "the Lever", "levers", "the Lever", "a Lever" ],
                                                        PL:[ "Dźwignie", "dźwignie", "Dźwignia", "Dźwignia" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                noTraps:[
                                                    {
                                                        IT:[ "eliminare tutte le {label.hazard@5}", "rimuovendo tutte le Trappole con Spuntoni" ],
                                                        EN:[ "clear all the {label.hazard@5}", "removing all the Spike Traps" ],
                                                        PL:[ "usunąć wszystkie {label.hazard@5}", "usuwając wszystkie Pułapki z Kolcami" ],
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            IT:"{label.placeLeave@2} {label.hazard@4}",
                                            EN:"{label.hazard@4} {label.placeLeave@2}"
                                        },{
                                            IT:"{label.holes:capital@0} {label.holes:capital@5}",
                                            EN:"{label.hazard@9} {label.holes:capital@1}"
                                        },{
                                            IT:"Fuga {label.placeLeave:capital@3}",
                                            EN:"Escape From {label.placeLeave:capital@3}",
                                            PL:"Ucieczka z {label.placeLeave:capital@3}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.time@0} {label.placeLeave@0} {label.placeThrough@0} {label.exitPlace@0} {label.exitAppearance@0} {label.hazard@2}"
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
                                            PL:"Wykonajcie cele w podanej kolejności:"
                                        }
                                    ],
                                    rules:[
                                        [
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        EN:"{label.hazard:capital@8} {label.holes@0}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Riattivare {label.holes@4} {tokensCount.objective} {label.holes:capital@1} {label.holes:capital@5}",
                                                        EN:"Activate the {tokensCount.objective} {label.hazard:capital@9} {label.holes:capital@1}",
                                                        PL:"Aktywuj {tokensCount.objective} {label.hazard:capital@9} {label.holes:capital@1}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        IT:"Fuggire {label.placeLeave@3} {label.hazard:capital@3}",
                                                        EN:"Escape the {label.hazard:capital@3} {label.placeLeave@1}",
                                                        PL:"Uciekaj z {label.hazard:capital@3} {label.placeLeave@1}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Fuggire con tutti gli Eroi",
                                                        EN:"Escape with all Heroes",
                                                        PL:"Uciekaj wszystkimi Bohaterami"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.hazard@5}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Durante la preparazione, posiziona 1 segnalino {label.hazard@1} su ciascuna Trappola con Spuntoni nel Dungeon. Oltre all'effetto della Trappola con Spuntoni, l'Eroe che l'ha attivata prende il segnalino {label.hazard@1} (anche non ha subito alcuna ferita).",
                                                        EN:"During Setup, place 1 {label.hazard@1} token on each Spike Trap in the Dungeon. In addition to the Spike Trap effect, the Hero who activated it takes the {label.hazard@1} token (even if they took no Wounds).",
                                                        PL:"Podczas przygotowania umieśćcie 1 żeton {label.hazard@1} na każdej Pułapce z Kolcami w Podziemiach. Oprócz efektu Pułapki z Kolcami, Bohater, który ją aktywował, bierze żeton {label.hazard@1} (nawet jeśli nie otrzymał żadnych Ran)."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"{label.holes:capital@1} {label.holes:capital@5}",
                                                        EN:"{label.hazard:capital@11} {label.holes:capital@1}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo con il lato colorato verso l'alto rappresentano {label.holes@3} {label.hazard:capital@3}. Qualsiasi Eroe che si trova in una Zona con questi segnalini Obiettivo pu&ograve; spendere 1 azione per {label.hazard@10} e riattivare {label.holes@2}. Quando {label.holes@3} viene {label.holes@6}, rimuovi il segnalino dal Dungeon e ogni Eroe guadagna 5 PE.",
                                                        EN:"The color-side-up Objective tokens represent {label.hazard:capital@3} {label.holes:capital@1}. Any Hero standing in a Zone with these Objective tokens may spend 1 action to {label.hazard@10} and awake {label.holes@2}. When {label.holes@3} is awakened, remove the token from the Dungeon and each Hero gains 5 XP.",
                                                        PL:"Żetony Celu odsłonięte kolorową stroną reprezentują {label.hazard:capital@3} {label.holes:capital@1}. Dowolny Bohater znajdujący się w Strefie z tymi żetonami Celu może wydać 1 akcję, aby {label.hazard@10} i uruchomić {label.holes@2}. Gdy {label.holes@3} zostaje uruchomiony, usuń żeton z Podziemi, a każdy Bohater zdobywa 5 PD."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo con il lato colorato verso l'alto rappresentano {label.holes@3} {label.hazard:capital@3}. Qualsiasi Eroe che si trova in una Zona con questi segnalini Obiettivo pu&ograve; spendere 1 azione per {label.hazard@10} e riattivare {label.holes@2}. Quando {label.holes@3} viene {label.holes@6}, rimuovi il segnalino dal Dungeon.",
                                                        EN:"The color-side-up Objective tokens represent {label.hazard:capital@3} {label.holes:capital@1}. Any Hero standing in a Zone with these Objective tokens may spend 1 action to {label.hazard@10} and awake {label.holes@2}. When {label.holes@3} is awakened, remove the token from the Dungeon.",
                                                        PL:"Żetony Celu odsłonięte kolorową stroną reprezentują {label.hazard:capital@3} {label.holes:capital@1}. Dowolny Bohater znajdujący się w Strefie z tymi żetonami Celu może wydać 1 akcję, aby {label.hazard@10} i uruchomić {label.holes@2}. Gdy {label.holes@3} zostaje uruchomiony, usuń żeton z Podziemi."
                                                    }
                                                ],
                                                miniCampaignExplanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo con il lato colorato verso l'alto rappresentano {label.holes@3} {label.hazard:capital@3}. Qualsiasi Eroe che si trova in una Zona con questi segnalini Obiettivo pu&ograve; spendere 1 azione per {label.hazard@10} e riattivare {label.holes@2}. Quando {label.holes@3} viene {label.holes@6}, rimuovi il segnalino dal Dungeon e ogni eroe guadagna {label.miniCampaignObjectivesXp:split:tokensCount.objective} PE.",
                                                        EN:"The color-side-up Objective tokens represent {label.hazard:capital@3} {label.holes:capital@1}. Any Hero standing in a Zone with these Objective tokens may spend 1 action to {label.hazard@10} and awake {label.holes@2}. When {label.holes@3} is awakened, remove the token from the Dungeon and all Heroes gets {label.miniCampaignObjectivesXp:split:tokensCount.objective} XP.",
                                                        PL:"Żetony Celu odsłonięte kolorową stroną reprezentują {label.hazard:capital@3} {label.holes:capital@1}. Dowolny Bohater znajdujący się w Strefie z tymi żetonami Celu może wydać 1 akcję, aby {label.hazard@10} i uruchomić {label.holes@2}. Gdy {label.holes@3} zostaje uruchomiony, usuń żeton z Podziemi, a wszyscy Bohaterowie otrzymują {label.miniCampaignObjectivesXp:split:tokensCount.objective} PD."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Porte {label.hazard:capital@11}",
                                                        EN:"{label.hazard:capital@11} Doors",
                                                        PL:"{label.hazard:capital@11} Drzwi"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Le porte con il bordo rosso non possono essere aperte finch&eacute; non rimane solo 1 segnalino Obiettivo con il lato colorato rivolto verso l'alto nel Dungeon. Non appena nel Dungeon rimane solo 1 segnalino Obiettivo con il lato colorato rivolto verso l'alto, le porte possono essere aperte normalmente.",
                                                        EN:"The doors with a red border can't be opened until there is just 1 color-side-up Objective token left on the Dungeon. As soon as there is just 1 color-side-up Objective token left on the Dungeon the doors can be opened as usual.",
                                                        PL:"Drzwi z czerwonym obramowaniem nie mogą zostać otwarte, dopóki w Podziemiach pozostaje więcej niż 1 żeton Celu odsłonięty kolorową stroną. Gdy tylko w Podziemiach pozostanie tylko 1 żeton Celu odsłonięty kolorową stroną, drzwi można otwierać normalnie."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        IT:"Mostri {label.hazard:capital@12}",
                                                        EN:"{label.hazard:capital@12} Monsters",
                                                        PL:"{label.hazard:capital@12} Potwory"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I mostri sembrano essersi adattati a questo {label.hazard@6}. Durante questa Missione, segui queste regole speciali per i nemici:<ul>"+
                                                        "<li>I nemici non possono prendere segnalini {label.hazard@1}.</li>"+
                                                        "<li>Quando generi un Nemico, posiziona 1 segnalino {label.hazard@1} sulla sua arma o sulla sua statistica dei dadi di Attacco. La prima volta che un Nemico infligge 1 o pi&ugrave; Ferite a un Eroe, quell'Eroe prende il segnalino {label.hazard@1} di quel Nemico.</li>"+
                                                        "</ul>",
                                                        EN:"Monsters seem to have adapted themselves to this {label.hazard@6}. During this Mission, follow these special rules for Enemies:<ul>"+
                                                        "<li>Enemies can't take {label.hazard@1} tokens.</li>"+
                                                        "<li>When spawning an Enemy, place 1 {label.hazard@1} token on its weapon or Attack dice stat. The first time an Enemy deals 1 or more Wounds to a Hero, that Hero takes this Enemy's {label.hazard@1} token.</li>"+
                                                        "</ul>",
                                                        PL:"Wygląda na to, że potwory przystosowały się do tego {label.hazard@6}. Podczas tej Misji stosujcie te specjalne zasady dla Wrogów:<ul>"+
                                                        "<li>Wrogowie nie mogą brać żetonów {label.hazard@1}.</li>"+
                                                        "<li>Przywołując Wroga, umieśćcie 1 żeton {label.hazard@1} na jego broni lub statystyce kości Ataku. Gdy Wróg po raz pierwszy zadaje 1 lub więcej Ran Bohaterowi, ten Bohater bierze żeton {label.hazard@1} tego Wroga.</li>"+
                                                        "</ul>"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.hazard@7}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Quando la Camera con il token {symbol.corruptionToken} viene rivelata, genera un Mostro Errante nella Zona del segnalino {symbol.corruptionToken}, quindi rimuovi il segnalino dal Dungeon. Non pescare una carta Porta per questa Camera, ma genera le Orde come di solito.",
                                                        EN:"When the Chamber with the {symbol.corruptionToken} token is revealed, spawn a Roaming Monster in the {symbol.corruptionToken} token Zone, then remove the token from the Dungeon. Do not draw a Door card for this Chamber, but spawn Mobs as usual.",
                                                        PL:"Gdy Komnata z żetonem {symbol.corruptionToken} zostaje odkryta, przywołajcie Grasującego Potwora w Strefie żetonu {symbol.corruptionToken}, a następnie usuńcie żeton z Podziemi. Nie dobierajcie karty Drzwi dla tej Komnaty, ale przywołajcie Zgraje jak zwykle."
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
                                                        IT:"Qualsiasi Eroe nella Zona del segnalino Obiettivo grigio pu&ograve; spendere 1 PM per uscire dal Dungeon. Una volta che tutti gli Eroi sono usciti, {label.questVictory@0}.",
                                                        EN:"Any Hero on the gray Objective token Zone may spend 1 MP to exit the Dungeon. Once all Heroes have exited, {label.questVictory@0}.",
                                                        PL:"Dowolny Bohater w Strefie szarego żetonu Celu może wydać 1 PR, aby opuścić Podziemia. Gdy wszyscy Bohaterowie wyjdą, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "roamingToRoom" ],
                                            gameMode: [ "adventureAndBoss" ],
                                            difficulty:[ "default" ],
                                            roomLimits:[ "default" ],
                                            roomsMerges:[ "default" ],
                                            skin:[ "default" ],
                                            size: [ "default" ],
                                            bridges:[ "default" ],
                                            lootRatio: [ "default" ],
                                            corridors: [ "elementalTrapExit" ],
                                        }
                                    ],
                                    campaign:[
                                        {
                                            forCampaign:[ "full", "mini" ],
                                            sideQuests:[
                                                { tags:[
                                                    [ "visitAllRooms", "noTraps" ]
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
                                                    IT:"Elimina {boss.bossBadName@0}, guardia {label.placeLeave@4}",
                                                    EN:"Eliminate {boss.bossBadName@0}, {label.placeLeave@3} guardian",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, strażnika {label.placeLeave@4}"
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
                            forMaps:[0,1],
                            type:"shards",
                            objective:{
                                EN:"Heroes gain resources for every Leader or Roaming Monster killed or collecting tokens. Reach a resource quota to win.",
                                PL:"Bohaterowie zdobywają zasoby za każdego zabitego Dowódcę lub Grasującego Potwora oraz za zbieranie żetonów. Osiągnij wymaganą pulę zasobów, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato alla Web Quest \"Heaven's Secret Door\"",
                                EN:"Inspired by the Web Quest \"Heaven's Secret Door\"",
                                PL:"Zainspirowane Web Questem \"Heaven's Secret Door\""
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                purpose:[
                                                    {
                                                        IT:[ "Gli eroi stavano cercando un modo per tornare in superficie quando" ],
                                                        EN:[ "As the heroes try to find their way to the surface," ],
                                                        PL:[ "Gdy bohaterowie próbowali odnaleźć drogę na powierzchnię," ]
                                                    },{
                                                        IT:[ "Gli eroi erano caduti in trappola e non avevamo via di scampo, ma ad un tratto" ],
                                                        EN:[ "The heroes had fallen into a trap and they had no escape, but suddenly" ],
                                                        PL:[ "Bohaterowie wpadli w pułapkę i nie mieli drogi ucieczki, gdy nagle" ]
                                                    },{
                                                        IT:[ "Il ponte che dava verso l'uscita era crollato e per gli eroi non c'era via di scampo. Ma, d'improvviso," ],
                                                        EN:[ "The bridge leading to the exit had collapsed and there was no escape for the heroes. But, suddenly," ],
                                                        PL:[ "Most prowadzący do wyjścia runął i bohaterowie nie mieli drogi ucieczki. Lecz nagle," ]
                                                    }
                                                ],
                                                gate:[
                                                    {
                                                        IT:[ "un portale apparve di fronte a loro."],
                                                        EN:[ "a portal appeared in front of them." ],
                                                        PL:[ "przed nimi pojawił się portal." ]
                                                    },{
                                                        IT:[ "un'ombra apparve dietro una grata."],
                                                        EN:[ "a portal appeared in front of them." ],
                                                        PL:[ "za kratą pojawił się cień." ]
                                                    },{
                                                        IT:[ "videro qualcosa muoversi dietro le macerie di un passaggio crollato."],
                                                        EN:[ "they saw something move behind the rubble of a collapsed passage." ],
                                                        PL:[ "zobaczyli, jak coś porusza się za gruzami zawalonego przejścia." ]
                                                    }
                                                ],
                                                missionVoiceEvent:[
                                                    {
                                                        IT:[ "Presto! Non c'&egrave; tempo da perdere!"],
                                                        EN:[ "Quickly! There is no time!" ],
                                                        PL:[ "Szybko! Nie ma czasu!" ]
                                                    },{
                                                        IT:[ "Hey, voi! Ascoltatemi!"],
                                                        EN:[ "Hey, you! Listen to me!" ],
                                                        PL:[ "Hej, wy! Posłuchajcie mnie!" ]
                                                    },{
                                                        IT:[ "Vi ho trovato, finalmente! Ascoltate!"],
                                                        EN:[ "I found you, finally! Listen!" ],
                                                        PL:[ "Wreszcie was znalazłem! Słuchajcie!" ]
                                                    }
                                                ],
                                                missionVoicePassage:[
                                                    {
                                                        IT:[ "Sto cercando di aprire questo passaggio perch&egrave; voi possiate raggiungerci!" ],
                                                        EN:[ "I'm trying to open this passage so you can reach us!" ],
                                                        PL:[ "Próbuję otworzyć to przejście, abyście mogli do nas dotrzeć!" ]
                                                    },{
                                                        IT:[ "Prover&ograve; ad aprire questo passaggio e farvi uscire da qui!" ],
                                                        EN:[ "I'll try to open this passage and get you out of here!" ],
                                                        PL:[ "Spróbuję otworzyć to przejście i wydostać was stąd!" ]
                                                    },{
                                                        IT:[ "Cercher&ograve; di aprire questo passaggio per voi..." ],
                                                        EN:[ "I'll try to open this passage for you..." ],
                                                        PL:[ "Spróbuję otworzyć dla was to przejście..." ]
                                                    }
                                                ],
                                                missionVoiceStory:[
                                                    {
                                                        IT:[ "Ma ho bisogno del vostro aiuto per ricomporre {label.artifact@1}, ora in frantumi." ],
                                                        EN:[ "But I will need your help to reforge {label.artifact@1} that has had {label.shard@6} and pieces scattered." ],
                                                        PL:[ "Ale będę potrzebować waszej pomocy, aby ponownie wykuć {label.artifact@1}, którego {label.shard@6} i kawałki zostały rozproszone." ]
                                                    },{
                                                        IT:[ "Ma non lo far&ograve; senza nulla in cambio. Portatemi {label.artifact@1}... dovrete ricostruirlo riunendo {label.shard@6}!" ],
                                                        EN:[ "But I won't do it with nothing in return. Bring me {label.artifact@1}... you'll have to rebuild it from {label.shard@6}!" ],
                                                        PL:[ "Ale nie zrobię tego za darmo. Przynieście mi {label.artifact@1}... będziecie musieli odbudować go z {label.shard@6}!" ]
                                                    },{
                                                        IT:[ "Ma ho bisogno che prima voi riuniate {label.shard@1} per ricomporre {label.artifact@1}!" ],
                                                        EN:[ "But I need you to collect {label.shard@1} to rebuild {label.artifact@1} first!" ],
                                                        PL:[ "Ale najpierw musicie zebrać {label.shard@1}, aby odbudować {label.artifact@1}!" ]
                                                    }
                                                ],
                                                missionVoice:[
                                                    {
                                                        IT:[ "Dall'altra parte sentirono una voce: \"{label.missionVoiceEvent@0} {label.missionVoicePassage@0} {label.missionVoiceStory@0}\""],
                                                        EN:[ "From the other side, they hear a voice: \"{label.missionVoiceEvent@0} {label.missionVoicePassage@0} {label.missionVoiceStory@0}\"" ],
                                                        PL:[ "Z drugiej strony usłyszeli głos: \"{label.missionVoiceEvent@0} {label.missionVoicePassage@0} {label.missionVoiceStory@0}\"" ]
                                                    },{
                                                        IT:[ "Qualcuno dall'altra parte bisbigli&ograve;: \"{label.missionVoiceEvent@0} {label.missionVoicePassage@0} {label.missionVoiceStory@0}\""],
                                                        EN:[ "Someone on the other end whispered: \"{label.missionVoiceEvent@0} {label.missionVoicePassage@0} {label.missionVoiceStory@0}\"" ],
                                                        PL:[ "Ktoś po drugiej stronie wyszeptał: \"{label.missionVoiceEvent@0} {label.missionVoicePassage@0} {label.missionVoiceStory@0}\"" ]
                                                    },{
                                                        IT:[ "Poco dopo, sentirono una voce: \"{label.missionVoiceEvent@0} {label.missionVoicePassage@0} {label.missionVoiceStory@0}\""],
                                                        EN:[ "Shortly after, they heard a voice: \"{label.missionVoiceEvent@0} {label.missionVoicePassage@0} {label.missionVoiceStory@0}\"" ],
                                                        PL:[ "Wkrótce potem usłyszeli głos: \"{label.missionVoiceEvent@0} {label.missionVoicePassage@0} {label.missionVoiceStory@0}\"" ]
                                                    }
                                                ],
                                                mission:[
                                                    {
                                                        EN:[ "{label.missionVoice@0}" ]
                                                    }
                                                ],
                                                artifact:[
                                                    {
                                                        IT:[ "l'Artefatto", "l'Artefatto Etereo", "l'artefatto", "dell'artefatto distrutto", "viene forgiato" ],
                                                        EN:[ "the Artifact", "the Ethereal Artifact", "the artifact", "of the destroyed artifact", "is forged" ],
                                                        PL:[ "Artefakt", "Eteryczny Artefakt", "artefakt", "zniszczonego artefaktu", "zostaje wykuty" ]
                                                    },{
                                                        IT:[ "il Pendente", "il Pendente di Giada", "il pendente", "del pendente distrutto", "viene forgiato" ],
                                                        EN:[ "the Pendant", "the Jade Pendant", "the pendant", "of the destroyed pendant", "is forged" ],
                                                        PL:[ "Wisior", "Nefrytowy Wisior", "wisior", "zniszczonego wisiora", "zostaje wykuty" ]
                                                    },{
                                                        IT:[ "la Gemma", "la Gemma Scarlatta", "la gemma", "della gemma frantumata", "viene forgiata" ],
                                                        EN:[ "the Gem", "the Scarlet Gem", "the gem", "of the broken gem", "is forged" ],
                                                        PL:[ "Klejnot", "Szkarłatny Klejnot", "klejnot", "roztrzaskanego klejnotu", "zostaje wykuty" ]
                                                    }
                                                ],
                                                collectMoreItems:[
                                                    {
                                                        IT:[ 10, "{label.shard@0}", "{label.shard@0}" ],
                                                        EN:[ 10, "{label.shard@0}", "{label.shard@0}" ]
                                                    }
                                                ],
                                                shard:[
                                                    {
                                                        IT:[ "Frammenti Arcani", "i Frammenti Arcani", "1 Frammento", "Frammenti", "Frammenti Arcani", "i Frammenti", "i suoi frammenti", "possono essere raccolti", "Frammenti Spezzati", "i Frammenti Spezzati" ],
                                                        EN:[ "Arcane Shards", "the Arcane Shards", "1 Shard", "Shards", "Sacred Shards", "the Shards", "its shards", "can be collected", "Broken Pieces", "the Broken Pieces" ],
                                                        PL:[ "Tajemne Odłamki", "Tajemne Odłamki", "1 Odłamek", "Odłamki", "Święte Odłamki", "Odłamków", "jego odłamki", "można zebrać", "Potłuczone Kawałki", "Potłuczone Kawałki" ]
                                                    },{
                                                        IT:[ "Schegge Solari", "le Schegge Solari", "1 Scheggia", "Schegge", "Schegge Solari", "le Schegge", "le sue schegge", "possono essere raccolte", "Schegge Cadute", "le Schegge Cadute" ],
                                                        EN:[ "Solar Shards", "the Solar Shards", "1 Shard", "Shards", "Solar Shards", "the Shards", "its shards", "can be collected", "Fallen Shards", "the Fallen Shards" ],
                                                        PL:[ "Słoneczne Odłamki", "Słoneczne Odłamki", "1 Odłamek", "Odłamki", "Słoneczne Odłamki", "Odłamków", "jego odłamki", "można zebrać", "Upadłe Odłamki", "Upadłe Odłamki" ]
                                                    },{
                                                        IT:[ "Scaglie Ambrate", "le Scaglie Ambrate", "1 Scaglia", "Scaglie", "Scaglie Ambrate", "le Scaglie", "le sue scaglie", "possono essere raccolte", "Scaglie Perdute", "le Scaglie Perdute" ],
                                                        EN:[ "Amber Scales", "the Amber Scales", "1 Scale", "Scales", "Amber Scales", "the Scales", "its scales", "can be collected", "Lost Scales", "the Lost Scales" ],
                                                        PL:[ "Bursztynowe Łuski", "Bursztynowe Łuski", "1 Łuska", "Łuski", "Bursztynowe Łuski", "Łusek", "jego łuski", "można zebrać", "Zagubione Łuski", "Zagubione Łuski" ]
                                                    }
                                                ],
                                                forge:[
                                                    {
                                                        IT:[ "Forgia Magica", "la Zona della Forgia Magica", "la Forgia Magica", "Forgia del Fuoco Magico", "sulla Zona della Forgia Magica", "sulla Forgia Magica" ],
                                                        EN:[ "Magic Forge", "the Magic Forge Zone", "the Magic Forge", "Forge with Magic Fire", "on the Magic Forge Zone", "on the Magic Forge" ],
                                                        PL:[ "Magicznej Kuźni", "Strefa Magicznej Kuźni", "Magiczna Kuźnia", "Kuźnia z Magicznym Ogniem", "w Strefie Magicznej Kuźni", "na Magicznej Kuźni" ]
                                                    },{
                                                        IT:[ "Forgia Leggendaria", "la Zona della Forgia Leggendaria", "la Forgia Leggendaria", "Forgia del Fuoco Leggendario", "sulla Zona della Forgia Leggendaria", "sulla Forgia Leggendaria" ],
                                                        EN:[ "Legendary Forge", "the Legendary Forge Zone", "the Legendary Forge", "Forge with the Fire of the Legends", "on the Legendary Forge Zone", "on the Legendary Forge" ],
                                                        PL:[ "Legendarnej Kuźni", "Strefa Legendarnej Kuźni", "Legendarna Kuźnia", "Kuźnia z Ogniem Legend", "w Strefie Legendarnej Kuźni", "na Legendarnej Kuźni" ]
                                                    },{
                                                        IT:[ "Forgia Dimenticata", "la Zona della Forgia Dimenticata", "la Forgia Dimenticata", "Forgia del Fuoco Dimenticato", "sulla Zona della Forgia Dimenticata", "sulla Forgia Dimenticata" ],
                                                        EN:[ "Forgotten Forge", "the Forgotten Forge Zone", "the Forgotten Forge", "Forge with the Forgotten Fire", "on the Forgotten Forge Zone", "on the Forgotten Forge" ],
                                                        PL:[ "Zapomnianej Kuźni", "Strefa Zapomnianej Kuźni", "Zapomniana Kuźnia", "Kuźnia z Zapomnianym Ogniem", "w Strefie Zapomnianej Kuźni", "na Zapomnianej Kuźni" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.shard:capital@1}"
                                        },{
                                            EN:"{label.forge:capital@2}"
                                        },{
                                            EN:"{label.artifact:capital@1}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.purpose@0} {label.gate@0} {label.mission@0}"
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
                                            PL:"Wykonajcie cele w podanej kolejności:"
                                        }
                                    ],
                                    rules:[
                                        [
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        EN:"{label.shard@0}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Raccogliere almeno 10 {label.shard@4}",
                                                        EN:"Collect at least 10 {label.shard@4}",
                                                        PL:"Zbierz co najmniej 10 {label.shard@4}"
                                                    }
                                                ],
                                                campaignSummary:[
                                                    {
                                                        IT:"Raccogliere almeno 7 {label.shard@4}",
                                                        EN:"Collect at least 7 {label.shard@4}",
                                                        PL:"Zbierz co najmniej 7 {label.shard@4}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"objective",
                                                name:[
                                                    {
                                                        EN:"{label.forge@3}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        IT:"Usare {label.shard@5} per forgiare {label.artifact@0} tramite {label.forge@2}",
                                                        EN:"Use {label.shard@5} to forge {label.artifact@0} at the {label.forge@0}",
                                                        PL:"Użyj {label.shard@5}, aby wykuć {label.artifact@0} w {label.forge@0}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.shard@0}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"{label.shard:capital@1} {label.shard@7} dai nemici. Ogni volta che un Eroe uccide un Mostro Errante o un Generale, lancia 2 {symbol.blackDie}. Per ogni {symbol.fang} risultante, gli Eroi guadagnano {label.shard@2}. Posiziona dei segnalini Salute {label.forge@5} per tenere traccia dei frammenti raccolti.",
                                                        EN:"{label.shard:capital@1} {label.shard@7} from the Enemies. Every time a Hero kills a Roaming Monster or a Leader, they roll 2 {symbol.blackDie}. For each {symbol.fang} rolled, the Heroes gets {label.shard@2}. Place Health tokens {label.forge@5} to keep track of the collected Shards.",
                                                        PL:"{label.shard:capital@1} {label.shard@7} od Wrogów. Za każdym razem, gdy Bohater zabija Grasującego Potwora lub Dowódcę, rzuca 2 {symbol.blackDie}. Za każdy wyrzucony {symbol.fang} Bohaterowie zdobywają {label.shard@2}. Umieśćcie żetony Zdrowia {label.forge@5}, aby śledzić zebrane Odłamki."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.shard@8}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"I segnalini Obiettivo sul lato colorato rappresentano {label.shard@9}, che sono le parti pi&ugrave; grandi {label.artifact@3}. Qualsiasi Eroe che si trova in una Zona con un segnalino Obiettivo sul lato colorato pu&ograve; spendere 1 azione per scartare il segnalino Obiettivo e raccogliere {label.shard@2}.",
                                                        EN:"Color-side-up Objective tokens represent {label.shard@9}, which are the biggest parts {label.artifact@3}. Any Hero standing on a color-side-up Objective token Zone may spend 1 action to discard the Objective token and collect {label.shard@2}.",
                                                        PL:"Żetony Celu odsłonięte kolorową stroną reprezentują {label.shard@9}, które są największymi częściami {label.artifact@3}. Dowolny Bohater znajdujący się w Strefie z żetonem Celu odsłoniętym kolorową stroną może wydać 1 akcję, aby odrzucić żeton Celu i zebrać {label.shard@2}."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.forge:capital@2}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"La Zona con un segnalino Obiettivo grigio &egrave; {label.forge@1}. Una volta che gli Eroi hanno raccolto collettivamente almeno 10 {label.shard@3}, qualsiasi Eroe {label.forge@4} pu&ograve; spendere 1 azione per Forgiare {label.artifact@1}. Non appena {label.artifact@2} {label.artifact@4}, {label.questVictory@0}.",
                                                        EN:"The Zone with a gray Objective token is {label.forge@1}. Once the Heroes collectively gathered at least 10 {label.shard@3}, any Hero standing {label.forge@4} may spend 1 action to Forge {label.artifact@1}. As soon as {label.artifact@2} {label.artifact@4}, {label.questVictory@0}.",
                                                        PL:"Strefa z szarym żetonem Celu to {label.forge@1}. Gdy Bohaterowie wspólnie zbiorą co najmniej 10 {label.shard@3}, dowolny Bohater {label.forge@4} może wydać 1 akcję, aby wykuć {label.artifact@1}. Gdy tylko {label.artifact@2} {label.artifact@4}, {label.questVictory@0}."
                                                    }
                                                ],
                                                campaignExplanation:[
                                                    {
                                                        IT:"La Zona con un segnalino Obiettivo grigio &egrave; {label.forge@1}. Una volta che gli Eroi hanno raccolto collettivamente almeno 7 {label.shard@3}, qualsiasi Eroe {label.forge@4} pu&ograve; spendere 1 azione per Forgiare {label.artifact@1}. Non appena {label.artifact@2} {label.artifact@4}, {label.questVictory@0}.",
                                                        EN:"The Zone with a gray Objective token is {label.forge@1}. Once the Heroes collectively gathered at least 7 {label.shard@3}, any Hero standing {label.forge@4} may spend 1 action to Forge {label.artifact@1}. As soon as {label.artifact@2} {label.artifact@4}, {label.questVictory@0}.",
                                                        PL:"Strefa z szarym żetonem Celu to {label.forge@1}. Gdy Bohaterowie wspólnie zbiorą co najmniej 7 {label.shard@3}, dowolny Bohater {label.forge@4} może wydać 1 akcję, aby wykuć {label.artifact@1}. Gdy tylko {label.artifact@2} {label.artifact@4}, {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "roamingToRoom" ],
                                            gameMode: [ "collectAndForge" ],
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
                                            forCampaign:[ "full" ], // Not enough objectives for mini-campaign
                                            sideQuests:[
                                                { tags:[
                                                    [ "collectMoreItems", "visitAllRooms" ]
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
                                                    IT:"Elimina {boss.bossBadName@0}, cacciatore di Eroi",
                                                    EN:"Eliminate {boss.bossBadName@0}, the Heroes hunter",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, łowcę Bohaterów"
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
                            forCampaign:[ "2shots", "full", "nomini" ], // Not enough objectives for mini-camapign
                            forMaps:[1],
                            type:"corruption",
                            objective:{
                                EN:"One hero takes wounds and gains a token for every Leader or Roaming Monster killed. Reach a token quota to win.",
                                PL:"Jeden bohater otrzymuje rany i zdobywa żeton za każdego zabitego Dowódcę lub Grasującego Potwora. Osiągnij wymaganą liczbę żetonów, aby wygrać."
                            },
                            by:{
                                IT:"Ispirato alla Web Quest \"Hello, Darkness!\"",
                                EN:"Inspired by the Web Quest \"Hello, Darkness!\"",
                                PL:"Zainspirowane Web Questem \"Hello, Darkness!\""
                            },
                            suggestedTilesCount:4,
                            versions:[
                                {
                                    labels:[
                                        [
                                            {
                                                from:[
                                                    {
                                                        IT:[ "Gli Eroi hanno trovato un portale in grado di trasportarli", "i portali", "un portale come questo" ],
                                                        EN:[ "The Heroes have found a portal that leads", "portals", "such portals" ],
                                                        PL:[ "Bohaterowie znaleźli portal, który prowadzi", "portale", "takich portali" ]
                                                    },{
                                                        IT:[ "Gli Eroi stringevano in mano la Pergamena Arcana che li avrebbe portati", "le Pergamene Arcane", "una pergamena come questa" ],
                                                        EN:[ "The Heroes held in their hands the Arcane Scroll that would bring them", "Arcane Scrolls", "such scrolls" ],
                                                        PL:[ "Bohaterowie trzymali w dłoniach Arkaniczny Zwój, który miał ich zaprowadzić", "Arkaniczne Zwoje", "takich zwojów" ]
                                                    },{
                                                        IT:[ "La Mappa Oscura indicava il passaggio li avrebbe portati", "le Mappe Oscure", "una mappa come questa" ],
                                                        EN:[ "The Dark Map indicated the passage would take them", "Dark Maps", "such maps" ],
                                                        PL:[ "Mroczna Mapa wskazywała przejście, które miało ich zaprowadzić", "Mroczne Mapy", "takich map" ]
                                                    }
                                                ],
                                                to:[
                                                    {
                                                        IT:[ "all'interno del castello, direttamente dalle profondit&agrave; della foresta." ],
                                                        EN:[ "straight to the castle directly from the depths of the woods." ],
                                                        PL:[ "prosto do zamku, wprost z głębi lasu." ]
                                                    },{
                                                        IT:[ "nelle segrete della torre del mago." ],
                                                        EN:[ "to the dungeon of the wizard's tower." ],
                                                        PL:[ "do lochów wieży maga." ]
                                                    },{
                                                        IT:[ "alla loro ultima battaglia." ],
                                                        EN:[ "to their last battle." ],
                                                        PL:[ "na ich ostatnią bitwę." ]
                                                    }
                                                ],
                                                forWho:[
                                                    {
                                                        IT:[ "Ma gli uomini normali non potrebbero usare {label.from@2}," ],
                                                        EN:[ "An ordinary man could not use {label.from@2}," ],
                                                        PL:[ "Zwykły człowiek nie mógłby użyć {label.from@2}," ]
                                                    },{
                                                        IT:[ "Ma solo poche creature sono in grado di domare {label.from@2}," ],
                                                        EN:[ "But only a few creatures can tame {label.from@2}," ],
                                                        PL:[ "Lecz tylko nieliczne istoty potrafią okiełznać {label.from@2}," ]
                                                    },{
                                                        IT:[ "Ma nessun essere umano riuscirebbe a resistere a {label.from@2}," ],
                                                        EN:[ "But no human being could resist {label.from@2}," ],
                                                        PL:[ "Lecz żadna ludzka istota nie zdołałaby oprzeć się {label.from@2}," ]
                                                    }
                                                ],
                                                if:[
                                                    {
                                                        IT:[ "perch&eacute; riuscirebbe a corrompere la sua anima fino al midollo."],
                                                        EN:[ "for it would corrupt their soul to the core." ],
                                                        PL:[ "gdyż spaczyłoby to ich duszę do cna." ]
                                                    },{
                                                        IT:[ "perch&eacute; ne risucchierebbe la vita in un attimo."],
                                                        EN:[ "for it would drain the life out of them in an instant." ],
                                                        PL:[ "gdyż wyssałoby z nich życie w mgnieniu oka." ]
                                                    },{
                                                        IT:[ "perch&eacute; ne trasformerebbe il corpo in pietra."],
                                                        EN:[ "for it would turn his body into stone." ],
                                                        PL:[ "gdyż zamieniłoby jego ciało w kamień." ]
                                                    }
                                                ],
                                                luck1:[
                                                    {
                                                        IT:[ "Fortunatamente, {label.specialOne@1} fa parte del gruppo," ],
                                                        EN:[ "Luckily, the party has {label.specialOne@1} amongst them," ],
                                                        PL:[ "Na szczęście w drużynie jest {label.specialOne@1}," ]
                                                    },{
                                                        IT:[ "Ma {label.specialOne@1} fa parte del gruppo," ],
                                                        EN:[ "But {label.specialOne@1} is part of the party," ],
                                                        PL:[ "Lecz {label.specialOne@1} należy do drużyny," ]
                                                    },{
                                                        IT:[ "Alla spedizione partecipa anche {label.specialOne@1}," ],
                                                        EN:[ "{label.specialOne:capital@1} also participates in the expedition," ],
                                                        PL:[ "{label.specialOne:capital@1} również bierze udział w wyprawie," ]
                                                    }
                                                ],
                                                luck2:[
                                                    {
                                                        IT:[ "e {label.specialOne@0} sono in grado di manipolare e controllare {label.from@1}." ],
                                                        EN:[ "and {label.specialOne@0} can manipulate {label.from@1} to do their bidding." ],
                                                        PL:[ "a {label.specialOne@0} potrafią manipulować {label.from@1}, by czyniły ich wolę." ]
                                                    },{
                                                        IT:[ "e {label.specialOne@0} sanno molto bene come controllare {label.from@1}." ],
                                                        EN:[ "and {label.specialOne@0} know very well how to control {label.from@1}." ],
                                                        PL:[ "a {label.specialOne@0} doskonale wiedzą, jak kontrolować {label.from@1}." ]
                                                    },{
                                                        IT:[ "e {label.specialOne@0} studiano {label.from@1} da secoli." ],
                                                        EN:[ "and {label.specialOne@0} have been studying {label.from@1} for centuries." ],
                                                        PL:[ "a {label.specialOne@0} od wieków studiują {label.from@1}." ]
                                                    }
                                                ],
                                                specialOne:[
                                                    {
                                                        IT:[ "i Mezzi Demoni", "un Mezzo Demone", "l'Eroe Mezzo Demone", "Assorbire l'Oscurit&agrave;", "Portare a {label.tokensCount} il Potere Oscuro", "Potere Oscuro", "il \"Mezzo Demone\"", "dall'oscurit&agrave;", "il suo Potere Oscuro", "le fonti di Energia Oscura", "", "distruggerlo", "Assorbire l'Oscurit&agrave;", "Cumuli di Oscurit&agrave;", "il suo Potere Oscuro arriva a {label.tokensCount}", "rappresentate", "di Mezzi Demoni" ],
                                                        EN:[ "Half-Demons", "a Half-Demon", "the Half-Demon Hero", "Absorb Darkness", "Reach {label.tokensCount} Darkness Power", "Darkness Power", "the \"Half-Demon\"", "from the Darkness", "their Darkness Power", "sources of Dark Energy", "", "destroy it", "Absorbing Darkness", "Beacons of Darkness", "Darkness Power reaches {label.tokensCount}", "represented", "the Half-Demons" ],
                                                        PL:[ "Półdemony", "Półdemon", "Bohater Półdemon", "Pochłoń Mrok", "Osiągnij {label.tokensCount} Mrocznej Mocy", "Mroczna Moc", "\"Półdemonem\"", "z Mroku", "swoją Mroczną Moc", "źródła Mrocznej Energii", "", "zniszczyć je", "Pochłanianie Mroku", "Latarnie Mroku", "Mroczna Moc osiąga {label.tokensCount}", "przedstawione", "Półdemonów" ]
                                                    },{
                                                        IT:[ "i Figli del Bosco", "un Figlio del Bosco", "l'Eroe Figlio del Bosco", "Assorbire lo Spirito", "Portare a {label.tokensCount} lo Spirito Arboreo", "Spirito Arboreo", "il \"Figlio del Bosco\"", "dalle ombre", "il suo Spirito Arboreo", "le radici dello Spirito Arboreo", "", "raccoglierla", "Assorbire lo Spirito", "Radici dello Spirito", "il suo Spirito Arboreo arriva a {label.tokensCount}", "rappresentate", "dei Figli del Bosco" ],
                                                        EN:[ "the Children of the Woods", "a Child of the Woods", "the Child of the Woods Hero", "Absorb the Spirit", "Reach {label.tokensCount} Arboreal Spirit", "Arboreal Spirit", "the \"Child of the Woods \"", "from the shadows", "his Arboreal Spirit", "the roots of the Arboreal Spirit", "", "harvest it", "Absorb the Spirit", "Roots of the Spirit", "his Arboreal Spirit reaches {label.tokensCount}", "represented", "the Children of the Woods" ],
                                                        PL:[ "Dzieci Lasu", "Dziecko Lasu", "Bohater Dziecko Lasu", "Pochłoń Ducha", "Osiągnij {label.tokensCount} Ducha Drzew", "Duch Drzew", "\"Dzieckiem Lasu\"", "z cieni", "swojego Ducha Drzew", "korzenie Ducha Drzew", "", "zebrać je", "Pochłanianie Ducha", "Korzenie Ducha", "Duch Drzew osiąga {label.tokensCount}", "przedstawione", "Dzieci Lasu" ]
                                                    },{
                                                        IT:[ "gli Adepti del Cielo", "un Adepto del Cielo", "l'Eroe Adepto del Cielo", "Assorbire l'Essenza", "Portare a {label.tokensCount} l'Essenza Notturna", "Essenza Notturna", "l'\"Adepto del Cielo\"", "della notte", "la sua Essenza Notturna", "i globi di Essenza Notturna", "", "frantumarlo", "Assorbire l'Essenza Notturna", "Globi di Essenza Notturna", "la sua Essenza Notturna arriva a {label.tokensCount}", "rappresentati", "degli Adepti del Cielo" ],
                                                        EN:[ "the Sky Adepts", "a Sky Adept", "the Sky Adept Hero", "Absorb the Essence", "Reach {label.tokensCount} Night Essence", "Night Essence", "the \"Sky Adept\"", "from the night", "his Night Essence", "the orbs of Night Essence", "", "shatter it", "Absorb the Night Essence", "Orbs of Night Essence", "Night Essence reaches {label.tokensCount}", "represented", "the Sky Adepts" ],
                                                        PL:[ "Adepci Nieba", "Adept Nieba", "Bohater Adept Nieba", "Pochłoń Esencję", "Osiągnij {label.tokensCount} Nocnej Esencji", "Nocna Esencja", "\"Adeptem Nieba\"", "z nocy", "swoją Nocną Esencję", "kule Nocnej Esencji", "", "roztrzaskać je", "Pochłanianie Nocnej Esencji", "Kule Nocnej Esencji", "Nocna Esencja osiąga {label.tokensCount}", "przedstawione", "Adeptów Nieba" ]
                                                    }
                                                ],
                                                bossBeat:BOSSBEAT,
                                                questVictory:QUESTVICTORY,
                                                tokensCount:[
                                                    {
                                                        EN:[ 7 ]
                                                    }
                                                ],
                                                roundLimit:[
                                                    {
                                                        EN:[ 7 ]
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    title:[
                                        {
                                            EN:"{label.from:capital@1}"
                                        },{
                                            EN:"{label.specialOne:capital@0}"
                                        },{
                                            EN:"{label.specialOne:capital@5}"
                                        }
                                    ],
                                    story:[
                                        {
                                            EN:"{label.from@0} {label.to@0} {label.forWho@0} {label.if@0} {label.luck1@0} {label.luck2@0}"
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
                                                        EN:"{label.specialOne@3}"
                                                    }
                                                ],
                                                summary:[
                                                    {
                                                        EN:"{label.specialOne@4}"
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.specialOne@5}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Scegli un Eroe che sia {label.specialOne@6}. Sar&agrave; in grado di assorbire l'energia {label.specialOne@7}. Ogni volta che un Eroe elimina un Generale o un Mostro Errante che si trova in una Zona di Ombra, {label.specialOne@2} subisce 1 ferita e fa avanzare di 1 {label.specialOne@8} (posiziona 1 segnalino {symbol.corruptionToken} sulla sua carta Eroe).",
                                                        EN:"Choose a Hero to be {label.specialOne@6}. They can absorb the energy {label.specialOne@7}. Every time any Hero kills a Leader or a Roaming Monster that is in a Shadow Zone, {label.specialOne@2} takes 1 Wound and advances {label.specialOne@8} by 1 (place 1 {symbol.corruptionToken} token on their Hero Card).",
                                                        PL:"Wybierzcie Bohatera, który będzie {label.specialOne@6}. Potrafi on pochłaniać energię {label.specialOne@7}. Za każdym razem, gdy dowolny Bohater zabija Dowódcę lub Grasującego Potwora znajdującego się w Strefie Cienia, {label.specialOne@2} otrzymuje 1 Ranę i zwiększa {label.specialOne@8} o 1 (umieśćcie 1 żeton {symbol.corruptionToken} na jego Karcie Bohatera)."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.specialOne@13}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"{label.specialOne:capital@9} sono {label.specialOne@15} dai segnalini Obiettivo. Quando si trova in una Zona con un segnalino Obiettivo, {label.specialOne@2} pu&ograve; spendere 1 azione per {label.specialOne@11}. Rimuove il segnalino Obiettivo dal Dungeon, subisce 1 Ferita e aumenta {label.specialOne@8} di 1 (posiziona 1 segnalino {symbol.corruptionToken} sulla sua Carta Eroe).",
                                                        EN:"{label.specialOne:capital@9} are {label.specialOne@15} by Objective tokens. When standing in a Zone with an Objective token, {label.specialOne@2} may spend 1 action to {label.specialOne@11}. It removes the Objective token from the Dungeon, takes 1 Wound, and advances {label.specialOne@8} by 1 (place 1 {symbol.corruptionToken} token on their Hero Card).",
                                                        PL:"{label.specialOne:capital@9} są {label.specialOne@15} przez żetony Celu. Znajdując się w Strefie z żetonem Celu, {label.specialOne@2} może wydać 1 akcję, aby {label.specialOne@11}. Usuwa żeton Celu z Podziemi, otrzymuje 1 Ranę i zwiększa {label.specialOne@8} o 1 (umieśćcie 1 żeton {symbol.corruptionToken} na jego Karcie Bohatera)."
                                                    }
                                                ]
                                            }
                                        ],[
                                            {
                                                type:"rule",
                                                name:[
                                                    {
                                                        EN:"{label.specialOne@12}"
                                                    }
                                                ],
                                                explanation:[
                                                    {
                                                        IT:"Non appena {label.specialOne@2} ha {label.tokensCount@0} segnalini {symbol.corruptionToken} ({label.specialOne@14}), {label.questVictory@0}.",
                                                        EN:"As soon as {label.specialOne@2} has {label.tokensCount@0} {symbol.corruptionToken} tokens ({label.specialOne@14}), {label.questVictory@0}.",
                                                        PL:"Gdy tylko {label.specialOne@2} ma {label.tokensCount@0} żetonów {symbol.corruptionToken} ({label.specialOne@14}), {label.questVictory@0}."
                                                    }
                                                ]
                                            }
                                        ]
                                    ],
                                    map:[
                                        {
                                            structure:[ "maze" ],
                                            gameMode: [ "targetsSmall" ],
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
                                                    IT:"Elimina {boss.bossBadName@0}, a caccia {label.specialOne@16}",
                                                    EN:"Eliminate {boss.bossBadName@0}, {label.specialOne@16} hunter",
                                                    PL:"Wyeliminuj {boss.bossBadName@0}, łowcę {label.specialOne@16}"
                                                }
                                            }
                                        ],
                                        preparation:{
                                            IT:"<p>{label.specialOne:capital@2} scarta tutti i segnalini {symbol.corruptionToken} e non assorbe pi&ugrave; l'energia {label.specialOne@7}.</p>",
                                            EN:"<p>{label.specialOne:capital@2} discards all the {symbol.corruptionToken} tokens  and no longer absorb the energy {label.specialOne@7}.</p>",
                                            PL:"<p>{label.specialOne:capital@2} odrzuca wszystkie żetony {symbol.corruptionToken} i nie pochłania już energii {label.specialOne@7}.</p>"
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