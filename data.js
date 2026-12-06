/*
  Toetsweek 2 (3TL, schooljaar 2026-2027)
  Alle inhoud hieronder komt uit itslearning, verzameld op 6 december 2026.
  Bron per vak staat bij "bron". Pas dit bestand aan als docenten iets wijzigen.
*/

const TOETSWEEK = {
  naam: "Toetsweek 2",
  start: "2027-01-12", // dinsdag
  eind: "2027-01-19",  // dinsdag; lessen weer vanaf woensdag 20 januari
  verzameld: "2026-12-06",
  vrijeDagen: [4, 6], // donderdag en zaterdag: geen leerwerk (0 = zondag)
};

const VAKKEN = [
  {
    id: "ak",
    naam: "Aardrijkskunde",
    kort: "AK",
    kleur: "#f59e0b",
    status: "bevestigd",
    toets: "Proefwerk H3 Bronnen van energie (Nederland en Frankrijk)",
    bron: "itslearning > AK > Planner, week 02 (wat je moet leren) en weken 46 t/m 01",
    leerstof: [
      { id: "ak-brug", t: "De brug 1, 2 en 3", waar: "Digitale AK-boek, H3: De brug 1 t/m 3" },
      { id: "ak-31", t: "Par. 3.1", waar: "AK-boek H3, par. 3.1. Leerdoelen: itslearning > AK > Planner > week 48" },
      { id: "ak-32", t: "Par. 3.2", waar: "AK-boek H3, par. 3.2. Leerdoelen: itslearning > AK > Planner" },
      { id: "ak-33", t: "Par. 3.3 Frankrijk: energie in het landschap", waar: "AK-boek H3, par. 3.3. Leerdoelen: itslearning > AK > Planner > week 49" },
      { id: "ak-34", t: "Par. 3.4 Nederland en Frankrijk: energie in de toekomst", waar: "AK-boek H3, par. 3.4. Leerdoelen: itslearning > AK > Planner > week 49" },
      { id: "ak-begr", t: "Begrippen H3", waar: "AK-boek blz. 99" },
      { id: "ak-ppt", t: "Powerpoint Bronnen van Energie", waar: "itslearning > AK > Planner > week 49 > '3TL Bronnen van Energie'" },
      { id: "ak-film", t: "Filmpjes (aardolie, kernenergie, water, wind, aardwarmte)", waar: "itslearning > AK > Content > 'Periode B H3 Bronnen van energie'" },
      { id: "ak-oef", t: "Oefentoetsen H3", waar: "Digitale AK-boek, H3: oefentoetsen" },
      { id: "ak-exam", t: "Examentraining", waar: "AK-boek blz. 100 t/m 103" },
    ],
    tips: [
      "Leer per paragraaf de leerdoelen: kun je ze in je eigen woorden uitleggen?",
      "H4 Brazilië hoort NIET bij dit proefwerk.",
    ],
  },
  {
    id: "du",
    naam: "Duits",
    kort: "DU",
    kleur: "#ef4444",
    status: "bevestigd",
    toets: "Leertoets K2 en K3: woordjes en grammatica",
    bron: "itslearning > DU > Content > planning 3tl periode 2",
    leerstof: [
      { id: "du-k2w", t: "Kapitel 2 woordjes", waar: "Duitsboek blz. 90 t/m 92" },
      { id: "du-k2g", t: "Kapitel 2 grammatica", waar: "Duitsboek blz. 90 t/m 92" },
      { id: "du-k3w", t: "Kapitel 3 woordjes", waar: "Duitsboek blz. 130 t/m 132" },
      { id: "du-k3g", t: "Kapitel 3 grammatica", waar: "Duitsboek blz. 130 t/m 132" },
    ],
    tips: [
      "Woordjes: kort en vaak (10 minuten per dag) werkt beter dan één keer lang.",
      "Overhoor jezelf beide kanten op: Duits naar Nederlands en terug.",
    ],
  },
  {
    id: "ec",
    naam: "Economie",
    kort: "EC",
    kleur: "#10b981",
    status: "bevestigd",
    toets: "Toets H3 en H4",
    bron: "itslearning > EC > Content > Periode 2 > 3TL EC P2 planning",
    leerstof: [
      { id: "ec-31", t: "Par. 3.1", waar: "EC-boek par. 3.1 (de opdrachten van deze paragraaf beginnen op blz. 74)" },
      { id: "ec-32", t: "Par. 3.2", waar: "EC-boek par. 3.2 (opdrachten vanaf blz. 78)" },
      { id: "ec-33", t: "Par. 3.3", waar: "EC-boek par. 3.3 (opdrachten vanaf blz. 82)" },
      { id: "ec-34", t: "Par. 3.4", waar: "EC-boek par. 3.4 (opdrachten vanaf blz. 86)" },
      { id: "ec-41", t: "Par. 4.1", waar: "EC-boek par. 4.1 (opdrachten vanaf blz. 106)" },
      { id: "ec-42", t: "Par. 4.2", waar: "EC-boek par. 4.2 (opdrachten vanaf blz. 110)" },
      { id: "ec-43", t: "Par. 4.3", waar: "EC-boek par. 4.3 (opdrachten vanaf blz. 114)" },
      { id: "ec-44", t: "Par. 4.4", waar: "EC-boek par. 4.4 (opdrachten vanaf blz. 118)" },
    ],
    tips: [
      "Leer de theorie en de begrippen. Bij een berekening: snap je elke stap?",
      "Je gemaakte opdrachten zijn handig om terug te lezen; je hoeft ze niet opnieuw te maken.",
    ],
  },
  {
    id: "ma",
    naam: "Maatschappijleer",
    kort: "MA",
    kleur: "#8b5cf6",
    status: "bevestigd",
    toets: "Eindtoets maatschappijleer: H1, H2 (2.2 t/m 2.4) en H9",
    bron: "itslearning > MA > Content > Periode B/D > Eindtoets maatschappijleer en MA werkboek",
    leerstof: [
      { id: "ma-11", t: "1.1 De samenleving", waar: "Lesboek par. 1.1, werkboek blz. 4-5" },
      { id: "ma-12", t: "1.2 Met wie ben je verbonden?", waar: "Lesboek par. 1.2, werkboek blz. 6-7" },
      { id: "ma-13", t: "1.3 Kernbegrippen bij maatschappijleer", waar: "Lesboek par. 1.3, werkboek blz. 8-11" },
      { id: "ma-14", t: "1.4 Hoe onderzoek je de samenleving?", waar: "Lesboek par. 1.4, werkboek blz. 12-13" },
      { id: "ma-h1", t: "H1 samenvatting en begrippenlijst", waar: "Werkboek blz. 16 (samenvatting) en blz. 17 (begrippenlijst)" },
      { id: "ma-22", t: "2.2 Een leven lang leren", waar: "Lesboek par. 2.2, werkboek blz. 20-21" },
      { id: "ma-23", t: "2.3 Wat is normaal?", waar: "Lesboek par. 2.3, werkboek blz. 22-25" },
      { id: "ma-24", t: "2.4 Bij welke groep hoor je?", waar: "Lesboek par. 2.4, werkboek blz. 26-27" },
      { id: "ma-h2", t: "H2 samenvatting en begrippenlijst (2.1 sla je over)", waar: "Werkboek blz. 29-30 (samenvatting) en blz. 31 (begrippenlijst)" },
      { id: "ma-91", t: "9.1 Wat is criminaliteit?", waar: "Lesboek par. 9.1, werkboek blz. 166-168" },
      { id: "ma-92", t: "9.2 Oorzaken van criminaliteit", waar: "Lesboek par. 9.2, werkboek blz. 169-171" },
      { id: "ma-93", t: "9.3 Theorieën over criminaliteit", waar: "Lesboek par. 9.3, werkboek blz. 173-174" },
      { id: "ma-94", t: "9.4 Opgepakt ... en dan?", waar: "Lesboek par. 9.4, werkboek blz. 175-178" },
      { id: "ma-95", t: "9.5 De rechtszaak", waar: "Lesboek par. 9.5, werkboek blz. 180-182" },
      { id: "ma-96", t: "9.6 Preventie of repressie", waar: "Lesboek par. 9.6, werkboek blz. 184-186" },
      { id: "ma-h9", t: "H9 samenvatting en begrippenlijst", waar: "Werkboek blz. 188-189 (samenvatting) en blz. 190-191 (begrippenlijst)" },
    ],
    tips: [
      "Het werkboek staat ook op itslearning: MA > Content > Periode B/D > MA werkboek.",
      "De samenvatting en begrippenlijst achter elk hoofdstuk zijn het beste leermateriaal: vul ze in en leer ze.",
      "Van H2 alleen 2.2 t/m 2.4.",
    ],
  },
  {
    id: "ne",
    naam: "Nederlands",
    kort: "NE",
    kleur: "#3b82f6",
    status: "bevestigd",
    toets: "Toets schrijfvaardigheid: zakelijke brief",
    bron: "itslearning > NE > Planner > Periode B: Schrijfvaardigheid",
    leerstof: [
      { id: "ne-brief", t: "Opbouw en vorm van de zakelijke brief", waar: "itslearning > NE > Planner > Periode B: Schrijfvaardigheid > 'Werkboek schrijfopdrachten'" },
      { id: "ne-oef", t: "Eén oefenbrief geschreven en nagekeken", waar: "Kijk hem na met de uitleg in het werkboek schrijfopdrachten" },
    ],
    tips: [
      "De toets is zelf een brief schrijven, dus één oefenbrief is hier echt leerwerk.",
      "In week 1 is er in de les 'oefenen toetsweek'.",
    ],
  },
  {
    id: "wi",
    naam: "Wiskunde",
    kort: "WI",
    kleur: "#06b6d4",
    status: "bevestigd",
    toets: "Proefwerk hoofdstuk 5 en 10 (goniometrie)",
    bron: "itslearning > WI > Content > Periode B > Les 1-6 hoofdstuk 5 en 10",
    leerstof: [
      { id: "wi-5t", t: "H5 theorie en voorbeelden", waar: "WI-boek H5: de uitleg bij les 1 t/m 6 (opgave 1 t/m 73)" },
      { id: "wi-5d", t: "H5 diagnostische toets", waar: "WI-boek H5: diagnostische toets, opgave 1 t/m 13 (itslearning > WI > Content > Periode B > Les 6 hoofdstuk 5)" },
      { id: "wi-10t", t: "H10 theorie en voorbeelden", waar: "WI-boek H10: de uitleg bij les 1 t/m 5 (opgave 2 t/m 72)" },
      { id: "wi-10d", t: "H10 diagnostische toets", waar: "WI-boek H10: diagnostische toets, opgave 1 t/m 14 (itslearning > WI > Content > Periode B > Les 6 hoofdstuk 10)" },
    ],
    tips: [
      "Maak de diagnostische toetsen als oefenproefwerk, met de klok erbij. Dat is voor wiskunde het leerwerk.",
      "Fout bij de diagnostische toets? Lees de uitleg bij dat onderwerp nog eens.",
    ],
  },
  {
    id: "en",
    naam: "Engels",
    kort: "EN",
    kleur: "#ec4899",
    status: "onbekend",
    toets: "Nog niet bekend",
    bron: "itslearning > EN: periode B bevat nog geen toetsinformatie",
    leerstof: [
      { id: "en-vraag", t: "Docent gevraagd wat de toetsstof is", waar: "Vragen in de les Engels" },
    ],
    tips: ["Zet de toetsstof hier in je notities zodra je die weet en plan zelf taken in."],
  },
];

