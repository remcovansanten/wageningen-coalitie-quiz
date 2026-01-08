/**
 * Flashcard vragen voor het Coalitieakkoord "Samen aan de Slag" 2022-2026
 * Gemeente Wageningen
 *
 * Alle vragen zijn herschreven naar B1-niveau (eenvoudig Nederlands)
 * met de originele tekst als tooltip
 *
 * 120+ vragen verdeeld over 9 thema's en 3 niveaus
 */

const questions = [
    // ==========================================
    // THEMA: DIVERSITEIT & INCLUSIE
    // ==========================================

    // Niveau 1 - Starter
    {
        id: 1,
        theme: "diversiteit",
        level: 1,
        question: "Het coalitieakkoord zegt: verschillen tussen mensen maken ons sterker. Wat betekent dit?",
        originalText: "Niet alleen onze overeenkomsten ertoe doen, maar ook dat onze verschillen ons sterker maken.",
        answers: [
            { text: "We leren van elkaar omdat we allemaal anders zijn", correct: true },
            { text: "Iedereen moet hetzelfde worden", correct: false },
            { text: "Verschillen zijn slecht voor de samenleving", correct: false },
            { text: "Alleen overeenkomsten zijn belangrijk", correct: false }
        ],
        explanation: "Het coalitieakkoord zegt dat verschillen tussen mensen de stad juist sterker maken. We kunnen van elkaar leren."
    },
    {
        id: 2,
        theme: "diversiteit",
        level: 1,
        question: "Wat wil Wageningen doen tegen discriminatie?",
        originalText: "Integraal DIG- en anti-discriminatiebeleid voor gemeentelijke organisatie met concreet uitvoeringsplan met SMART-doelen.",
        answers: [
            { text: "Een plan maken met duidelijke doelen", correct: true },
            { text: "Niets, discriminatie bestaat niet in Wageningen", correct: false },
            { text: "Alleen praten over het probleem", correct: false },
            { text: "Wachten tot het vanzelf beter wordt", correct: false }
        ],
        explanation: "Wageningen maakt een plan met meetbare doelen (SMART-doelen) om discriminatie tegen te gaan."
    },
    {
        id: 3,
        theme: "diversiteit",
        level: 1,
        question: "Wat betekent 'inclusie' in het coalitieakkoord?",
        originalText: "Integrale visie op diversiteit, inclusie, gelijkwaardigheid en anti-discriminatie.",
        answers: [
            { text: "Iedereen hoort erbij en kan meedoen", correct: true },
            { text: "Alleen bepaalde groepen mogen meedoen", correct: false },
            { text: "Mensen moeten zich aanpassen aan de meerderheid", correct: false },
            { text: "Inclusie gaat alleen over mensen met een beperking", correct: false }
        ],
        explanation: "Inclusie betekent dat iedereen erbij hoort en kan meedoen, ongeacht achtergrond of beperking."
    },
    {
        id: 4,
        theme: "diversiteit",
        level: 1,
        question: "Waar wil Wageningen diversiteit ook bespreken?",
        originalText: "Werkgroep op scholen voor diversiteit in curriculum.",
        answers: [
            { text: "Op scholen, in het lesmateriaal", correct: true },
            { text: "Alleen in de gemeenteraad", correct: false },
            { text: "Nergens, het is privé", correct: false },
            { text: "Alleen op het werk", correct: false }
        ],
        explanation: "Er komt een werkgroep om diversiteit ook in het schoolprogramma te bespreken."
    },

    // Niveau 2 - Gevorderd
    {
        id: 5,
        theme: "diversiteit",
        level: 2,
        question: "Wat is een 'nulmeting' in het diversiteitsbeleid?",
        originalText: "Intern onderzoek naar stand van zaken (nulmeting). Concreet uitvoeringsplan met SMART-doelen.",
        answers: [
            { text: "Onderzoeken hoe het nu is, voordat je begint met verbeteren", correct: true },
            { text: "Beginnen bij nul met nieuw personeel", correct: false },
            { text: "Alle regels schrappen", correct: false },
            { text: "Het budget op nul zetten", correct: false }
        ],
        explanation: "Een nulmeting is onderzoeken hoe de situatie nu is. Zo kun je later meten of het beter is geworden."
    },
    {
        id: 6,
        theme: "diversiteit",
        level: 2,
        question: "Welk internationaal verdrag wordt genoemd in het diversiteitsbeleid?",
        originalText: "Integraal beleid voor stad (inclusief VN-verdrag, Regenboogbeleid).",
        answers: [
            { text: "Het VN-verdrag (Verenigde Naties)", correct: true },
            { text: "Het NATO-verdrag", correct: false },
            { text: "Het handelsverdrag met China", correct: false },
            { text: "Het Kyoto-protocol", correct: false }
        ],
        explanation: "Het VN-verdrag voor rechten van mensen met een beperking is onderdeel van het inclusiebeleid."
    },
    {
        id: 7,
        theme: "diversiteit",
        level: 2,
        question: "Wat betekent 'DIG' in het diversiteitsbeleid?",
        originalText: "Integraal DIG- en anti-discriminatiebeleid.",
        answers: [
            { text: "Diversiteit, Inclusie en Gelijkwaardigheid", correct: true },
            { text: "Directe Inzet Gemeente", correct: false },
            { text: "Democratisch Initiatief Groep", correct: false },
            { text: "Dit Is Goed", correct: false }
        ],
        explanation: "DIG staat voor Diversiteit, Inclusie en Gelijkwaardigheid - de drie pijlers van het beleid."
    },
    {
        id: 8,
        theme: "diversiteit",
        level: 2,
        question: "Hoe wil Wageningen inwoners betrekken bij diversiteitsbeleid?",
        originalText: "Participatie van inwoners en organisaties bij beleidsvorming.",
        answers: [
            { text: "Inwoners en organisaties laten meepraten over het beleid", correct: true },
            { text: "Alleen experts laten beslissen", correct: false },
            { text: "Een online enquête houden", correct: false },
            { text: "Alleen de gemeenteraad beslist", correct: false }
        ],
        explanation: "Inwoners en lokale organisaties worden actief betrokken bij het maken van diversiteitsbeleid."
    },

    // Niveau 3 - Expert
    {
        id: 9,
        theme: "diversiteit",
        level: 3,
        question: "Wat is 'Regenboogbeleid'?",
        originalText: "Integraal beleid voor stad inclusief Regenboogbeleid.",
        answers: [
            { text: "Beleid voor gelijke rechten van LHBTIQ+ personen", correct: true },
            { text: "Beleid over kleuren van gebouwen", correct: false },
            { text: "Beleid over diverse bloemen in parken", correct: false },
            { text: "Beleid over kunstwerken in de stad", correct: false }
        ],
        explanation: "Regenboogbeleid is beleid dat zorgt voor gelijke rechten en acceptatie van LHBTIQ+ personen."
    },
    {
        id: 10,
        theme: "diversiteit",
        level: 3,
        question: "Wat betekent een 'toetsingsmechanisme' voor beleid?",
        originalText: "Toetsingsmechanisme voor beleid ontwikkelen.",
        answers: [
            { text: "Een manier om te controleren of beleid werkt", correct: true },
            { text: "Een examen voor ambtenaren", correct: false },
            { text: "Een apparaat om documenten te scannen", correct: false },
            { text: "Een test voor nieuwe medewerkers", correct: false }
        ],
        explanation: "Een toetsingsmechanisme controleert of beleid daadwerkelijk het gewenste effect heeft."
    },
    {
        id: 11,
        theme: "diversiteit",
        level: 3,
        question: "Wat zijn SMART-doelen?",
        originalText: "Concreet uitvoeringsplan met SMART-doelen.",
        answers: [
            { text: "Specifiek, Meetbaar, Acceptabel, Realistisch, Tijdgebonden", correct: true },
            { text: "Slim, Modern, Actueel, Rechtvaardig, Transparant", correct: false },
            { text: "Sociaal, Maatschappelijk, Actief, Regionaal, Toekomstgericht", correct: false },
            { text: "Snel, Makkelijk, Aantrekkelijk, Rechtstreeks, Tastbaar", correct: false }
        ],
        explanation: "SMART-doelen zijn doelen die Specifiek, Meetbaar, Acceptabel, Realistisch en Tijdgebonden zijn."
    },

    // ==========================================
    // THEMA: ARMOEDE & KANSENGELIJKHEID
    // ==========================================

    // Niveau 1 - Starter
    {
        id: 12,
        theme: "armoede",
        level: 1,
        question: "Wat wil Wageningen voor mensen met weinig geld?",
        originalText: "Financiële belemmeringen om mee te doen nemen we zoveel mogelijk weg.",
        answers: [
            { text: "Zorgen dat ze toch kunnen meedoen in de samenleving", correct: true },
            { text: "Hen vragen om te verhuizen", correct: false },
            { text: "Niets, dat is hun eigen probleem", correct: false },
            { text: "Alleen helpen als ze een baan hebben", correct: false }
        ],
        explanation: "Wageningen wil ervoor zorgen dat ook mensen met weinig geld kunnen meedoen aan activiteiten en voorzieningen."
    },
    {
        id: 13,
        theme: "armoede",
        level: 1,
        question: "Hoe wil Wageningen mensen met schulden helpen?",
        originalText: "Actief opzoeken van inwoners in financiële moeilijkheden. Ondersteuningsgesprekken over financiën.",
        answers: [
            { text: "Zelf contact opnemen en gesprekken voeren", correct: true },
            { text: "Wachten tot mensen zelf hulp vragen", correct: false },
            { text: "Een boete geven voor schulden", correct: false },
            { text: "De schulden overnemen", correct: false }
        ],
        explanation: "De gemeente zoekt actief contact met mensen die geldproblemen hebben om hen te helpen."
    },
    {
        id: 14,
        theme: "armoede",
        level: 1,
        question: "Wat wil Wageningen voor alle inwoners?",
        originalText: "Alle inwoners hebben gelijke kansen.",
        answers: [
            { text: "Dat iedereen dezelfde kansen krijgt", correct: true },
            { text: "Dat iedereen hetzelfde verdient", correct: false },
            { text: "Dat alleen hardwerkende mensen kansen krijgen", correct: false },
            { text: "Dat kansen via een loterij worden verdeeld", correct: false }
        ],
        explanation: "Wageningen streeft naar gelijke kansen voor iedereen, ongeacht achtergrond of inkomen."
    },
    {
        id: 15,
        theme: "armoede",
        level: 1,
        question: "Wat is het doel voor kinderen uit arme gezinnen?",
        originalText: "Kinderen groeien gezond op ondanks lage inkomens.",
        answers: [
            { text: "Dat ze gezond kunnen opgroeien", correct: true },
            { text: "Dat ze extra hard moeten werken", correct: false },
            { text: "Dat ze naar speciale scholen gaan", correct: false },
            { text: "Dat ze zo snel mogelijk gaan werken", correct: false }
        ],
        explanation: "Alle kinderen moeten gezond kunnen opgroeien, ook als hun ouders weinig geld hebben."
    },

    // Niveau 2 - Gevorderd
    {
        id: 16,
        theme: "armoede",
        level: 2,
        question: "Wat is een 'schuldenstopknop'?",
        originalText: "Schuldenstopknop onderzoeken. Duurzame financiële zelfredzaamheid.",
        answers: [
            { text: "Een manier om schulden tijdelijk te stoppen zodat mensen niet verder in de problemen komen", correct: true },
            { text: "Een knop om schulden te verwijderen", correct: false },
            { text: "Een alarm als je schulden hebt", correct: false },
            { text: "Een app om geld te lenen", correct: false }
        ],
        explanation: "De schuldenstopknop is een maatregel om te voorkomen dat schulden steeds groter worden."
    },
    {
        id: 17,
        theme: "armoede",
        level: 2,
        question: "Wat wil Wageningen doen voor kinderen uit gezinnen met weinig geld?",
        originalText: "Breed ondersteuningspakket kinderen. Voor-en vroegschoolse educatie. Huiswerkondersteuning.",
        answers: [
            { text: "Extra hulp bij school en huiswerk, en vroege educatie", correct: true },
            { text: "Alleen geld geven aan de ouders", correct: false },
            { text: "Kinderen verhuizen naar rijkere gezinnen", correct: false },
            { text: "Niets, kinderen zijn niet de doelgroep", correct: false }
        ],
        explanation: "Kinderen krijgen extra hulp: vroegschoolse educatie, huiswerkbegeleiding en andere ondersteuning."
    },
    {
        id: 18,
        theme: "armoede",
        level: 2,
        question: "Met wie voert de gemeente overleg over studentenarmoede?",
        originalText: "Bestuurlijk overleg WUR over studentenarmoede.",
        answers: [
            { text: "Wageningen University & Research (WUR)", correct: true },
            { text: "Alleen met de studentenvereniging", correct: false },
            { text: "Met de regering in Den Haag", correct: false },
            { text: "Er is geen overleg over studentenarmoede", correct: false }
        ],
        explanation: "De gemeente overlegt met de WUR (universiteit) over armoede onder studenten."
    },
    {
        id: 19,
        theme: "armoede",
        level: 2,
        question: "Wat betekent 'anoniem solliciteren' bij de gemeente?",
        originalText: "Anoniem solliciteren gemeente invoeren voor gelijke arbeidsmarktkansen.",
        answers: [
            { text: "Solliciteren zonder naam, zodat iedereen een eerlijke kans krijgt", correct: true },
            { text: "Solliciteren via een anonieme brief", correct: false },
            { text: "Solliciteren zonder CV", correct: false },
            { text: "Solliciteren alleen online", correct: false }
        ],
        explanation: "Bij anoniem solliciteren wordt je naam niet bekeken. Zo wordt iedereen eerlijk beoordeeld op kwaliteiten."
    },
    {
        id: 20,
        theme: "armoede",
        level: 2,
        question: "Wat is het 'maatschappelijk meedoen-budget'?",
        originalText: "Maatschappelijk meedoen-budget invoering.",
        answers: [
            { text: "Geld zodat mensen met weinig inkomen toch kunnen meedoen aan activiteiten", correct: true },
            { text: "Budget voor de gemeenteraad", correct: false },
            { text: "Geld voor nieuwe wegen", correct: false },
            { text: "Subsidie voor bedrijven", correct: false }
        ],
        explanation: "Het meedoen-budget helpt mensen met weinig geld om toch deel te nemen aan sport, cultuur en andere activiteiten."
    },

    // Niveau 3 - Expert
    {
        id: 21,
        theme: "armoede",
        level: 3,
        question: "Wat wil Wageningen onderzoeken over de vermogenstoets?",
        originalText: "Balans tussen financiële ondersteuning en vermogenstoets.",
        answers: [
            { text: "Of mensen met spaargeld toch hulp kunnen krijgen", correct: true },
            { text: "Hoeveel vermogen de gemeente heeft", correct: false },
            { text: "Of rijke mensen meer belasting moeten betalen", correct: false },
            { text: "Hoeveel huizen er in Wageningen zijn", correct: false }
        ],
        explanation: "De gemeente onderzoekt of de regels over spaargeld niet te streng zijn voor mensen die hulp nodig hebben."
    },
    {
        id: 22,
        theme: "armoede",
        level: 3,
        question: "Wat betekent 'financiële zelfredzaamheid'?",
        originalText: "Duurzame financiële zelfredzaamheid nastreven.",
        answers: [
            { text: "Dat mensen zelf hun geldzaken kunnen regelen", correct: true },
            { text: "Dat de gemeente geen geld uitgeeft", correct: false },
            { text: "Dat iedereen hetzelfde verdient", correct: false },
            { text: "Dat banken gratis diensten aanbieden", correct: false }
        ],
        explanation: "Financiële zelfredzaamheid betekent dat mensen zelf controle hebben over hun inkomsten en uitgaven."
    },
    {
        id: 23,
        theme: "armoede",
        level: 3,
        question: "Welke digitale hulpmiddelen wil Wageningen aanbieden?",
        originalText: "Digitale middelen ondersteuning (tablet, telefoon, laptop).",
        answers: [
            { text: "Tablets, telefoons en laptops voor mensen die dit nodig hebben", correct: true },
            { text: "Alleen wifi in openbare gebouwen", correct: false },
            { text: "Gratis streaming diensten", correct: false },
            { text: "Computerlessen voor senioren", correct: false }
        ],
        explanation: "Wageningen wil digitale apparaten beschikbaar stellen voor mensen die anders buiten de boot vallen."
    },

    // ==========================================
    // THEMA: WONEN & BOUWEN
    // ==========================================

    // Niveau 1 - Starter
    {
        id: 24,
        theme: "wonen",
        level: 1,
        question: "Wat is het doel voor woningen in Wageningen?",
        originalText: "Voldoende betaalbare woningen voor elke Wageninger. Groene, duurzame woningen in leefbare wijken.",
        answers: [
            { text: "Genoeg betaalbare en groene woningen voor iedereen", correct: true },
            { text: "Alleen dure huizen bouwen", correct: false },
            { text: "Zo min mogelijk nieuwe huizen bouwen", correct: false },
            { text: "Alleen huizen voor studenten", correct: false }
        ],
        explanation: "Wageningen wil genoeg betaalbare woningen bouwen die ook duurzaam en groen zijn."
    },
    {
        id: 25,
        theme: "wonen",
        level: 1,
        question: "Voor wie moeten nieuwe woningen zijn?",
        originalText: "Zowel huur als koopwoningen toegankelijk.",
        answers: [
            { text: "Voor zowel huurders als kopers", correct: true },
            { text: "Alleen voor kopers", correct: false },
            { text: "Alleen voor huurders", correct: false },
            { text: "Alleen voor bedrijven", correct: false }
        ],
        explanation: "Nieuwe woningen moeten er zijn voor zowel mensen die willen huren als mensen die willen kopen."
    },
    {
        id: 26,
        theme: "wonen",
        level: 1,
        question: "Hoe moeten nieuwe wijken eruitzien?",
        originalText: "Groene, duurzame woningen in leefbare wijken.",
        answers: [
            { text: "Groen en prettig om in te wonen", correct: true },
            { text: "Zo veel mogelijk huizen op kleine ruimte", correct: false },
            { text: "Alleen hoogbouw", correct: false },
            { text: "Zonder bomen of parken", correct: false }
        ],
        explanation: "Nieuwe wijken moeten groen zijn en fijn om in te leven."
    },
    {
        id: 27,
        theme: "wonen",
        level: 1,
        question: "Wat wordt er gebouwd voor studenten?",
        originalText: "Studentenhuisvesting: projecten Bornsesteeg en Born Oost.",
        answers: [
            { text: "Studentenwoningen op twee locaties", correct: true },
            { text: "Een nieuwe universiteit", correct: false },
            { text: "Alleen kamers in bestaande huizen", correct: false },
            { text: "Er komen geen studentenwoningen", correct: false }
        ],
        explanation: "Er worden studentenwoningen gebouwd bij de Bornsesteeg en Born Oost."
    },

    // Niveau 2 - Gevorderd
    {
        id: 28,
        theme: "wonen",
        level: 2,
        question: "Wat zijn CPO-projecten?",
        originalText: "CPO-projecten faciliteren met kaders. Collectief Particulier Opdrachtgeverschap.",
        answers: [
            { text: "Projecten waarbij mensen samen hun eigen woningen bouwen", correct: true },
            { text: "Grote bouwbedrijven die veel huizen bouwen", correct: false },
            { text: "Campings met permanente bewoning", correct: false },
            { text: "Kantoorpanden ombouwen tot woningen", correct: false }
        ],
        explanation: "CPO staat voor Collectief Particulier Opdrachtgeverschap: mensen bouwen samen hun eigen woningen."
    },
    {
        id: 29,
        theme: "wonen",
        level: 2,
        question: "Wat is 'erfpacht' als woningoplossing?",
        originalText: "Erfpacht/koopgarant verkennen als mogelijkheid voor betaalbaar wonen.",
        answers: [
            { text: "Je koopt het huis maar huurt de grond van de gemeente", correct: true },
            { text: "Je erft een huis van je ouders", correct: false },
            { text: "De gemeente koopt je huis", correct: false },
            { text: "Je deelt een huis met de gemeente", correct: false }
        ],
        explanation: "Bij erfpacht koop je het huis maar huur je de grond. Dit maakt kopen goedkoper."
    },
    {
        id: 30,
        theme: "wonen",
        level: 2,
        question: "Wat is 'koopgarant'?",
        originalText: "Erfpacht/koopgarant verkennen.",
        answers: [
            { text: "Een regeling waarbij je een huis koopt met korting en de winst later deelt", correct: true },
            { text: "Een garantie dat je altijd kunt kopen", correct: false },
            { text: "Een verzekering voor kopers", correct: false },
            { text: "Een lening van de gemeente", correct: false }
        ],
        explanation: "Koopgarant is een regeling waarbij je met korting koopt, en bij verkoop de winst deelt met de aanbieder."
    },
    {
        id: 31,
        theme: "wonen",
        level: 2,
        question: "Wat wordt onderzocht voor woningsplitsing?",
        originalText: "Mogelijkheden splitsen woningen onderzoeken.",
        answers: [
            { text: "Of grote huizen in meerdere woningen kunnen worden verdeeld", correct: true },
            { text: "Of huizen in twee helften kunnen worden gezaagd", correct: false },
            { text: "Of echtparen hun huis moeten delen", correct: false },
            { text: "Of de gemeente huizen kan overnemen", correct: false }
        ],
        explanation: "De gemeente onderzoekt of grote woningen kunnen worden opgesplitst in meerdere kleinere woningen."
    },
    {
        id: 32,
        theme: "wonen",
        level: 2,
        question: "Voor welke groep komt een speciale visie 'wonen en zorg'?",
        originalText: "Visie 'wonen en zorg' voor senioren.",
        answers: [
            { text: "Senioren (ouderen)", correct: true },
            { text: "Studenten", correct: false },
            { text: "Gezinnen met kinderen", correct: false },
            { text: "Alleenstaanden", correct: false }
        ],
        explanation: "Er komt een speciale visie over wonen en zorg voor oudere inwoners."
    },

    // Niveau 3 - Expert
    {
        id: 33,
        theme: "wonen",
        level: 3,
        question: "Hoeveel procent sociale huurwoningen moet minimaal bij nieuwbouw?",
        originalText: "Minimaal 30% sociale huur bij nieuwbouw.",
        answers: [
            { text: "Minimaal 30%", correct: true },
            { text: "Minimaal 10%", correct: false },
            { text: "Minimaal 50%", correct: false },
            { text: "Minimaal 75%", correct: false }
        ],
        explanation: "Bij nieuwbouwprojecten moet minstens 30% van de woningen sociale huur zijn."
    },
    {
        id: 34,
        theme: "wonen",
        level: 3,
        question: "Hoeveel woningen moeten er zijn opgeleverd voor 2030?",
        originalText: "3.000 woningen op levering voor 2030.",
        answers: [
            { text: "3.000 woningen", correct: true },
            { text: "1.000 woningen", correct: false },
            { text: "5.000 woningen", correct: false },
            { text: "10.000 woningen", correct: false }
        ],
        explanation: "Het doel is 3.000 woningen opleveren vóór 2030."
    },
    {
        id: 35,
        theme: "wonen",
        level: 3,
        question: "Hoeveel extra huishoudens worden verwacht tot 2040?",
        originalText: "Prognose 3.500-3.800 huishoudens extra tot 2040.",
        answers: [
            { text: "3.500 tot 3.800 huishoudens", correct: true },
            { text: "1.000 tot 1.500 huishoudens", correct: false },
            { text: "5.000 tot 6.000 huishoudens", correct: false },
            { text: "10.000 tot 12.000 huishoudens", correct: false }
        ],
        explanation: "De verwachting is dat er 3.500 tot 3.800 extra huishoudens bijkomen tot 2040."
    },
    {
        id: 36,
        theme: "wonen",
        level: 3,
        question: "Hoeveel woningen kan Wageningen nu bouwen met huidige plannen?",
        originalText: "Huidige plancapaciteit: 2.000 woningen.",
        answers: [
            { text: "2.000 woningen", correct: true },
            { text: "500 woningen", correct: false },
            { text: "4.000 woningen", correct: false },
            { text: "8.000 woningen", correct: false }
        ],
        explanation: "De huidige plannen (plancapaciteit) hebben ruimte voor 2.000 woningen. Er zijn dus meer locaties nodig."
    },
    {
        id: 37,
        theme: "wonen",
        level: 3,
        question: "Wanneer moeten nieuwe woningbouwlocaties worden aangewezen?",
        originalText: "Nieuwe woningbouwlocaties aanwijzen (collegebesluit voor zomer).",
        answers: [
            { text: "Voor de zomer (van het eerste coalitiejaar)", correct: true },
            { text: "Binnen vijf jaar", correct: false },
            { text: "Pas na 2030", correct: false },
            { text: "Er komen geen nieuwe locaties", correct: false }
        ],
        explanation: "Het college neemt voor de zomer een besluit over nieuwe locaties voor woningbouw."
    },

    // ==========================================
    // THEMA: ECONOMIE
    // ==========================================

    // Niveau 1 - Starter
    {
        id: 38,
        theme: "economie",
        level: 1,
        question: "Wat voor soort economie wil Wageningen?",
        originalText: "Circulaire, toekomstbestendige economie. Brede welvaartseconomie.",
        answers: [
            { text: "Een economie die goed is voor mens en milieu", correct: true },
            { text: "Alleen fabrieken en industrie", correct: false },
            { text: "Zo veel mogelijk geld verdienen", correct: false },
            { text: "Geen economie, alleen natuur", correct: false }
        ],
        explanation: "Wageningen wil een circulaire economie: goed voor mensen én voor het milieu, nu en in de toekomst."
    },
    {
        id: 39,
        theme: "economie",
        level: 1,
        question: "Welke universiteit is belangrijk voor Wageningen?",
        originalText: "Kennisecosysteem versterken. Gezamenlijke ontwikkelstrategie met WUR.",
        answers: [
            { text: "Wageningen University & Research (WUR)", correct: true },
            { text: "Universiteit Utrecht", correct: false },
            { text: "TU Delft", correct: false },
            { text: "Universiteit van Amsterdam", correct: false }
        ],
        explanation: "Wageningen werkt samen met de WUR (Wageningen University & Research) voor kennis en innovatie."
    },
    {
        id: 40,
        theme: "economie",
        level: 1,
        question: "Wat wil Wageningen voor werkgevers in de stad?",
        originalText: "Goed werkgeverschap bevorderen.",
        answers: [
            { text: "Dat werkgevers goed voor hun personeel zorgen", correct: true },
            { text: "Dat er alleen grote bedrijven komen", correct: false },
            { text: "Dat werkgevers zo weinig mogelijk loon betalen", correct: false },
            { text: "Dat alle werkgevers vertrekken", correct: false }
        ],
        explanation: "Wageningen stimuleert werkgevers om goed voor hun medewerkers te zorgen."
    },
    {
        id: 41,
        theme: "economie",
        level: 1,
        question: "Welk soort bedrijven wil Wageningen ondersteunen?",
        originalText: "Samenwerking MKB-werkgevers. Bezoeken ondernemers op locatie.",
        answers: [
            { text: "Het midden- en kleinbedrijf (MKB)", correct: true },
            { text: "Alleen grote multinationals", correct: false },
            { text: "Alleen webshops", correct: false },
            { text: "Geen bedrijven", correct: false }
        ],
        explanation: "Wageningen ondersteunt vooral het midden- en kleinbedrijf en bezoekt ondernemers op locatie."
    },

    // Niveau 2 - Gevorderd
    {
        id: 42,
        theme: "economie",
        level: 2,
        question: "Wat is een 'circulaire economie'?",
        originalText: "Circulaire, toekomstbestendige economie waar materialen worden hergebruikt.",
        answers: [
            { text: "Een economie waarin we producten hergebruiken en weinig weggooien", correct: true },
            { text: "Een economie met ronde gebouwen", correct: false },
            { text: "Een economie die draait om geld", correct: false },
            { text: "Een economie zonder bedrijven", correct: false }
        ],
        explanation: "Circulair betekent: producten en materialen worden hergebruikt in plaats van weggegooid."
    },
    {
        id: 43,
        theme: "economie",
        level: 2,
        question: "Wat wil Wageningen doen met de haven?",
        originalText: "Havenroltransformatie in kaart brengen. Nieuwe functies voor havengebied onderzoeken.",
        answers: [
            { text: "Onderzoeken welke nieuwe functies de haven kan krijgen", correct: true },
            { text: "De haven sluiten", correct: false },
            { text: "Meer grote schepen toelaten", correct: false },
            { text: "De haven uitbreiden naar de Rijn", correct: false }
        ],
        explanation: "De gemeente onderzoekt welke nieuwe rol de haven kan spelen in de toekomst."
    },
    {
        id: 44,
        theme: "economie",
        level: 2,
        question: "Wat betekent 'brede welvaart'?",
        originalText: "Brede welvaartseconomie nastreven.",
        answers: [
            { text: "Welvaart is meer dan geld: ook gezondheid, geluk en milieu", correct: true },
            { text: "Iedereen krijgt evenveel geld", correct: false },
            { text: "Alleen rijke mensen tellen mee", correct: false },
            { text: "Brede wegen voor economisch transport", correct: false }
        ],
        explanation: "Brede welvaart gaat niet alleen over geld, maar ook over gezondheid, milieu, geluk en vrije tijd."
    },
    {
        id: 45,
        theme: "economie",
        level: 2,
        question: "Hoe wil Wageningen de arbeidsmarkt verbeteren?",
        originalText: "Aansluiting onderwijs-arbeidsmarkt verbeteren. Arbeidsmarkt afstemming faciliteren.",
        answers: [
            { text: "Zorgen dat onderwijs beter aansluit op wat werkgevers nodig hebben", correct: true },
            { text: "Meer mensen werkloos maken", correct: false },
            { text: "Alleen hoogopgeleiden helpen", correct: false },
            { text: "Alle banen naar het buitenland verplaatsen", correct: false }
        ],
        explanation: "Wageningen wil dat het onderwijs beter aansluit bij wat werkgevers zoeken."
    },

    // Niveau 3 - Expert
    {
        id: 46,
        theme: "economie",
        level: 3,
        question: "Wat is een 'kennisecosysteem'?",
        originalText: "Kennisecosysteem versterken.",
        answers: [
            { text: "Een netwerk van bedrijven, onderwijs en onderzoek die samenwerken", correct: true },
            { text: "Een park met informatieve bordjes", correct: false },
            { text: "Een bibliotheek met veel boeken", correct: false },
            { text: "Een online cursusplatform", correct: false }
        ],
        explanation: "Een kennisecosysteem is een netwerk waarin bedrijven, onderwijsinstellingen en onderzoekers samenwerken."
    },
    {
        id: 47,
        theme: "economie",
        level: 3,
        question: "Wat moet er komen voor werklocaties?",
        originalText: "Strategie werklocaties ontwikkelen.",
        answers: [
            { text: "Een plan waar bedrijven zich kunnen vestigen", correct: true },
            { text: "Alle kantoren sluiten", correct: false },
            { text: "Alleen thuiswerken toestaan", correct: false },
            { text: "Werklocaties naar andere gemeenten verplaatsen", correct: false }
        ],
        explanation: "Er komt een strategie die bepaalt waar in Wageningen bedrijven en kantoren kunnen komen."
    },
    {
        id: 48,
        theme: "economie",
        level: 3,
        question: "Wat wil Wageningen stimuleren in de zorg?",
        originalText: "Zorgvernieuwingen stimuleren.",
        answers: [
            { text: "Nieuwe en innovatieve manieren van zorg verlenen", correct: true },
            { text: "Alle ziekenhuizen sluiten", correct: false },
            { text: "Alleen traditionele zorg aanbieden", correct: false },
            { text: "Zorg duurder maken", correct: false }
        ],
        explanation: "Wageningen wil innovatie in de zorg stimuleren voor betere en efficiëntere zorgverlening."
    },

    // ==========================================
    // THEMA: CULTUUR & SPORT
    // ==========================================

    // Niveau 1 - Starter
    {
        id: 49,
        theme: "cultuur",
        level: 1,
        question: "Waarom zijn cultuur en sport belangrijk volgens het akkoord?",
        originalText: "Cultuur en sport zijn het cement van de samenleving.",
        answers: [
            { text: "Ze brengen mensen samen", correct: true },
            { text: "Ze leveren veel geld op", correct: false },
            { text: "Ze zijn niet zo belangrijk", correct: false },
            { text: "Alleen voor jonge mensen", correct: false }
        ],
        explanation: "Cultuur en sport worden 'het cement van de samenleving' genoemd: ze verbinden mensen met elkaar."
    },
    {
        id: 50,
        theme: "cultuur",
        level: 1,
        question: "Wat wil Wageningen voor sport en cultuur?",
        originalText: "Iedereen kan sport en cultuur beoefenen. Financiële drempel verlagen sport/cultuur.",
        answers: [
            { text: "Iedereen moet kunnen sporten en aan cultuur doen", correct: true },
            { text: "Alleen mensen met veel geld", correct: false },
            { text: "Sport en cultuur afschaffen", correct: false },
            { text: "Alleen voetbal is belangrijk", correct: false }
        ],
        explanation: "Sport en cultuur moeten voor iedereen bereikbaar zijn, ook voor mensen met weinig geld."
    },
    {
        id: 51,
        theme: "cultuur",
        level: 1,
        question: "Wat is belangrijk voor het verenigingsleven?",
        originalText: "Actief verenigingsleven ondersteunen.",
        answers: [
            { text: "Dat verenigingen actief en sterk blijven", correct: true },
            { text: "Dat alle verenigingen stoppen", correct: false },
            { text: "Dat alleen sportverenigingen blijven", correct: false },
            { text: "Dat de gemeente alle verenigingen overneemt", correct: false }
        ],
        explanation: "Wageningen wil dat verenigingen actief blijven en ondersteunt hen daarbij."
    },
    {
        id: 52,
        theme: "cultuur",
        level: 1,
        question: "Wat wil Wageningen doen met sport in de openbare ruimte?",
        originalText: "Sport/cultuur in openbare ruimte faciliteren.",
        answers: [
            { text: "Meer mogelijkheden om buiten te sporten en cultuur te beleven", correct: true },
            { text: "Alle parken sluiten", correct: false },
            { text: "Sport alleen in sportscholen toestaan", correct: false },
            { text: "Niets, er zijn genoeg sportscholen", correct: false }
        ],
        explanation: "Wageningen wil meer mogelijkheden voor sport en cultuur in de openbare ruimte, zoals parken."
    },

    // Niveau 2 - Gevorderd
    {
        id: 53,
        theme: "cultuur",
        level: 2,
        question: "Welke belangrijke keuze moet gemaakt worden over het zwembad?",
        originalText: "Zwembadkeuze (renovatie/nieuwbouw) maken.",
        answers: [
            { text: "Renoveren of een nieuw zwembad bouwen", correct: true },
            { text: "Het zwembad sluiten of openhouden", correct: false },
            { text: "Meer of minder openingsuren", correct: false },
            { text: "Binnen- of buitenbad", correct: false }
        ],
        explanation: "De gemeente moet kiezen: het bestaande zwembad opknappen of een heel nieuw zwembad bouwen."
    },
    {
        id: 54,
        theme: "cultuur",
        level: 2,
        question: "Welke culturele gebouwen worden genoemd voor huisvesting?",
        originalText: "Huisvesting cultuur realiseren (bblthk, Junushoff, museum).",
        answers: [
            { text: "De bibliotheek, Junushoff en het museum", correct: true },
            { text: "Alleen het theater", correct: false },
            { text: "Alleen de bioscoop", correct: false },
            { text: "Het stadion en de sporthal", correct: false }
        ],
        explanation: "Er wordt gekeken naar huisvesting voor de bibliotheek (bblthk), cultureel centrum Junushoff en het museum."
    },
    {
        id: 55,
        theme: "cultuur",
        level: 2,
        question: "Wat wordt opgezet voor kinderen na school?",
        originalText: "Naschoolse cultuureducatie netwerk opbouwen.",
        answers: [
            { text: "Een netwerk voor cultuureducatie na schooltijd", correct: true },
            { text: "Alleen huiswerkbegeleiding", correct: false },
            { text: "Niets, kinderen moeten thuis zijn", correct: false },
            { text: "Alleen sportactiviteiten", correct: false }
        ],
        explanation: "Er komt een netwerk voor cultuureducatie na schooltijd, zodat kinderen kunst en cultuur kunnen leren."
    },
    {
        id: 56,
        theme: "cultuur",
        level: 2,
        question: "Wie kunnen ambassadeurs worden voor sport in Wageningen?",
        originalText: "Lokale topsporters als ambassadeurs.",
        answers: [
            { text: "Lokale topsporters", correct: true },
            { text: "Buitenlandse sporters", correct: false },
            { text: "Alleen voetballers", correct: false },
            { text: "Politici", correct: false }
        ],
        explanation: "Topsporters uit Wageningen kunnen ambassadeurs worden om sport te promoten."
    },

    // Niveau 3 - Expert
    {
        id: 57,
        theme: "cultuur",
        level: 3,
        question: "Op welke leeftijdsgroep richt het akkoord extra aandacht voor activiteiten?",
        originalText: "Aandacht jongeren (onder 25) activiteiten.",
        answers: [
            { text: "Jongeren onder de 25 jaar", correct: true },
            { text: "Senioren boven de 65 jaar", correct: false },
            { text: "Kinderen onder de 10 jaar", correct: false },
            { text: "Volwassenen tussen 30-50 jaar", correct: false }
        ],
        explanation: "Er is extra aandacht voor sport- en cultuuractiviteiten voor jongeren onder de 25 jaar."
    },
    {
        id: 58,
        theme: "cultuur",
        level: 3,
        question: "Wat moet er gebeuren met het sportbeleid?",
        originalText: "Sportbeleid herijking afronden.",
        answers: [
            { text: "Het huidige sportbeleid opnieuw bekijken en afronden", correct: true },
            { text: "Al het sportbeleid afschaffen", correct: false },
            { text: "Alleen voetbal in het beleid opnemen", correct: false },
            { text: "Sportbeleid ongewijzigd laten", correct: false }
        ],
        explanation: "Het bestaande sportbeleid wordt opnieuw bekeken (herijkt) en afgerond."
    },
    {
        id: 59,
        theme: "cultuur",
        level: 3,
        question: "Vanaf wanneer moet er budget zijn voor sportinfrastructuur?",
        originalText: "Budget 2023+ voor sportinfrastructuur.",
        answers: [
            { text: "Vanaf 2023", correct: true },
            { text: "Vanaf 2030", correct: false },
            { text: "Er komt geen budget", correct: false },
            { text: "Alleen in verkiezingsjaren", correct: false }
        ],
        explanation: "Vanaf 2023 is er structureel budget gereserveerd voor sportinfrastructuur."
    },

    // ==========================================
    // THEMA: KLIMAAT & ENERGIE
    // ==========================================

    // Niveau 1 - Starter
    {
        id: 60,
        theme: "klimaat",
        level: 1,
        question: "Wat wil Wageningen doen tegen klimaatverandering?",
        originalText: "Klimaatadaptieve stadsinrichting. Versnelling energietransitie richting 2030.",
        answers: [
            { text: "De stad aanpassen en snel overstappen op schone energie", correct: true },
            { text: "Niets, het klimaat verandert niet", correct: false },
            { text: "Wachten tot andere steden beginnen", correct: false },
            { text: "Meer fossiele brandstoffen gebruiken", correct: false }
        ],
        explanation: "Wageningen past de stad aan voor het veranderende klimaat en wil snel over op schone energie."
    },
    {
        id: 61,
        theme: "klimaat",
        level: 1,
        question: "Wat betekent 'zon op dak' in het akkoord?",
        originalText: "Maximale 'zon op dak'. Zonnevelden strategie (100 hectare).",
        answers: [
            { text: "Zonnepanelen op zoveel mogelijk daken plaatsen", correct: true },
            { text: "Meer zon in de zomer", correct: false },
            { text: "Minder schaduw in de stad", correct: false },
            { text: "Zonnebloemvelden aanleggen", correct: false }
        ],
        explanation: "Wageningen wil op zoveel mogelijk daken zonnepanelen plaatsen om schone energie op te wekken."
    },
    {
        id: 62,
        theme: "klimaat",
        level: 1,
        question: "Wat wil Wageningen versterken in de natuur?",
        originalText: "Biodiversiteit versterken.",
        answers: [
            { text: "De verscheidenheid aan planten en dieren", correct: true },
            { text: "Alleen gras en bomen", correct: false },
            { text: "Minder natuur, meer gebouwen", correct: false },
            { text: "Alleen exotische dieren", correct: false }
        ],
        explanation: "Biodiversiteit betekent veel verschillende soorten planten en dieren - dit wil Wageningen versterken."
    },
    {
        id: 63,
        theme: "klimaat",
        level: 1,
        question: "Wat is de sociale kant van het energiebeleid?",
        originalText: "Sociale insteek energiebeleid. Energiearmoede aanpak.",
        answers: [
            { text: "Ervoor zorgen dat ook mensen met weinig geld kunnen meedoen", correct: true },
            { text: "Alleen rijke mensen helpen met energie besparen", correct: false },
            { text: "Sociale media gebruiken voor reclame", correct: false },
            { text: "Energiekosten verhogen", correct: false }
        ],
        explanation: "Het energiebeleid moet sociaal zijn: ook mensen met weinig geld moeten kunnen meedoen."
    },

    // Niveau 2 - Gevorderd
    {
        id: 64,
        theme: "klimaat",
        level: 2,
        question: "Wat is 'energiearmoede'?",
        originalText: "Energiearmoede aanpak. Sociale insteek energiebeleid nodig.",
        answers: [
            { text: "Mensen die hun energierekening niet kunnen betalen", correct: true },
            { text: "Te weinig stroom in Wageningen", correct: false },
            { text: "Geen windmolens in de buurt", correct: false },
            { text: "De energiecentrale is arm", correct: false }
        ],
        explanation: "Energiearmoede betekent dat mensen moeite hebben om hun gas- en elektriciteitsrekening te betalen."
    },
    {
        id: 65,
        theme: "klimaat",
        level: 2,
        question: "Wat is 'stadslandbouw'?",
        originalText: "Stadslandbouw actief faciliteren. Voedsel produceren in en nabij de stad.",
        answers: [
            { text: "Groente en fruit kweken in de stad", correct: true },
            { text: "Grote boerderijen buiten de stad", correct: false },
            { text: "Winkels voor boeren", correct: false },
            { text: "Stadsmensen die naar de boerderij gaan", correct: false }
        ],
        explanation: "Stadslandbouw is het verbouwen van voedsel in de stad, bijvoorbeeld in moestuinen of op daken."
    },
    {
        id: 66,
        theme: "klimaat",
        level: 2,
        question: "Wat betekent 'hemelwaterafkoppeling'?",
        originalText: "Hemelwaterafkoppeling. Klimaatadaptieve stadsinrichting.",
        answers: [
            { text: "Regenwater apart opvangen in plaats van door het riool", correct: true },
            { text: "Vliegtuigen verbieden boven de stad", correct: false },
            { text: "Zonlicht tegenhouden", correct: false },
            { text: "Hemellichamen bestuderen", correct: false }
        ],
        explanation: "Hemelwater (regen) wordt apart opgevangen. Zo raakt het riool niet vol bij hevige buien."
    },
    {
        id: 67,
        theme: "klimaat",
        level: 2,
        question: "Wat is een 'landschapsfonds'?",
        originalText: "Landschapsfonds inzetten voor groen en natuur.",
        answers: [
            { text: "Een fonds met geld voor natuur en landschap", correct: true },
            { text: "Een museum over landschappen", correct: false },
            { text: "Een festival in de natuur", correct: false },
            { text: "Een fonds voor kunstschilderijen van landschappen", correct: false }
        ],
        explanation: "Een landschapsfonds is geld dat speciaal wordt ingezet voor natuur, groen en landschap."
    },
    {
        id: 68,
        theme: "klimaat",
        level: 2,
        question: "Wat wordt onderzocht voor energie op daken?",
        originalText: "Wind-op-dak innovaties onderzoeken.",
        answers: [
            { text: "Kleine windmolens op daken van gebouwen", correct: true },
            { text: "Dakramen die open kunnen", correct: false },
            { text: "Ventilatoren op het dak", correct: false },
            { text: "Windgordijnen", correct: false }
        ],
        explanation: "Naast zonnepanelen worden ook kleine windmolens op daken onderzocht voor energieopwekking."
    },

    // Niveau 3 - Expert
    {
        id: 69,
        theme: "klimaat",
        level: 3,
        question: "Hoeveel hectare zonnevelden wil Wageningen tegen 2030?",
        originalText: "Doel: 100 hectare zonnevelden tegen 2030.",
        answers: [
            { text: "100 hectare", correct: true },
            { text: "25 hectare", correct: false },
            { text: "250 hectare", correct: false },
            { text: "500 hectare", correct: false }
        ],
        explanation: "Het doel is 100 hectare zonnevelden (ongeveer 140 voetbalvelden) tegen 2030."
    },
    {
        id: 70,
        theme: "klimaat",
        level: 3,
        question: "Hoeveel windmolens worden er minimaal onderzocht?",
        originalText: "Doel: 3 windmolens (onderzoeken meer).",
        answers: [
            { text: "3 windmolens, mogelijk meer", correct: true },
            { text: "1 windmolen", correct: false },
            { text: "10 windmolens", correct: false },
            { text: "Er worden geen windmolens onderzocht", correct: false }
        ],
        explanation: "Er wordt gekeken naar locaties voor minstens 3 windmolens, en of er meer mogelijk is."
    },
    {
        id: 71,
        theme: "klimaat",
        level: 3,
        question: "Hoeveel jaar zegt het IPCC dat we hebben om te stoppen met fossiele energie?",
        originalText: "IPCC: 8 jaar tot stoppen fossiele energie (vanaf 2022).",
        answers: [
            { text: "8 jaar (vanaf 2022)", correct: true },
            { text: "2 jaar", correct: false },
            { text: "20 jaar", correct: false },
            { text: "50 jaar", correct: false }
        ],
        explanation: "Het IPCC (klimaatpanel van de VN) zei in 2022 dat we 8 jaar hebben om fossiele brandstoffen te stoppen."
    },
    {
        id: 72,
        theme: "klimaat",
        level: 3,
        question: "Binnen hoeveel tijd moet het uitvoeringsplan voor groen, water en isolatie klaar zijn?",
        originalText: "Uitvoeringsplan groen/water/isolatie (1 jaar).",
        answers: [
            { text: "Binnen 1 jaar", correct: true },
            { text: "Binnen 5 jaar", correct: false },
            { text: "Binnen 10 jaar", correct: false },
            { text: "Er komt geen uitvoeringsplan", correct: false }
        ],
        explanation: "Het uitvoeringsplan voor groen, water en isolatie moet binnen één jaar klaar zijn."
    },

    // ==========================================
    // THEMA: MOBILITEIT
    // ==========================================

    // Niveau 1 - Starter
    {
        id: 73,
        theme: "mobiliteit",
        level: 1,
        question: "Hoe wil Wageningen dat mensen zich verplaatsen?",
        originalText: "STOP-principe: Stappen > Trappen > OV > Privévervoer.",
        answers: [
            { text: "Eerst lopen, dan fietsen, dan OV, dan auto", correct: true },
            { text: "Altijd met de auto", correct: false },
            { text: "Alleen met de bus", correct: false },
            { text: "Helemaal niet reizen", correct: false }
        ],
        explanation: "Het STOP-principe: Stappen (lopen), Trappen (fietsen), Openbaar vervoer, Privé vervoer (auto)."
    },
    {
        id: 74,
        theme: "mobiliteit",
        level: 1,
        question: "Wat betekent 'autoluw centrum'?",
        originalText: "Autoluw centrum. Veiligheid fietsers/voetgangers verbeteren.",
        answers: [
            { text: "Minder auto's in het centrum, veiliger voor fietsers en voetgangers", correct: true },
            { text: "Geen auto's meer in heel Wageningen", correct: false },
            { text: "Meer parkeerplaatsen in het centrum", correct: false },
            { text: "Alleen elektrische auto's", correct: false }
        ],
        explanation: "Autoluw betekent minder auto's, niet géén auto's. Dit maakt het veiliger voor fietsers en voetgangers."
    },
    {
        id: 75,
        theme: "mobiliteit",
        level: 1,
        question: "Wat voor vervoer wil Wageningen stimuleren?",
        originalText: "Emissieloos vervoer bevorderen. Elektrische deelauto's stimuleren.",
        answers: [
            { text: "Schoon vervoer zonder uitstoot", correct: true },
            { text: "Meer vliegtuigen", correct: false },
            { text: "Grote vrachtauto's", correct: false },
            { text: "Oldtimers", correct: false }
        ],
        explanation: "Wageningen wil vervoer stimuleren dat geen schadelijke stoffen uitstoot, zoals elektrische auto's."
    },
    {
        id: 76,
        theme: "mobiliteit",
        level: 1,
        question: "Wat moet er komen voor elektrische auto's?",
        originalText: "Laadpaal infrastructuur uitbreiden.",
        answers: [
            { text: "Meer laadpalen in de stad", correct: true },
            { text: "Meer benzinepompen", correct: false },
            { text: "Minder parkeerplaatsen", correct: false },
            { text: "Hogere parkeerkosten", correct: false }
        ],
        explanation: "Er moeten meer laadpalen komen zodat mensen hun elektrische auto kunnen opladen."
    },

    // Niveau 2 - Gevorderd
    {
        id: 77,
        theme: "mobiliteit",
        level: 2,
        question: "Wat wordt onderzocht voor de maximumsnelheid in de stad?",
        originalText: "30 km/u onderzoek afronden en beslissen. Veiligheid verbeteren.",
        answers: [
            { text: "Of 30 km per uur de maximumsnelheid moet worden", correct: true },
            { text: "Of 80 km per uur mag in het centrum", correct: false },
            { text: "Of auto's verboden moeten worden", correct: false },
            { text: "Of snelheidscamera's verwijderd moeten worden", correct: false }
        ],
        explanation: "Er wordt onderzocht of 30 km/u de standaard maximumsnelheid moet worden voor veiligheid."
    },
    {
        id: 78,
        theme: "mobiliteit",
        level: 2,
        question: "Wat betekent 'last-mile delivery'?",
        originalText: "Last-mile delivery pilot. Creatieve bereikbaarheidslossen.",
        answers: [
            { text: "Het laatste stuk van pakketbezorging, bijvoorbeeld met een bakfiets", correct: true },
            { text: "Alleen bezorgen op de laatste dag van de maand", correct: false },
            { text: "Bezorgen over een afstand van precies één mijl", correct: false },
            { text: "Bezorgen alleen 's nachts", correct: false }
        ],
        explanation: "Last-mile is het laatste stukje bezorging. Dit kan milieuvriendelijker, bijvoorbeeld met bakfietsen."
    },
    {
        id: 79,
        theme: "mobiliteit",
        level: 2,
        question: "Wat is HOV?",
        originalText: "Lange termijn HOV-visie opstarten.",
        answers: [
            { text: "Hoogwaardig Openbaar Vervoer", correct: true },
            { text: "Hulp Op Verzoek", correct: false },
            { text: "Handige Openbare Voorzieningen", correct: false },
            { text: "Hoge Opbrengst Verkeer", correct: false }
        ],
        explanation: "HOV staat voor Hoogwaardig Openbaar Vervoer, zoals snelle buslijnen of tramverbindingen."
    },
    {
        id: 80,
        theme: "mobiliteit",
        level: 2,
        question: "Met welke organisaties wil de gemeente overleggen over mobiliteit?",
        originalText: "Grote organisaties mobiliteitsoverleg.",
        answers: [
            { text: "Grote werkgevers en instellingen in Wageningen", correct: true },
            { text: "Alleen de NS", correct: false },
            { text: "Alleen de rijksoverheid", correct: false },
            { text: "Geen organisaties", correct: false }
        ],
        explanation: "De gemeente overlegt met grote werkgevers over hoe medewerkers duurzamer kunnen reizen."
    },

    // Niveau 3 - Expert
    {
        id: 81,
        theme: "mobiliteit",
        level: 3,
        question: "Wat was de nulmeting voor verkeersongelukken in 2019?",
        originalText: "Nulmeting: 327,5 ongevallen per 100.000 inwoners (2019). Doel: minder ongelukken.",
        answers: [
            { text: "327,5 per 100.000 inwoners", correct: true },
            { text: "100 per 100.000 inwoners", correct: false },
            { text: "500 per 100.000 inwoners", correct: false },
            { text: "50 per 100.000 inwoners", correct: false }
        ],
        explanation: "In 2019 waren er 327,5 verkeersongelukken per 100.000 inwoners. Dit moet omlaag."
    },
    {
        id: 82,
        theme: "mobiliteit",
        level: 3,
        question: "Hoeveel procent reisde in 2017 al duurzaam (lopen, fietsen, OV)?",
        originalText: "Nulmeting duurzaam vervoer: 66,7% (2017). Doel: hoger percentage.",
        answers: [
            { text: "66,7%", correct: true },
            { text: "33,3%", correct: false },
            { text: "80%", correct: false },
            { text: "45%", correct: false }
        ],
        explanation: "In 2017 reisde 66,7% van de mensen duurzaam. Wageningen wil dit percentage verhogen."
    },
    {
        id: 83,
        theme: "mobiliteit",
        level: 3,
        question: "Hoeveel ton CO2 stootten auto's uit in 2019 (nulmeting)?",
        originalText: "CO2-uitstoot auto nulmeting: 3.900 ton (2019).",
        answers: [
            { text: "3.900 ton", correct: true },
            { text: "1.000 ton", correct: false },
            { text: "10.000 ton", correct: false },
            { text: "500 ton", correct: false }
        ],
        explanation: "In 2019 was de CO2-uitstoot van auto's in Wageningen 3.900 ton. Dit moet omlaag."
    },
    {
        id: 84,
        theme: "mobiliteit",
        level: 3,
        question: "Welke creatieve oplossing wordt genoemd voor bereikbaarheid?",
        originalText: "Creatieve bereikbaarheidslossen (water, last-mile).",
        answers: [
            { text: "Transport over water", correct: true },
            { text: "Vliegende taxi's", correct: false },
            { text: "Ondergrondse tunnels", correct: false },
            { text: "Kabelbanen", correct: false }
        ],
        explanation: "Naast last-mile delivery wordt ook transport over water genoemd als creatieve oplossing."
    },

    // ==========================================
    // THEMA: BINNENSTAD
    // ==========================================

    // Niveau 1 - Starter
    {
        id: 85,
        theme: "binnenstad",
        level: 1,
        question: "Hoe noemt het akkoord de binnenstad?",
        originalText: "Bruisende hart van Wageningen. Erfgoed, cultuur, horeca, detailhandel versterken.",
        answers: [
            { text: "Het bruisende hart van Wageningen", correct: true },
            { text: "Een rustig dorpsplein", correct: false },
            { text: "Een industriegebied", correct: false },
            { text: "Een slaapwijk", correct: false }
        ],
        explanation: "De binnenstad wordt 'het bruisende hart van Wageningen' genoemd: vol leven, cultuur en winkels."
    },
    {
        id: 86,
        theme: "binnenstad",
        level: 1,
        question: "Wat moet er versterkt worden in de binnenstad?",
        originalText: "Erfgoed, cultuur, horeca, detailhandel versterken.",
        answers: [
            { text: "Historische gebouwen, cultuur, restaurants en winkels", correct: true },
            { text: "Alleen kantoorgebouwen", correct: false },
            { text: "Alleen parkeergarages", correct: false },
            { text: "Alleen woningen", correct: false }
        ],
        explanation: "De binnenstad moet een mix zijn van erfgoed, cultuur, horeca en winkels."
    },
    {
        id: 87,
        theme: "binnenstad",
        level: 1,
        question: "Wat moet er gebeuren met de binnenstad qua groen?",
        originalText: "Vergroeningsduurzaming. Groene looproutes ontwikkelen.",
        answers: [
            { text: "Meer groen en groene wandelroutes maken", correct: true },
            { text: "Alle bomen kappen", correct: false },
            { text: "Alleen gras aanleggen", correct: false },
            { text: "Niets, er is genoeg groen", correct: false }
        ],
        explanation: "De binnenstad moet groener worden, met meer bomen en groene wandelroutes."
    },
    {
        id: 88,
        theme: "binnenstad",
        level: 1,
        question: "Voor wie moet de binnenstad een plek zijn?",
        originalText: "Plek voor iedereen (wonen, werken, beleven).",
        answers: [
            { text: "Voor iedereen: om te wonen, werken en beleven", correct: true },
            { text: "Alleen voor toeristen", correct: false },
            { text: "Alleen voor winkeleigenaren", correct: false },
            { text: "Alleen voor ouderen", correct: false }
        ],
        explanation: "De binnenstad moet een plek zijn voor iedereen: om te wonen, werken en leuke dingen te doen."
    },

    // Niveau 2 - Gevorderd
    {
        id: 89,
        theme: "binnenstad",
        level: 2,
        question: "Wat is het 'Vrijheidskwartier'?",
        originalText: "Vrijheidskwartier en stadsgracht realisatie. Erfgoed versterken.",
        answers: [
            { text: "Een project om een deel van de binnenstad te vernieuwen met aandacht voor geschiedenis", correct: true },
            { text: "Een wijk waar alles mag", correct: false },
            { text: "Een gevangenis in de binnenstad", correct: false },
            { text: "Een parkeergarage", correct: false }
        ],
        explanation: "Het Vrijheidskwartier is een project in de binnenstad dat erfgoed en geschiedenis centraal stelt."
    },
    {
        id: 90,
        theme: "binnenstad",
        level: 2,
        question: "Wat is een 'living lab'?",
        originalText: "Living lab experimenteerruimte. Innovatie in de binnenstad testen.",
        answers: [
            { text: "Een plek waar je nieuwe ideeën kunt uitproberen in het echt", correct: true },
            { text: "Een laboratorium waar mensen wonen", correct: false },
            { text: "Een ziekenhuis in de binnenstad", correct: false },
            { text: "Een muziekstudio", correct: false }
        ],
        explanation: "Een living lab is een echte plek waar nieuwe ideeën en innovaties getest worden."
    },
    {
        id: 91,
        theme: "binnenstad",
        level: 2,
        question: "Wat wordt er gerealiseerd naast het Vrijheidskwartier?",
        originalText: "Vrijheidskwartier en stadsgracht realisatie.",
        answers: [
            { text: "Een stadsgracht", correct: true },
            { text: "Een snelweg", correct: false },
            { text: "Een vliegveld", correct: false },
            { text: "Een industrieterrein", correct: false }
        ],
        explanation: "Naast het Vrijheidskwartier wordt ook de stadsgracht gerealiseerd als onderdeel van het erfgoed."
    },
    {
        id: 92,
        theme: "binnenstad",
        level: 2,
        question: "Wat moet de gemeente ondersteunen bij het MKB in de binnenstad?",
        originalText: "Circulariteit/duurzaamheid MKB ondersteunen.",
        answers: [
            { text: "Duurzaamheid en hergebruik van materialen", correct: true },
            { text: "Meer reclame maken", correct: false },
            { text: "Lagere lonen betalen", correct: false },
            { text: "Minder personeel aannemen", correct: false }
        ],
        explanation: "De gemeente ondersteunt winkels en bedrijven in de binnenstad bij duurzaamheid en circulair werken."
    },

    // Niveau 3 - Expert
    {
        id: 93,
        theme: "binnenstad",
        level: 3,
        question: "Wat is de functie van een 'projectwethouder Binnenstad'?",
        originalText: "Projectwethouder Binnenstad benoemen voor coördinatie.",
        answers: [
            { text: "Een wethouder die speciaal verantwoordelijk is voor de binnenstad", correct: true },
            { text: "Iemand die projecten bedenkt voor de hele gemeente", correct: false },
            { text: "Een ambtenaar die de wethouder helpt", correct: false },
            { text: "Een burger die meedenkt over projecten", correct: false }
        ],
        explanation: "Een projectwethouder Binnenstad is speciaal verantwoordelijk voor alle ontwikkelingen in de binnenstad."
    },
    {
        id: 94,
        theme: "binnenstad",
        level: 3,
        question: "Wat moet er herijkt worden voor horeca en winkels?",
        originalText: "Horeca/detailhandelbeleid herijken.",
        answers: [
            { text: "Het beleid voor restaurants en winkels opnieuw bekijken", correct: true },
            { text: "Alle horeca sluiten", correct: false },
            { text: "Alleen fastfood toestaan", correct: false },
            { text: "Winkels verbieden", correct: false }
        ],
        explanation: "Het bestaande beleid voor horeca en detailhandel wordt herijkt (opnieuw bekeken en aangepast)."
    },
    {
        id: 95,
        theme: "binnenstad",
        level: 3,
        question: "Wat wil Wageningen ontsluiten voor het MKB?",
        originalText: "MKB cofinanciering ontsluiten.",
        answers: [
            { text: "Toegang tot subsidies en gezamenlijke financiering", correct: true },
            { text: "Geheime documenten", correct: false },
            { text: "Nieuwe winkelpanden", correct: false },
            { text: "Parkeerplaatsen", correct: false }
        ],
        explanation: "De gemeente wil het MKB helpen om cofinanciering (gezamenlijke financiering met subsidies) te krijgen."
    },

    // ==========================================
    // THEMA: DEMOCRATIE & FINANCIËN
    // ==========================================

    // Niveau 1 - Starter
    {
        id: 96,
        theme: "democratie",
        level: 1,
        question: "Wat wil Wageningen voor inwoners en besluitvorming?",
        originalText: "Niet iedereen hoeft mee te doen, maar iedereen moet wel mee kunnen doen.",
        answers: [
            { text: "Iedereen moet de kans krijgen om mee te beslissen", correct: true },
            { text: "Alleen de gemeente beslist", correct: false },
            { text: "Iedereen moet verplicht stemmen", correct: false },
            { text: "Inwoners mogen niet meepraten", correct: false }
        ],
        explanation: "Niet iedereen hoeft mee te doen, maar iedereen moet wel de mogelijkheid hebben om mee te doen."
    },
    {
        id: 97,
        theme: "democratie",
        level: 1,
        question: "Hoe wil de coalitie besturen?",
        originalText: "Gezamenlijk besturen. Transparantie en duidelijkheid.",
        answers: [
            { text: "Samen met anderen, open en duidelijk", correct: true },
            { text: "In het geheim", correct: false },
            { text: "Alleen de burgemeester beslist", correct: false },
            { text: "Via een loterij", correct: false }
        ],
        explanation: "De coalitie wil samen besturen, met openheid en duidelijkheid naar inwoners."
    },
    {
        id: 98,
        theme: "democratie",
        level: 1,
        question: "Wat wil Wageningen met de financiën van de gemeente?",
        originalText: "Duurzaam gezonde financiële huishouding.",
        answers: [
            { text: "Zorgen dat de gemeente financieel gezond blijft", correct: true },
            { text: "Zo veel mogelijk geld uitgeven", correct: false },
            { text: "Alle reserves opgebruiken", correct: false },
            { text: "Geld lenen zonder terugbetalen", correct: false }
        ],
        explanation: "Wageningen wil een gezonde financiële huishouding: goed omgaan met gemeenschapsgeld."
    },
    {
        id: 99,
        theme: "democratie",
        level: 1,
        question: "Wat is belangrijk voor de gemeente als organisatie?",
        originalText: "Onafhankelijkheid gemeente behouden.",
        answers: [
            { text: "Dat de gemeente zelfstandig kan beslissen", correct: true },
            { text: "Dat de provincie alles overneemt", correct: false },
            { text: "Dat de gemeente fuseert met Ede", correct: false },
            { text: "Dat alleen Den Haag beslist", correct: false }
        ],
        explanation: "Wageningen wil als gemeente onafhankelijk blijven en zelf kunnen beslissen over lokale zaken."
    },

    // Niveau 2 - Gevorderd
    {
        id: 100,
        theme: "democratie",
        level: 2,
        question: "Wat is een 'burgerberaad'?",
        originalText: "Burgerberaad expliciet meegeven als optie. Democratische vernieuwing.",
        answers: [
            { text: "Een groep gewone inwoners die meedenkt over een belangrijk onderwerp", correct: true },
            { text: "Een vergadering van de burgemeester", correct: false },
            { text: "Een rechtszaak voor burgers", correct: false },
            { text: "Een klacht indienen bij de gemeente", correct: false }
        ],
        explanation: "Bij een burgerberaad denken willekeurig gekozen inwoners mee over een belangrijk onderwerp."
    },
    {
        id: 101,
        theme: "democratie",
        level: 2,
        question: "Wat is een 'wijkbudget'?",
        originalText: "Gebiedsgerichte aanpak (wijkbudget). Bewoners beslissen mee.",
        answers: [
            { text: "Geld waarover bewoners van een wijk zelf mogen beslissen", correct: true },
            { text: "Het budget van de wethouder", correct: false },
            { text: "Geld voor winkels in de wijk", correct: false },
            { text: "Belasting die de wijk moet betalen", correct: false }
        ],
        explanation: "Een wijkbudget is geld dat bewoners zelf mogen besteden aan verbeteringen in hun wijk."
    },
    {
        id: 102,
        theme: "democratie",
        level: 2,
        question: "Wat is een 'participatieverordening'?",
        originalText: "Participatieverordening vaststellen.",
        answers: [
            { text: "Regels over hoe inwoners kunnen meepraten bij besluiten", correct: true },
            { text: "Regels over wie mag stemmen", correct: false },
            { text: "Regels over feesten in de stad", correct: false },
            { text: "Regels over parkeren", correct: false }
        ],
        explanation: "Een participatieverordening beschrijft hoe en wanneer inwoners kunnen meepraten over gemeentelijke besluiten."
    },
    {
        id: 103,
        theme: "democratie",
        level: 2,
        question: "Hoeveel pilotprojecten voor democratische vernieuwing worden er uitgevoerd?",
        originalText: "1-2 pilotprojecten uitvoeren voor democratische vernieuwing.",
        answers: [
            { text: "1 tot 2 pilotprojecten", correct: true },
            { text: "10 pilotprojecten", correct: false },
            { text: "Geen pilotprojecten", correct: false },
            { text: "50 pilotprojecten", correct: false }
        ],
        explanation: "Er worden 1 tot 2 pilotprojecten uitgevoerd om te experimenteren met democratische vernieuwing."
    },

    // Niveau 3 - Expert
    {
        id: 104,
        theme: "democratie",
        level: 3,
        question: "Welke norm hanteert Wageningen voor belastingcapaciteit?",
        originalText: "Normering 105% belastingcapaciteit behouden.",
        answers: [
            { text: "105% van de norm", correct: true },
            { text: "50% van de norm", correct: false },
            { text: "150% van de norm", correct: false },
            { text: "200% van de norm", correct: false }
        ],
        explanation: "Wageningen houdt de belastingen op maximaal 105% van wat wettelijk de norm is."
    },
    {
        id: 105,
        theme: "democratie",
        level: 3,
        question: "Welke partijen vormen de coalitie 2022-2026?",
        originalText: "Coalitie GroenLinks, PvdA en D66.",
        answers: [
            { text: "GroenLinks, PvdA en D66", correct: true },
            { text: "VVD, CDA en PVV", correct: false },
            { text: "SP, GroenLinks en PvdD", correct: false },
            { text: "D66, VVD en CDA", correct: false }
        ],
        explanation: "De coalitie bestaat uit GroenLinks, PvdA en D66."
    },
    {
        id: 106,
        theme: "democratie",
        level: 3,
        question: "Welk berekeningssysteem wordt gebruikt voor belastingen?",
        originalText: "COELO berekeningssystematiek 2023.",
        answers: [
            { text: "De COELO-systematiek", correct: true },
            { text: "De CBS-methode", correct: false },
            { text: "De EU-berekening", correct: false },
            { text: "Er is geen systematiek", correct: false }
        ],
        explanation: "COELO (Centrum voor Onderzoek van de Economie van de Lagere Overheden) berekent de gemeentelijke belastingdruk."
    },
    {
        id: 107,
        theme: "democratie",
        level: 3,
        question: "Wanneer moet het college een besluit nemen over de meerjarenplanning?",
        originalText: "Collegebesluit meerjarenplanning (juni).",
        answers: [
            { text: "In juni", correct: true },
            { text: "In december", correct: false },
            { text: "Er komt geen besluit", correct: false },
            { text: "Pas over 4 jaar", correct: false }
        ],
        explanation: "Het college neemt in juni een besluit over de meerjarenplanning van de gemeente."
    },
    {
        id: 108,
        theme: "democratie",
        level: 3,
        question: "Wat wil Wageningen onderzoeken over leningen?",
        originalText: "Onderzoek meer leningen (lage rente) voor investeringen.",
        answers: [
            { text: "Of de gemeente meer kan lenen bij lage rente voor investeringen", correct: true },
            { text: "Of inwoners geld aan de gemeente kunnen lenen", correct: false },
            { text: "Of de gemeente geld kan weggeven", correct: false },
            { text: "Of alle leningen afgeschaft moeten worden", correct: false }
        ],
        explanation: "De gemeente onderzoekt of het slim is om meer te lenen bij de huidige lage rente voor investeringen."
    },

    // ==========================================
    // EXTRA VRAGEN VOOR VARIATIE
    // ==========================================

    {
        id: 109,
        theme: "diversiteit",
        level: 2,
        question: "Wat moet de gemeente intern doen aan diversiteit?",
        originalText: "Inhoudelijke capaciteit opbouw voor diversiteitsbeleid.",
        answers: [
            { text: "Kennis en kunde opbouwen over diversiteit", correct: true },
            { text: "Alleen externen inhuren", correct: false },
            { text: "Niets, diversiteit is niet belangrijk", correct: false },
            { text: "Alle medewerkers vervangen", correct: false }
        ],
        explanation: "De gemeente bouwt intern kennis en capaciteit op om goed diversiteitsbeleid te kunnen maken."
    },
    {
        id: 110,
        theme: "armoede",
        level: 1,
        question: "Wat wil Wageningen voor praktisch geschoolde mensen?",
        originalText: "Extra banen voor praktisch geschoolden.",
        answers: [
            { text: "Meer banen creëren", correct: true },
            { text: "Hen verplichten om verder te studeren", correct: false },
            { text: "Niets, zij kunnen zelf werk vinden", correct: false },
            { text: "Hen naar andere steden sturen", correct: false }
        ],
        explanation: "Wageningen wil extra banen creëren voor mensen met een praktische opleiding."
    },
    {
        id: 111,
        theme: "wonen",
        level: 2,
        question: "Wat moet er gebeuren met het grondbeleid?",
        originalText: "Grondbeleid herijken.",
        answers: [
            { text: "Het beleid over gemeentelijke grond opnieuw bekijken", correct: true },
            { text: "Alle grond verkopen", correct: false },
            { text: "Niets aan het grondbeleid doen", correct: false },
            { text: "Alle grond aan de WUR geven", correct: false }
        ],
        explanation: "Het grondbeleid wordt herijkt: opnieuw bekeken om beter aan te sluiten bij de woningbouwdoelen."
    },
    {
        id: 112,
        theme: "klimaat",
        level: 1,
        question: "Wat wil Wageningen doen met wijken en buurten?",
        originalText: "Wijk/buurt isolatie advies geven.",
        answers: [
            { text: "Advies geven over het isoleren van huizen", correct: true },
            { text: "Wijken afsluiten van de rest", correct: false },
            { text: "Buurten tegen elkaar opzetten", correct: false },
            { text: "Alle huizen slopen", correct: false }
        ],
        explanation: "Wageningen geeft wijken en buurten advies over het isoleren van woningen om energie te besparen."
    },
    {
        id: 113,
        theme: "mobiliteit",
        level: 1,
        question: "Wat wil Wageningen doen met deelauto's?",
        originalText: "Elektrische deelauto's stimuleren.",
        answers: [
            { text: "Elektrische deelauto's bevorderen", correct: true },
            { text: "Alle deelauto's verbieden", correct: false },
            { text: "Alleen benzine-deelauto's toestaan", correct: false },
            { text: "Deelauto's verplicht maken", correct: false }
        ],
        explanation: "Wageningen stimuleert het gebruik van elektrische deelauto's als duurzaam alternatief."
    },
    {
        id: 114,
        theme: "binnenstad",
        level: 1,
        question: "Wat moet er opgelost worden in de binnenstad?",
        originalText: "Parkeeroplossing uitvoeren.",
        answers: [
            { text: "Het parkeerprobleem", correct: true },
            { text: "Het woningtekort", correct: false },
            { text: "De criminaliteit", correct: false },
            { text: "De luchtkwaliteit", correct: false }
        ],
        explanation: "Er moet een oplossing komen voor het parkeren in de binnenstad."
    },
    {
        id: 115,
        theme: "cultuur",
        level: 1,
        question: "Wat is 'bblthk' in het coalitieakkoord?",
        originalText: "Huisvesting cultuur realiseren (bblthk, Junushoff, museum).",
        answers: [
            { text: "De bibliotheek van Wageningen", correct: true },
            { text: "Een sporthal", correct: false },
            { text: "Een restaurant", correct: false },
            { text: "Een parkeergarage", correct: false }
        ],
        explanation: "Bblthk is de afkorting voor de bibliotheek van Wageningen."
    },
    {
        id: 116,
        theme: "economie",
        level: 1,
        question: "Hoe benadert de gemeente ondernemers?",
        originalText: "Bezoeken ondernemers op locatie.",
        answers: [
            { text: "Door hen op hun bedrijf te bezoeken", correct: true },
            { text: "Alleen via e-mail", correct: false },
            { text: "Nooit, ondernemers moeten naar het gemeentehuis komen", correct: false },
            { text: "Via sociale media", correct: false }
        ],
        explanation: "De gemeente bezoekt ondernemers op hun eigen locatie om te horen wat zij nodig hebben."
    },
    {
        id: 117,
        theme: "democratie",
        level: 1,
        question: "Wat is belangrijk voor procedures volgens het akkoord?",
        originalText: "Helderheid procedures/verwachtingen.",
        answers: [
            { text: "Dat duidelijk is wat mensen kunnen verwachten", correct: true },
            { text: "Dat procedures zo ingewikkeld mogelijk zijn", correct: false },
            { text: "Dat niemand de procedures kent", correct: false },
            { text: "Dat er geen procedures zijn", correct: false }
        ],
        explanation: "Wageningen wil dat procedures duidelijk zijn en dat mensen weten wat ze kunnen verwachten."
    },
    {
        id: 118,
        theme: "klimaat",
        level: 2,
        question: "Wat is 'klimaatadaptief' inrichten van de stad?",
        originalText: "Klimaatadaptieve stadsinrichting.",
        answers: [
            { text: "De stad zo inrichten dat deze bestand is tegen klimaatverandering", correct: true },
            { text: "De stad koeler maken met airco's", correct: false },
            { text: "Alle gebouwen vervangen", correct: false },
            { text: "De stad verplaatsen naar een ander klimaat", correct: false }
        ],
        explanation: "Klimaatadaptief betekent dat de stad bestand is tegen hitte, droogte en hevige regenbuien."
    },
    {
        id: 119,
        theme: "wonen",
        level: 1,
        question: "Wat zijn de twee locaties voor studentenhuisvesting?",
        originalText: "Studentenhuisvesting: projecten Bornsesteeg en Born Oost.",
        answers: [
            { text: "Bornsesteeg en Born Oost", correct: true },
            { text: "Campus en Binnenstad", correct: false },
            { text: "Station en Haven", correct: false },
            { text: "Er komen geen locaties", correct: false }
        ],
        explanation: "Er worden studentenwoningen gebouwd bij de Bornsesteeg en Born Oost."
    },
    {
        id: 120,
        theme: "democratie",
        level: 2,
        question: "Wat is een 'gebiedsgerichte aanpak'?",
        originalText: "Tenminste één gebiedsgerichte aanpak uitvoeren.",
        answers: [
            { text: "Beleid maken voor een specifieke wijk of gebied", correct: true },
            { text: "Het hele land hetzelfde behandelen", correct: false },
            { text: "Alleen op provinciaal niveau werken", correct: false },
            { text: "Alle gebieden afschaffen", correct: false }
        ],
        explanation: "Bij een gebiedsgerichte aanpak wordt beleid speciaal gemaakt voor één wijk of gebied."
    }
];

// Export for use in game.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = questions;
}
