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
};

const VAKKEN = [
  {
    id: "ak",
    naam: "Aardrijkskunde",
    kort: "AK",
    kleur: "#f59e0b",
    status: "bevestigd",
    toets: "Proefwerk H3 Bronnen van energie (Nederland en Frankrijk)",
    bron: "itslearning > AK > Planner, week 02 en week 01",
    leerstof: [
      { id: "ak-brug", t: "De brug 1, 2 en 3" },
      { id: "ak-31", t: "Par. 3.1 lezen en samenvatten" },
      { id: "ak-32", t: "Par. 3.2 lezen en samenvatten" },
      { id: "ak-33", t: "Par. 3.3 Frankrijk: energie in het landschap" },
      { id: "ak-34", t: "Par. 3.4 Nederland en Frankrijk: energie in de toekomst" },
      { id: "ak-begr", t: "Begrippen op blz. 99" },
      { id: "ak-ppt", t: "Powerpoint 'Bronnen van Energie' uit de planner" },
      { id: "ak-film", t: "Filmpjes in de planner (aardolie, kernenergie, water, wind, aardwarmte)" },
      { id: "ak-oef", t: "Oefentoetsen in het digitale boek" },
      { id: "ak-exam", t: "Examentraining blz. 100 t/m 103" },
    ],
    tips: [
      "Leer per paragraaf de leerdoelen: kun je ze in je eigen woorden uitleggen?",
      "H4 Brazilië (week 50) hoort NIET bij dit proefwerk.",
    ],
  },
  {
    id: "du",
    naam: "Duits",
    kort: "DU",
    kleur: "#ef4444",
    status: "bevestigd",
    toets: "Leertoets K2 en K3: woordjes en grammatica (planning: 'ww 2x', waarschijnlijk telt hij 2x)",
    bron: "itslearning > DU > Content > planning 3tl periode 2",
    leerstof: [
      { id: "du-k2w", t: "K2 woordjes (blz. 90 t/m 92)" },
      { id: "du-k2g", t: "K2 grammatica (blz. 90 t/m 92)" },
      { id: "du-k3w", t: "K3 woordjes (blz. 130 t/m 132)" },
      { id: "du-k3g", t: "K3 grammatica (blz. 130 t/m 132)" },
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
      { id: "ec-31", t: "Par. 3.1 (opdr. 2 t/m 12, blz. 74)" },
      { id: "ec-32", t: "Par. 3.2 (opdr. 1 t/m 11, blz. 78)" },
      { id: "ec-33", t: "Par. 3.3 (opdr. 1 t/m 8, 10, 11, 13, blz. 82)" },
      { id: "ec-34", t: "Par. 3.4 (opdr. 1 t/m 9, blz. 86)" },
      { id: "ec-41", t: "Par. 4.1 (opdr. 1 t/m 3 en 6 t/m 9, blz. 106)" },
      { id: "ec-42", t: "Par. 4.2 (opdr. 1, 2, 5 t/m 10, blz. 110)" },
      { id: "ec-43", t: "Par. 4.3 (opdr. 1 t/m 6, blz. 114)" },
      { id: "ec-44", t: "Par. 4.4 (opdr. 1 t/m 6, 8 en 10, blz. 118)" },
    ],
    tips: [
      "Berekeningen oefenen: maak de opgaven opnieuw zonder naar je antwoorden te kijken.",
      "In week 1 krijg je in de les herhalingsopdrachten.",
    ],
  },
  {
    id: "ma",
    naam: "Maatschappijleer",
    kort: "MA",
    kleur: "#8b5cf6",
    status: "waarschijnlijk",
    toets: "Eindtoets maatschappijleer",
    bron: "itslearning > MA > Content > Periode B/D > Eindtoets (geen datum vermeld)",
    leerstof: [
      { id: "ma-11", t: "1.1" }, { id: "ma-12", t: "1.2" }, { id: "ma-13", t: "1.3" }, { id: "ma-14", t: "1.4" },
      { id: "ma-22", t: "2.2" }, { id: "ma-23", t: "2.3" }, { id: "ma-24", t: "2.4" },
      { id: "ma-91", t: "9.1" }, { id: "ma-92", t: "9.2" }, { id: "ma-93", t: "9.3" },
      { id: "ma-94", t: "9.4" }, { id: "ma-95", t: "9.5" }, { id: "ma-96", t: "9.6" },
    ],
    tips: [
      "Gebruik het MA-werkboek. Let op: van H2 alleen 2.2 t/m 2.4.",
      "Check bij de docent of de eindtoets echt in de toetsweek valt.",
    ],
  },
  {
    id: "ne",
    naam: "Nederlands",
    kort: "NE",
    kleur: "#3b82f6",
    status: "bevestigd",
    toets: "Toets schrijfvaardigheid",
    bron: "itslearning > NE > Planner > Periode B: Schrijfvaardigheid",
    leerstof: [
      { id: "ne-brief", t: "Opbouw en vorm van de zakelijke brief" },
      { id: "ne-werk", t: "Werkboek schrijfvaardigheid helemaal af" },
      { id: "ne-oef", t: "Zelf een oefenbrief geschreven en nagekeken" },
    ],
    tips: [
      "Werkboek: 'Werkboek schrijfopdrachten' staat in Content > Periode B.",
      "In week 1 is er in de les 'oefenen toetsweek'.",
    ],
  },
  {
    id: "wi",
    naam: "Wiskunde",
    kort: "WI",
    kleur: "#06b6d4",
    status: "waarschijnlijk",
    toets: "Proefwerk hoofdstuk 5 en 10 (goniometrie)",
    bron: "itslearning > WI > Content > Periode B (geen datum vermeld)",
    leerstof: [
      { id: "wi-5a", t: "H5 opgaven 1 t/m 38 (les 1-3)" },
      { id: "wi-5b", t: "H5 opgaven 39 t/m 73 (les 4-6)" },
      { id: "wi-5d", t: "H5 diagnostische toets 1 t/m 13" },
      { id: "wi-10a", t: "H10 opgaven 2 t/m 46 (les 1-3)" },
      { id: "wi-10b", t: "H10 opgaven 48 t/m 72 (les 4-5)" },
      { id: "wi-10d", t: "H10 diagnostische toets 1 t/m 14" },
    ],
    tips: [
      "Maak de diagnostische toetsen als oefenproefwerk, met de klok erbij.",
      "Schrijf vragen op voor het vragenuurtje over H5 en H10.",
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
      { id: "en-vraag", t: "Docent gevraagd wat de toetsstof is" },
    ],
    tips: ["Zet de toetsstof hier in je notities zodra je die weet en plan zelf taken in."],
  },
];

