ModManager.modules.push(function(){

    return [
        {

            id:"interface",
            needs:[ ],
            provides:[ "interface" ],
            label:{
                EN:"Massive Randomness 2 UI configuration"
            },
            content:[
                {
                    type:"interface",
                    data:{
                        settings:[
                            {
                                type:"includeExclude",
                                isMandatory:true,
                                title:{
                                    IT:"Materiali disponibili",
                                    EN:"Available components",
                                    PL:"Dostępne komponenty"
                                },
                                entries:[
                                    {
                                        code:"A",
                                        isMandatory:true,
                                        isDefault:true,
                                        label:{
                                            EN:"Massive Darkness 2: Hellscape"
                                        },
                                        description:{
                                            IT:"La scatola base del gioco",
                                            EN:"The game core box",
                                            PL:"Podstawowa wersja gry"
                                        },
                                        tags:[ "md2-hellscape" ]
                                    },{
                                        code:"C",
                                        idOption:"md2-heavenfall",
                                        label:{
                                            EN:"Massive Darkness 2: Heavenfall"
                                        },
                                        description:{
                                            IT:"4 tessere paradiso, Modalit&agrave; Campagna e boss",
                                            EN:"4 heaven tiles, Campaign Mode, and bosses",
                                            PL:"4 kafelki nieba, tryb Kampanii i bossowie"
                                        },
                                        tags:[ "md2-heavenfall" ]
                                    },{
                                        code:"G",
                                        label:{
                                            EN:"Massive Darkness 2: Rainbow Crossing"
                                        },
                                        description:{
                                            IT:"4 tessere arcobaleno",
                                            EN:"4 rainbow tiles",
                                            PL:"4 kafelki tęczy"
                                        },
                                        tags:[ "md2-rainbowcrossing" ]
                                    },{
                                        idOption:"campaign-upgradepack",
                                        code:"H",
                                        label:{
                                            IT:"Massive Darkness 2: Pack di Aggiornamento",
                                            EN:"Massive Darkness 2: Upgrade Pack",
                                            PL:"Massive Darkness 2: Upgrade Pack"
                                        },
                                        description:{
                                            IT:"Carte della Campagna Prologo e boss",
                                            EN:"Prologue Campaign cards and boss",
                                            PL:"Karty Kampanii Prolog i boss"
                                        },
                                        tags:[ "campaign-upgradepack" ]
                                    },{
                                        ifMenuOptionSelected:[ "campaign-upgradepack" ],
                                        code:"I",
                                        label:{
                                            IT:"Massive Darkness: Ciclope Scudiera e Ciclope Spaccarupi",
                                            EN:"Massive Darkness: Spearmaiden Cyclops and Cliffbreaker Cyclops",
                                            PL:"Massive Darkness: Spearmaiden Cyclops and Cliffbreaker Cyclops"
                                        },
                                        description:{
                                            EN:"Boss"
                                        },
                                        tags:[ "campaign-upgradepack-cyclopsduo" ]
                                    },{
                                        ifMenuOptionSelected:[ "campaign-upgradepack" ],
                                        code:"J",
                                        label:{
                                            EN:"Massive Darkness: Hellephant"
                                        },
                                        description:{
                                            EN:"Boss"
                                        },
                                        tags:[ "campaign-upgradepack-hellephant" ]
                                    },{
                                        code:"K",
                                        label:{
                                            IT:"Massive Darkness 2: Quattro Cavalieri",
                                            EN:"Massive Darkness 2: Four Horsemen Pack",
                                            PL:"Massive Darkness 2: Four Horsemen Pack"
                                        },
                                        description:{
                                            EN:"Boss"
                                        },
                                        tags:[ "campaign-fourhorsemen" ]
                                    },{
                                        code:"L",
                                        label:{
                                            EN:"Massive Darkness 2: Darkbringer"
                                        },
                                        description:{
                                            EN:"Boss"
                                        },
                                        tags:[ "campaign-darkbringer" ]
                                    },{
                                        code:"D",
                                        label:{
                                            EN:"Massive Darkness"
                                        },
                                        description:{
                                            IT:"9 tessere dungeon",
                                            EN:"9 dungeon tiles",
                                            PL:"9 kafelków podziemi"
                                        },
                                        tags:[ "md1-base" ]
                                    },{
                                        code:"B",
                                        label:{
                                            IT:"Massive Darkness: Una Missione di Lava &amp; Cristalli",
                                            EN:"Massive Darkness: A Quest of Crystal & Lava",
                                            PL:"Massive Darkness: A Quest of Crystal & Lava"
                                        },
                                        description:{
                                            IT:"6 tessere cristalli/lava",
                                            EN:"6 crystal/lava tiles",
                                            PL:"6 kafelków kryształów/lawy"
                                        },
                                        tags:[ "md2-crystallava-cl" ]
                                    },{
                                        code:"b",
                                        label:{
                                            IT:"Massive Darkness: Una Missione di Lava &amp; Cristalli",
                                            EN:"Massive Darkness: A Quest of Crystal & Lava",
                                            PL:"Massive Darkness: A Quest of Crystal & Lava"
                                        },
                                        description:{
                                            IT:"9 tessere dungeon che replicano quelle di Massive Darkness 1",
                                            EN:"9 dungeon tiles replicating Massive Darkness 1 tiles",
                                            PL:"9 kafelków podziemi odwzorowujących kafelki Massive Darkness 1"
                                        },
                                        tags:[ "md2-crystallava-up" ]
                                    },{
                                        ifFlag:"zombicide",
                                        code:"E",
                                        label:{
                                            EN:"Zombicide: Black Plague"
                                        },
                                        description:{
                                            IT:"9 tessere esterne",
                                            EN:"9 outdoor tiles",
                                            PL:"9 kafelków plenerowych"
                                        },
                                        tags:[ "zc-blackplague" ]
                                    },{
                                        ifFlag:"zombicide",
                                        code:"F",
                                        label:{
                                            EN:"Zombicide: Green Horde"
                                        },
                                        description:{
                                            IT:"9 tessere esterne/villaggio",
                                            EN:"9 outdoor/village tiles",
                                            PL:"9 kafelków plenerowych/wioski"
                                        },
                                        tags:[ "zc-greenhorde" ]
                                    },{
                                        ifFlag:"zombicide",
                                        code:"f",
                                        label:{
                                            EN:"Zombicide: Friends and Foes"
                                        },
                                        description:{
                                            IT:"5 tessere esterne/villaggio",
                                            EN:"5 outdoor/village tiles",
                                            PL:"5 kafelków plenerowych/wioski"
                                        },
                                        tags:[ "zc-friendfoes" ]
                                    },{
                                        ifFlag:"zombicide",
                                        code:"e",
                                        label:{
                                            EN:"Zombicide: Wulfsburg"
                                        },
                                        description:{
                                            IT:"2 tessere torre",
                                            EN:"2 tower tiles",
                                            PL:"2 kafelki wieży"
                                        },
                                        tags:[ "zc-wulfsburg" ]
                                    },{
                                        ifFlag:"zombicide",
                                        code:"M",
                                        label:{
                                            EN:"Zombicide: White Death"
                                        },
                                        description:{
                                            IT:"9 tessere innevate",
                                            EN:"9 snow tiles",
                                            PL:"9 kafelków śnieżnych"
                                        },
                                        tags:[ "zc-whitedeath" ]
                                    },{
                                        ifFlag:"zombicide",
                                        code:"m",
                                        label:{
                                            EN:"Zombicide: Eternal Empire"
                                        },
                                        description:{
                                            IT:"4 tessere innevate",
                                            EN:"4 snow tiles",
                                            PL:"4 kafelki śnieżne"
                                        },
                                        tags:[ "zc-eternalempire" ]
                                    }
                                ]
                            },{
                                type:"includeExclude",
                                isSingleOption:true,
                                isMandatory:true,
                                title:{
                                    IT:"Ponti",
                                    EN:"Bridges",
                                    PL:"Mosty"
                                },
                                entries:[
                                    {
                                        code:"U",
                                        isDefault:true,
                                        label:{
                                            IT:"Due uscite",
                                            EN:"Two Exits",
                                            PL:"Dwa wyjścia"
                                        },
                                        description:{
                                            IT:"Le tessere ponte possono essere attraversate orizzontalmente oppure verticalmente.",
                                            EN:"Bridge tiles can be crossed horizontally or vertically.",
                                            PL:"Kafelki mostu można przekraczać poziomo lub pionowo."
                                        },
                                        tags:[ "bridge-default-twoexits" ]
                                    },{
                                        code:"u",
                                        label:{
                                            IT:"Quattro uscite",
                                            EN:"Four exits",
                                            PL:"Cztery wyjścia"
                                        },
                                        description:{
                                            IT:"Le tessere ponte possono essere attraversate da ogni direzione.",
                                            EN:"Bridge tiles can be crossed from any direction.",
                                            PL:"Kafelki mostu można przekraczać z każdego kierunku."
                                        },
                                        tags:[ "bridge-default-fourexits" ]
                                    }
                                ]
                            },{
                                type:"includeSelected",
                                ifMenuOptionSelected:[ "md2-heavenfall" ],
                                isSingleOption:true,
                                isMandatory:true,
                                title:{
                                    IT:"Generatore",
                                    EN:"Generator",
                                    PL:"Generator"
                                },
                                entries:[
                                    {
                                        idOption:"generator-oneshot",
                                        code:"V",
                                        isDefault:true,
                                        label:{
                                            IT:"Avventura one-shot",
                                            EN:"One-shot quest",
                                            PL:"Misja jednorazowa"
                                        },
                                        description:{
                                            IT:"Genera un'avventura one-shot.",
                                            EN:"Generate a one-shot quest.",
                                            PL:"Generuje pojedynczą misję."
                                        },
                                        tags:[ "generator-oneshot" ]
                                    },{
                                        idOption:"generator-campaign",
                                        code:"v",
                                        label:{
                                            IT:"Campagna",
                                            EN:"Campaign",
                                            PL:"Kampania"
                                        },
                                        description:{
                                            IT:"Genera una serie di avventure da giocare in sequenza seguendo le regole di Massive Darkness 2: Heavenfall.",
                                            EN:"Generate a series of adventures to be played in sequence following the rules of Massive Darkness 2: Heavenfall.",
                                            PL:"Generuje serię przygód rozgrywanych po kolei zgodnie z zasadami Massive Darkness 2: Heavenfall."
                                        },
                                        tags:[ "generator-campaign", "generator-campaign-standard", "campaign-full",  "boss" ]
                                    },{
                                        idOption:"generator-campaign-mini",
                                        code:"w",
                                        label:{
                                            IT:"Mini-campagna",
                                            EN:"Mini-campaign",
                                            PL:"Mini-kampania"
                                        },
                                        description:{
                                            IT:"Genera una breve serie di avventure da giocare in sequenza seguendo le regole delle mini-campagne.",
                                            EN:"Generate a short series of adventures to be played in sequence following the mini-campaign rules.",
                                            PL:"Generuje krótką serię przygód rozgrywanych po kolei zgodnie z zasadami mini-kampanii."
                                        },
                                        tags:[ "generator-campaign", "generator-campaign-standard", "campaign-mini",  "boss" ]
                                    },{
                                        idOption:"generator-campaign-2shots",
                                        code:"W",
                                        label:{
                                            IT:"Campagna 2-shot",
                                            EN:"2-shot campaign",
                                            PL:"Kampania 2-misyjna"
                                        },
                                        description:{
                                            IT:"Genera una brevissima campagna di 2 missioni da giocare in sequenza, seguendo le <a target=_blank href='https://boardgamegeek.com/thread/3460934/2-shot-campaign'>house rules</a> dell'utente <a target=_blank href='https://boardgamegeek.com/user/Rough_neck'>Roughneck CC</a> di BGG.",
                                            EN:"Generates a very short campaign of 2 missions to be played in sequence, following the BGG user <a target=_blank href='https://boardgamegeek.com/user/Rough_neck'>Roughneck CC</a> <a target=_blank href='https://boardgamegeek.com/thread/3460934/2-shot-campaign'>house rules</a>.",
                                            PL:"Generuje bardzo krótką kampanię złożoną z 2 misji rozgrywanych po kolei, zgodnie z <a target=_blank href='https://boardgamegeek.com/thread/3460934/2-shot-campaign'>zasadami domowymi</a> użytkownika BGG <a target=_blank href='https://boardgamegeek.com/user/Rough_neck'>Roughneck CC</a>."
                                        },
                                        tags:[ "generator-campaign", "campaign-2shots",  "boss" ]
                                    }
                                ]
                            },{
                                type:"includeSelected",
                                ifMenuOptionSelected:[ "generator-oneshot" ],
                                isSingleOption:true,
                                isMandatory:true,
                                title:{
                                    IT:"Grandezza delle mappa",
                                    EN:"Map size",
                                    PL:"Rozmiar mapy"
                                },
                                entries:[
                                    {
                                        code:"0",
                                        label:{
                                            IT:"Piccola",
                                            EN:"Small",
                                            PL:"Mała"
                                        },
                                        description:{
                                            IT:"Se possibile, la mappa dell'avventura ha 1 tessera in meno rispetto a quelle suggerite.",
                                            EN:"If possible, the quest map has 1 fewer tile than suggested.",
                                            PL:"Jeśli to możliwe, mapa misji ma o 1 kafelek mniej niż sugerowano."
                                        },
                                        tags:[ "maps-size-small" ]
                                    },{
                                        code:"1",
                                        isDefault:true,
                                        label:{
                                            IT:"Normale",
                                            EN:"Normal",
                                            PL:"Normalna"
                                        },
                                        description:{
                                            IT:"La mappa dell'avventura ha il numero suggerito di tessere.",
                                            EN:"The adventure map has the suggested number of tiles.",
                                            PL:"Mapa przygody ma sugerowaną liczbę kafelków."
                                        },
                                        tags:[ "maps-size-normal" ]
                                    },{
                                        code:"2",
                                        label:{
                                            IT:"Grande",
                                            EN:"Large",
                                            PL:"Duża"
                                        },
                                        description:{
                                            IT:"Se possibile, la mappa dell'avventura ha 1 tessera in pi&ugrave; rispetto a quelle suggerite.",
                                            EN:"If possible, the quest map has 1 more tile than suggested.",
                                            PL:"Jeśli to możliwe, mapa misji ma o 1 kafelek więcej niż sugerowano."
                                        },
                                        tags:[ "maps-size-large" ]
                                    }
                                ]
                            },{
                                type:"includeSelected",
                                ifMenuOptionSelected:[ "generator-oneshot" ],
                                isSingleOption:true,
                                isMandatory:true,
                                title:{
                                    IT:"Stile della mappa",
                                    EN:"Map style",
                                    PL:"Styl mapy"
                                },
                                entries:[
                                    {
                                        code:"Z",
                                        isDefault:true,
                                        label:{
                                            IT:"Uniforme",
                                            EN:"Uniform",
                                            PL:"Jednolity"
                                        },
                                        description:{
                                            IT:"Tutte le tessere della mappa mostrano la stessa ambientazione.",
                                            EN:"All tiles on the map show the same setting.",
                                            PL:"Wszystkie kafelki mapy przedstawiają to samo otoczenie."
                                        },
                                        tags:[ "maps-default-uniform" ]
                                    },{
                                        code:"y",
                                        label:{
                                            IT:"Divisa",
                                            EN:"Split",
                                            PL:"Podzielony"
                                        },
                                        description:{
                                            IT:"Le tessere sulla mappa possono mostrare 2 ambientazioni diverse. Migliora la variet&agrave; di struttura cercando di mantenere una buona estetica.",
                                            EN:"The map tiles can show 2 environments. Improves the variety of structure while trying to maintain good aesthetics.",
                                            PL:"Kafelki mapy mogą przedstawiać 2 różne otoczenia. Zwiększa różnorodność struktury, starając się zachować dobrą estetykę."
                                        },
                                        tags:[ "maps-default-split" ]
                                    },{
                                        code:"z",
                                        label:{
                                            IT:"Interdimensionale",
                                            EN:"Interdimensional",
                                            PL:"Międzywymiarowy"
                                        },
                                        description:{
                                            IT:"Le tessere sulla mappa possono mostrare ambientazioni diverse. Aumenta la variet&agrave; di struttura a scapito dell'estetica.",
                                            EN:"The map tiles can show different environments. Increase layout variety to the detriment of aesthetics.",
                                            PL:"Kafelki mapy mogą przedstawiać różne otoczenia. Zwiększa różnorodność układu kosztem estetyki."
                                        },
                                        tags:[ "maps-default-notuniform" ]
                                    }
                                ]
                            },{
                                type:"includeExclude",
                                title:{
                                    IT:"Extra",
                                    EN:"Extras",
                                    PL:"Dodatki"
                                },
                                entries:[
                                    {
                                        code:"O",
                                        ifMenuOptionSelected:[ "generator-campaign", "generator-campaign-mini", "generator-campaign-2shots" ],
                                        label:{
                                            IT:"Nascondi gli spoiler",
                                            EN:"Hide spoilers",
                                            PL:"Ukryj spoilery"
                                        },
                                        description:{
                                            IT:"Le ricompense e le parti narrative vengono nascoste.",
                                            EN:"The rewards and the narrative parts are hidden.",
                                            PL:"Nagrody i fragmenty fabularne zostają ukryte."
                                        },
                                        tags:[ "campaign-hidespoilers" ]
                                    },{
                                        code:"X",
                                        ifMenuOptionSelected:[ "generator-oneshot" ],
                                        label:{
                                            IT:"Sfide",
                                            EN:"Challenges",
                                            PL:"Wyzwania"
                                        },
                                        description:{
                                            IT:"Aggiunge all'avventura delle sfide extra, che potrai decidere se accettare o meno.",
                                            EN:"It adds extra challenges to the adventure, you can decide whether to accept or not.",
                                            PL:"Dodaje do przygody dodatkowe wyzwania, które możesz przyjąć lub nie."
                                        },
                                        tags:[ "challenges-default" ]
                                    },{
                                        code:"N",
                                        ifMenuOptionSelected:[ "generator-oneshot" ],
                                        label:{
                                            IT:"Scontri con i Boss",
                                            EN:"Boss fights",
                                            PL:"Walki z Bossami"
                                        },
                                        description:{
                                            IT:"Aggiunge al termine di alcune avventure uno scontro con il boss.",
                                            EN:"It adds a boss fight at the end of some quests.",
                                            PL:"Dodaje walkę z bossem na końcu niektórych misji."
                                        },
                                        tags:[ "boss" ]
                                    },{
                                        code:"Y",
                                        ifMenuOptionSelected:[ "generator-oneshot" ],
                                        label:{
                                            IT:"Modalit&agrave; Esplorazione",
                                            EN:"Dungeon Crawling Mode",
                                            PL:"Tryb Eksploracji Podziemi"
                                        },
                                        description:{
                                            IT:"Il contenuto delle Camere &egrave; nascosto e viene mostrato quando vengono rivelate.",
                                            EN:"The content of the Chambers is hidden and is shown when they are revealed.",
                                            PL:"Zawartość Komnat jest ukryta i zostaje pokazana, gdy zostaną odkryte."
                                        },
                                        tags:[ "gamemode-dungeoncrawling" ]
                                    },{
                                        code:"y",
                                        label:{
                                            IT:"Escludi avventure non tradotte",
                                            EN:"Exclude untranslated quests",
                                            FR:"Exclure les qu&#xEA;tes non traduites",
                                            PL:"Wyklucz nieprzetłumaczone misje"

                                        },
                                        description:{
                                            IT:"Non vengono generate le avventure non disponibili nella lingua selezionata.",
                                            EN:"Adventures not available in the selected language are not generated.",
                                            FR:"Les aventures non disponibles dans la langue s&#xE9;lectionn&#xE9;e ne sont pas g&#xE9;n&#xE9;r&#xE9;es.",
                                            PL:"Misje niedostępne w wybranym języku nie są generowane."
                                        },
                                        languageExcludeTags:{
                                            IT:[ "untranslated-it" ],
                                            EN:[ "untranslated-en" ],
                                            FR:[ "untranslated-fr" ],
                                            PL:[ "untranslated-pl" ]
                                        }
                                    },{
                                        ifFlag:"zombicide",
                                        isFlag:"zombicideRules",
                                        label:{
                                            IT:"Nascondi regole per Zombicide",
                                            EN:"Hide Zombicide rules",
                                            PL:"Ukryj zasady Zombicide"

                                        },
                                        description:{
                                            IT:"Le regole comuni per giocare con le tessere di Zombicide non vengono aggiunte all'avventura.",
                                            EN:"The common rules for playing with Zombicide tiles are not added to the adventure.",
                                            PL:"Wspólne zasady gry z kafelkami Zombicide nie są dodawane do przygody."
                                        },
                                        excludeTags:[ "quest-default-zombicide" ]
                                    },{
                                        ifNotFlag:"zombicide",
                                        isButton:true,
                                        isFlagButton:"zombicide",
                                        label:{
                                            IT:"Usa",
                                            EN:"Use",
                                            PL:"Użyj"
                                        },
                                        description:{
                                            IT:"Prova ad usare alcuni componenti della serie Zombicide.",
                                            EN:"Try using some components from the Zombicide series.",
                                            PL:"Spróbuj użyć niektórych komponentów z serii Zombicide."
                                        },
                                        message:{
                                            IT:"<p>Alcuni capitoli della serie <i>Fantasy Zombicide</i> usano tessere dalla dimensione e struttura simile a quelle usate da Massive Darkness 2. Queste includono nuove ambientazioni, spazi aperti e nuovi ostacoli ma possono risultare troppo facili o difficili da affrontare con le regole di Massive Darkness 2.</p><p>Se disponi di questi materiali e ti senti <i>molto coraggioso</i>, Massive Randomness 2 pu&ograve; usarle per generare le avventure.</p><p>Vuoi provarci?</p>",
                                            EN:"<p>Some chapters in the <i>Fantasy Zombicide</i> series use tiles with a similar size and structure to those used in Massive Darkness 2. These include new environments, open spaces, and new obstacles but may be too easy or difficult to deal with the Massive Darkness 2 rules.</p><p>If you have these materials and are feeling <i>very brave</i>, Massive Randomness 2 can use them to generate adventures.</p><p>Do you want to try it?</p>",
                                            PL:"<p>Niektóre rozdziały serii <i>Fantasy Zombicide</i> używają kafelków o rozmiarze i strukturze zbliżonych do tych z Massive Darkness 2. Zawierają nowe otoczenia, otwarte przestrzenie i nowe przeszkody, ale mogą okazać się zbyt łatwe lub trudne w rozgrywce według zasad Massive Darkness 2.</p><p>Jeśli masz te materiały i czujesz się <i>bardzo odważny</i>, Massive Randomness 2 może użyć ich do generowania przygód.</p><p>Chcesz spróbować?</p>"
                                        },
                                        buttons:{
                                            yes:{
                                                IT:"Si",
                                                EN:"Yes",
                                                PL:"Tak"
                                            },
                                            no:{
                                                IT:"No",
                                                EN:"No",
                                                PL:"Nie"
                                            }
                                        }
                                    },{
                                        isButton:true,
                                        isInstallerButton:true,
                                        label:{
                                            IT:"Installa",
                                            EN:"Install",
                                            PL:"Zainstaluj"
                                        },
                                        description:{
                                            IT:"Permette di usare Massive Randomness 2 offline.",
                                            EN:"Allows you to use Massive Randomness 2 offline.",
                                            PL:"Pozwala korzystać z Massive Randomness 2 w trybie offline."
                                        }
                                    },{
                                        isHidden:true,
                                        isCounterTrigger:true,
                                        tags:[ "quests-mr-ending" ]
                                    }
                                ]
                            }
                        ],
                        supportedLanguages:{
                            EN:"English",
                            IT:"Italiano",
                            FR:"Fran&#xE7;ais",
                            PL:"Polski"
                        },
                        labels:{
                            toolName:{
                                EN:"Massive Randomness 2"
                            },
                            toolDescription:{
                                IT:"Un generatore casuale di avventure per Massive Darkness 2",
                                EN:"A Massive Darkness 2 random quest generator",
                                PL:"Losowy generator misji do Massive Darkness 2"
                            },
                            footer:{
                                IT:"Meglio su Firefox/Chrome - {toolName} - {toolVersion} - &copy; 2024 by KesieV - Sorgenti su <a target=_blank href='{sourcesAtFull}'>{sourcesAtShort}</a>",
                                EN:"Best on Firefox/Chrome - {toolName} - {toolVersion} - &copy; 2024 by KesieV - <a target=_blank href='{discordAt}'>Discord</a> - Sources at <a target=_blank href='{sourcesAtFull}'>{sourcesAtShort}</a>",
                                PL:"Najlepiej na Firefox/Chrome - {toolName} - {toolVersion} - &copy; 2024 by KesieV - <a target=_blank href='{discordAt}'>Discord</a> - Źródła na <a target=_blank href='{sourcesAtFull}'>{sourcesAtShort}</a>"
                            },
                            notice:{
                                EN:"Massive Darkness, Zombicide, and all related properties are owned by CMON Global Limited",
                                IT:"Massive Darkness, Zombicide e tutte le relative propriet&agrave; sono marchi registrati CMON Global Limited",
                                PL:"Massive Darkness, Zombicide i wszystkie powiązane własności należą do CMON Global Limited"
                            },
                            wait:{
                                IT:"Sto preparando l'avventura...",
                                EN:"Please wait...",
                                PL:"Proszę czekać..."
                            },
                            tooltipNewQuest:{
                                IT:"Genera una nuova avventura",
                                EN:"Generate a new quest",
                                PL:"Wygeneruj nową misję"
                            },
                            tooltipSettings:{
                                IT:"Impostazioni",
                                EN:"Settings",
                                PL:"Ustawienia"
                            },
                            languageUnavailable:{
                                IT:"Questa avventura non &egrave; disponibile in italiano. Puoi escludere le avventure non tradotte dalle opzioni.",
                                EN:"This adventure is not available in English. You can exclude untranslated adventures from the options.",
                                FR:"Cette aventure n&#x27;est pas disponible en fran&#xE7;ais. Vous pouvez exclure les aventures non traduites des options.",
                                PL:"Ta przygoda nie jest dostępna w języku polskim. Możesz wykluczyć nieprzetłumaczone przygody w opcjach."
                            },
                            questUnavailable:{
                                IT:"Spiacente. Questa avventura non &egrave; disponibile.",
                                EN:"Sorry. This adventure is not available.",
                                FR:"D&#xE9;sol&#xE9;. Cette aventure n&#x27;est pas disponible.",
                                PL:"Przepraszamy. Ta przygoda nie jest dostępna."
                            }
                        }
                    }
                }
            ]
        }
    ]

});