/* Vakken zonder bekende toets in toetsweek 2: TE, MU, KV, LO (niets gevonden in itslearning). */

const ALGEMEEN = { id: "alg", naam: "Algemeen", kort: "ALG", kleur: "#94a3b8" };

/*
  Planning: alleen leerwerk voor de toetsweek. Geen PO's, geen maakopdrachten.
  d = datum (JJJJ-MM-DD), min = geschatte minuten, waar = waar je het vindt.
  Start maandag 7 december met korte taken. Geen leerwerk op donderdag en zaterdag.
  Kerstvakantie: 19 december t/m 3 januari. Eerste vakantieweek en Nieuwjaarsdag zijn vrij.
*/
const TAKEN = [
  // week 50: kleine stapjes
  { id: "p001", d: "2026-12-07", vak: "du", t: "K2 woordjes, ronde 1", info: "Eerste keer doorlezen en jezelf overhoren.", waar: "Duitsboek blz. 90 t/m 92", min: 15 },
  { id: "p002", d: "2026-12-08", vak: "alg", t: "Vraag op welke dag welke toets is", info: "In het coachuur. Vul de data daarna in bij Vakken.", waar: "Coach", min: 5 },
  { id: "p003", d: "2026-12-08", vak: "en", t: "Vraag de docent Engels naar de toetsstof", info: "Staat nog niet op itslearning.", waar: "Les Engels", min: 5 },
  { id: "p004", d: "2026-12-08", vak: "ma", t: "Leren 1.1 De samenleving", info: "Lees de paragraaf en kijk je antwoorden in het werkboek terug.", waar: "Lesboek par. 1.1, werkboek blz. 4-5", min: 15 },
  { id: "p005", d: "2026-12-09", vak: "du", t: "K2 woordjes, ronde 2", info: "Alleen de woordjes die je nog niet kende.", waar: "Duitsboek blz. 90 t/m 92", min: 10 },
  { id: "p006", d: "2026-12-09", vak: "ak", t: "De brug 1, 2 en 3 doorlezen", info: "De basis voor H3.", waar: "Digitale AK-boek, H3: De brug 1 t/m 3", min: 15 },
  { id: "p007", d: "2026-12-11", vak: "ma", t: "Leren 1.2 Met wie ben je verbonden?", info: "", waar: "Lesboek par. 1.2, werkboek blz. 6-7", min: 15 },
  { id: "p008", d: "2026-12-11", vak: "du", t: "K2 woordjes, ronde 3", info: "Beide kanten op overhoren.", waar: "Duitsboek blz. 90 t/m 92", min: 10 },
  { id: "p009", d: "2026-12-13", vak: "ec", t: "Leren par. 3.1", info: "Theorie lezen en de begrippen leren.", waar: "EC-boek par. 3.1 (opdrachten vanaf blz. 74)", min: 20 },
  { id: "p010", d: "2026-12-13", vak: "ak", t: "Begrippen H3, eerste helft", info: "Leer de eerste helft van de lijst.", waar: "AK-boek blz. 99", min: 10 },

  // week 51
  { id: "p011", d: "2026-12-14", vak: "ma", t: "Leren 1.3 Kernbegrippen bij maatschappijleer", info: "", waar: "Lesboek par. 1.3, werkboek blz. 8-11", min: 20 },
  { id: "p012", d: "2026-12-14", vak: "du", t: "K2 grammatica", info: "Schrijf de regels op een kaartje en leer ze.", waar: "Duitsboek blz. 90 t/m 92", min: 15 },
  { id: "p013", d: "2026-12-15", vak: "ec", t: "Leren par. 3.2", info: "", waar: "EC-boek par. 3.2 (opdrachten vanaf blz. 78)", min: 20 },
  { id: "p014", d: "2026-12-15", vak: "ak", t: "Leren par. 3.1", info: "Lees de tekst en maak een korte samenvatting.", waar: "AK-boek H3, par. 3.1. Leerdoelen: AK-planner week 48", min: 20 },
  { id: "p015", d: "2026-12-16", vak: "ma", t: "Leren 1.4 Hoe onderzoek je de samenleving?", info: "", waar: "Lesboek par. 1.4, werkboek blz. 12-13", min: 20 },
  { id: "p016", d: "2026-12-16", vak: "du", t: "K3 woordjes, ronde 1", info: "", waar: "Duitsboek blz. 130 t/m 132", min: 15 },
  { id: "p017", d: "2026-12-18", vak: "ak", t: "Leren par. 3.2", info: "Lees de tekst en maak een korte samenvatting.", waar: "AK-boek H3, par. 3.2", min: 20 },
  { id: "p018", d: "2026-12-18", vak: "ma", t: "H1 samenvatting en begrippenlijst", info: "Invullen en de begrippen leren.", waar: "Werkboek blz. 16 en 17", min: 20 },

  // kerstvakantie, tweede week
  { id: "p020", d: "2026-12-28", vak: "ec", t: "Leren par. 3.3", info: "", waar: "EC-boek par. 3.3 (opdrachten vanaf blz. 82)", min: 25 },
  { id: "p021", d: "2026-12-28", vak: "wi", t: "H5 theorie en voorbeelden doorlezen", info: "Lees de uitleg bij les 1 t/m 6. Schrijf op wat je niet snapt.", waar: "WI-boek H5 (opgave 1 t/m 73)", min: 25 },
  { id: "p022", d: "2026-12-28", vak: "du", t: "K3 woordjes, ronde 2", info: "", waar: "Duitsboek blz. 130 t/m 132", min: 10 },
  { id: "p023", d: "2026-12-29", vak: "ma", t: "Leren 2.2 en 2.3", info: "Let op: 2.1 hoort er niet bij.", waar: "Lesboek par. 2.2 en 2.3, werkboek blz. 20-25", min: 30 },
  { id: "p024", d: "2026-12-29", vak: "ak", t: "Leren par. 3.3", info: "", waar: "AK-boek H3, par. 3.3. Leerdoelen: AK-planner week 49", min: 25 },
  { id: "p025", d: "2026-12-30", vak: "ec", t: "Leren par. 3.4", info: "", waar: "EC-boek par. 3.4 (opdrachten vanaf blz. 86)", min: 25 },
  { id: "p026", d: "2026-12-30", vak: "wi", t: "H5 diagnostische toets als oefenproefwerk", info: "Met de klok erbij. Fout? Lees de uitleg bij dat onderwerp nog eens.", waar: "WI-boek H5: diagnostische toets, opgave 1 t/m 13", min: 45 },
  { id: "p027", d: "2027-01-03", vak: "ma", t: "Leren 2.4 en H2 samenvatting", info: "Samenvatting en begrippenlijst invullen en leren.", waar: "Lesboek par. 2.4, werkboek blz. 26-27 en blz. 29-31", min: 30 },
  { id: "p028", d: "2027-01-03", vak: "ak", t: "Leren par. 3.4", info: "", waar: "AK-boek H3, par. 3.4. Leerdoelen: AK-planner week 49", min: 25 },
  { id: "p029", d: "2027-01-03", vak: "du", t: "K3 grammatica", info: "Schrijf de regels op een kaartje en leer ze.", waar: "Duitsboek blz. 130 t/m 132", min: 15 },

  // week 1
  { id: "p030", d: "2027-01-04", vak: "ec", t: "Leren par. 4.1 en 4.2", info: "", waar: "EC-boek par. 4.1 en 4.2 (opdrachten vanaf blz. 106 en 110)", min: 40 },
  { id: "p031", d: "2027-01-04", vak: "ne", t: "Opbouw en vorm van de zakelijke brief leren", info: "Aanhef, opbouw, afsluiting, adressen en datum.", waar: "itslearning > NE > Planner > Periode B > 'Werkboek schrijfopdrachten'", min: 20 },
  { id: "p032", d: "2027-01-04", vak: "du", t: "K2 en K3 woordjes, ronde 4", info: "Alles door elkaar, beide kanten op.", waar: "Duitsboek blz. 90-92 en 130-132", min: 15 },
  { id: "p033", d: "2027-01-05", vak: "ma", t: "Leren 9.1 en 9.2", info: "", waar: "Lesboek par. 9.1 en 9.2, werkboek blz. 166-171", min: 35 },
  { id: "p034", d: "2027-01-05", vak: "wi", t: "H10 theorie en voorbeelden doorlezen", info: "Lees de uitleg bij les 1 t/m 5. Schrijf op wat je niet snapt.", waar: "WI-boek H10 (opgave 2 t/m 72)", min: 25 },
  { id: "p035", d: "2027-01-05", vak: "ak", t: "Powerpoint en filmpjes H3", info: "Powerpoint goed leren, filmpjes bekijken.", waar: "itslearning > AK > Planner > week 49 (powerpoint) en Content > 'Periode B H3 Bronnen van energie' (filmpjes)", min: 30 },
  { id: "p036", d: "2027-01-06", vak: "ec", t: "Leren par. 4.3 en 4.4", info: "", waar: "EC-boek par. 4.3 en 4.4 (opdrachten vanaf blz. 114 en 118)", min: 40 },
  { id: "p037", d: "2027-01-06", vak: "wi", t: "H10 diagnostische toets als oefenproefwerk", info: "Met de klok erbij.", waar: "WI-boek H10: diagnostische toets, opgave 1 t/m 14", min: 45 },
  { id: "p038", d: "2027-01-08", vak: "ma", t: "Leren 9.3 en 9.4", info: "", waar: "Lesboek par. 9.3 en 9.4, werkboek blz. 173-178", min: 35 },
  { id: "p039", d: "2027-01-08", vak: "ak", t: "Examentraining H3 en alle begrippen", info: "Examentraining als oefentoets; daarna de hele begrippenlijst.", waar: "AK-boek blz. 100 t/m 103 en blz. 99", min: 30 },
  { id: "p040", d: "2027-01-08", vak: "ne", t: "Eén oefenbrief schrijven en nakijken", info: "De toets is een brief schrijven: dit is je oefenproefwerk.", waar: "Nakijken met de uitleg in het werkboek schrijfopdrachten", min: 30 },
  { id: "p041", d: "2027-01-10", vak: "ma", t: "Leren 9.5, 9.6 en H9 samenvatting", info: "Samenvatting en begrippenlijst invullen en leren.", waar: "Lesboek par. 9.5 en 9.6, werkboek blz. 180-186 en blz. 188-191", min: 45 },
  { id: "p042", d: "2027-01-10", vak: "ak", t: "Oefentoetsen H3 in het digitale boek", info: "", waar: "Digitale AK-boek, H3: oefentoetsen", min: 30 },
  { id: "p043", d: "2027-01-10", vak: "du", t: "K2 en K3 woordjes en grammatica overhoren", info: "Laat iemand je overhoren.", waar: "Duitsboek blz. 90-92 en 130-132", min: 15 },

  // week 2: laatste dag voor de toetsweek
  { id: "p050", d: "2027-01-11", vak: "wi", t: "Foute opgaven van beide diagnostische toetsen opnieuw", info: "Alleen wat fout ging.", waar: "WI-boek H5 en H10: diagnostische toetsen", min: 30 },
  { id: "p051", d: "2027-01-11", vak: "ec", t: "H3 en H4 herhalen: begrippen en berekeningen", info: "", waar: "EC-boek H3 en H4", min: 30 },
  { id: "p052", d: "2027-01-11", vak: "alg", t: "Laatste check", info: "Alles wat nog niet groen is bij Vakken. Tas inpakken, rooster checken.", waar: "Deze app, tabblad Vakken", min: 15 },
];