/* Vakken zonder bekende toets in toetsweek 2: TE, MU, KV, LO (niets gevonden in itslearning). */

const ALGEMEEN = { id: "alg", naam: "Algemeen", kort: "ALG", kleur: "#94a3b8" };

/*
  Planning. d = datum (JJJJ-MM-DD), min = geschatte minuten, deadline = harde datum.
  Kerstvakantie: 19 december t/m 3 januari. Eerste vakantieweek is vrij.
*/
const TAKEN = [
  // zondag 6 december
  { id: "t001", d: "2026-12-06", vak: "alg", t: "Zet deze app op je beginscherm", info: "Open in je browser en kies 'Toevoegen aan beginscherm'.", min: 5 },
  { id: "t002", d: "2026-12-06", vak: "alg", t: "Planning doorlezen", info: "Klopt dit met wat je in de les hebt gehoord? Pas aan waar nodig.", min: 10 },

  // week 50
  { id: "t010", d: "2026-12-07", vak: "du", t: "Oefenen toets luister- en leesvaardigheid", info: "Toets is deze week (planning: 'ww 2x'). Maak de online oefentoets K2 en K3.", min: 30, deadline: true },
  { id: "t011", d: "2026-12-07", vak: "ec", t: "PO: foto's H3 afmaken", info: "8 foto's van H3 met uitleg. Foto's voor H4 maak je in eigen tijd.", min: 30 },
  { id: "t012", d: "2026-12-08", vak: "alg", t: "Coachuur: vraag naar het toetsrooster", info: "Welke toets op welke dag in toetsweek 2? Zet de data daarna bij Vakken.", min: 5 },
  { id: "t013", d: "2026-12-08", vak: "en", t: "Vraag de docent Engels naar de toetsstof", info: "Staat nog niet op itslearning.", min: 5 },
  { id: "t014", d: "2026-12-09", vak: "ec", t: "PO: foto's voor H4 maken", info: "In eigen tijd, buiten de les.", min: 30 },
  { id: "t015", d: "2026-12-10", vak: "ma", t: "Check: is je MA-werkboek bij voor H1, H2 en H9?", info: "Zo weet je wat je in de vakantie nog moet inhalen.", min: 15 },
  { id: "t016", d: "2026-12-10", vak: "ma", t: "Vraag: valt de eindtoets in de toetsweek?", info: "En wanneer is de deadline van de PO criminaliteit?", min: 5 },
  { id: "t017", d: "2026-12-11", vak: "ne", t: "Werkboek schrijfvaardigheid bijwerken", info: "Alles wat nog open staat afmaken.", min: 30 },
  { id: "t018", d: "2026-12-13", vak: "ec", t: "PO Economie in beeld: verder werken", info: "Deadline woensdag 16 december 23:59.", min: 60 },

  // week 51
  { id: "t020", d: "2026-12-14", vak: "ec", t: "PO Economie in beeld: afronden", info: "Laptop mee naar de les.", min: 45 },
  { id: "t021", d: "2026-12-15", vak: "ec", t: "PO nalezen en controleren", info: "Laptop mee. Klopt elke foto met de uitleg?", min: 30 },
  { id: "t022", d: "2026-12-16", vak: "ec", t: "PO Economie in beeld INLEVEREN", info: "Uiterlijk woensdag 16 december om 23:59.", min: 10, deadline: true },
  { id: "t023", d: "2026-12-16", vak: "du", t: "Supergruppenbrief K3 (G43)", info: "Plus K4: G38 t/m G42.", min: 30 },
  { id: "t024", d: "2026-12-17", vak: "ak", t: "PO Bronnen van energie: werken", info: "Inleveren in week 1.", min: 45 },
  { id: "t025", d: "2026-12-17", vak: "ne", t: "Werkboek schrijfvaardigheid afmaken", info: "Laatste les voor de vakantie: uitleg toetsweek.", min: 30 },
  { id: "t026", d: "2026-12-18", vak: "ak", t: "PO Bronnen van energie: verder", info: "Vrijdag geen lessen: goed moment.", min: 45 },

  // kerstvakantie, tweede week
  { id: "t030", d: "2026-12-28", vak: "ak", t: "PO Bronnen van energie afmaken", info: "Inleveren in week 1. Dan is het klaar voor je de toetsweek ingaat.", min: 60 },
  { id: "t031", d: "2026-12-28", vak: "ma", t: "Leren 1.1 en 1.2", info: "Samenvatting maken met het werkboek.", min: 40 },
  { id: "t032", d: "2026-12-29", vak: "ma", t: "Leren 1.3 en 1.4", info: "Samenvatting maken en jezelf overhoren.", min: 40 },
  { id: "t033", d: "2026-12-29", vak: "du", t: "K2 woordjes ronde 1 (blz. 90-92)", info: "Kort en vaak: 15 minuten.", min: 15 },
  { id: "t034", d: "2026-12-30", vak: "wi", t: "H5 diagnostische toets 1 t/m 13", info: "Als oefenproefwerk. Fout? Zoek de bijbehorende opgaven op.", min: 45 },
  { id: "t035", d: "2026-12-30", vak: "du", t: "K2 woordjes ronde 2", info: "", min: 10 },
  { id: "t036", d: "2027-01-02", vak: "ec", t: "H3 samenvatten (3.1 t/m 3.4)", info: "Per paragraaf de belangrijkste begrippen en berekeningen.", min: 45 },
  { id: "t037", d: "2027-01-02", vak: "du", t: "K3 woordjes ronde 1 (blz. 130-132)", info: "", min: 15 },
  { id: "t038", d: "2027-01-03", vak: "ak", t: "Par. 3.1 en 3.2 + De brug 1 t/m 3", info: "Lees goed en maak samenvattingen.", min: 45 },
  { id: "t039", d: "2027-01-03", vak: "du", t: "K3 woordjes ronde 2", info: "", min: 10 },

  // week 1
  { id: "t040", d: "2027-01-04", vak: "ak", t: "PO Bronnen van energie INLEVEREN", info: "Inleveren deze week. Check of hij is ingeleverd.", min: 10, deadline: true },
  { id: "t041", d: "2027-01-04", vak: "ec", t: "H4 samenvatten (4.1 t/m 4.4)", info: "", min: 45 },
  { id: "t042", d: "2027-01-04", vak: "du", t: "K2 + K3 grammatica", info: "Regels opschrijven en de oefeningen opnieuw maken.", min: 30 },
  { id: "t043", d: "2027-01-05", vak: "ma", t: "Leren 2.2 t/m 2.4", info: "Let op: 2.1 hoort er niet bij.", min: 40 },
  { id: "t044", d: "2027-01-05", vak: "wi", t: "H10 diagnostische toets 1 t/m 14", info: "Als oefenproefwerk.", min: 45 },
  { id: "t045", d: "2027-01-06", vak: "ak", t: "Par. 3.3 en 3.4 + begrippen blz. 99", info: "", min: 45 },
  { id: "t046", d: "2027-01-06", vak: "du", t: "Supergruppenbrief K4 (G43)", info: "", min: 30 },
  { id: "t047", d: "2027-01-07", vak: "ne", t: "Oefenbrief schrijven", info: "Schrijf een zakelijke brief en kijk hem na met je werkboek.", min: 40 },
  { id: "t048", d: "2027-01-07", vak: "ma", t: "Leren 9.1 t/m 9.3", info: "", min: 40 },
  { id: "t049", d: "2027-01-08", vak: "ma", t: "Leren 9.4 t/m 9.6", info: "", min: 40 },
  { id: "t050", d: "2027-01-08", vak: "ak", t: "Examentraining blz. 100 t/m 103", info: "", min: 30 },
  { id: "t051", d: "2027-01-09", vak: "wi", t: "H5 en H10: foute opgaven opnieuw", info: "Alles wat bij de diagnostische toetsen fout ging.", min: 45 },
  { id: "t052", d: "2027-01-09", vak: "du", t: "Woordjes K2 + K3 ronde 3", info: "Beide kanten op overhoren.", min: 20 },
  { id: "t053", d: "2027-01-10", vak: "ak", t: "Powerpoint, filmpjes en oefentoets digitaal boek", info: "", min: 45 },
  { id: "t054", d: "2027-01-10", vak: "ec", t: "Opgaven H3 en H4 opnieuw maken", info: "Vooral de berekeningen.", min: 40 },
  { id: "t055", d: "2027-01-10", vak: "ma", t: "Alles overhoren: H1, H2, H9", info: "Laat iemand je overhoren.", min: 30 },

  // week 2
  { id: "t060", d: "2027-01-11", vak: "alg", t: "Alles wat nog niet groen is bij Vakken", info: "Laatste dag voor de toetsweek. Tas inpakken, rooster checken.", min: 60 },
];
