/*
  Toetsweek 2 (3TL, schooljaar 2026-2027)
  Toetsrooster: papieren rooster van school (toetsweek periode B). Dat is leidend.
  Leerstof en vindplaatsen: itslearning, verzameld op 6 en 9 december 2026.
  Pas dit bestand aan als docenten iets wijzigen.
*/

const TOETSWEEK = {
  naam: "Toetsweek 2",
  start: "2027-01-12", // dinsdag
  eind: "2027-01-19",  // dinsdag; lessen weer vanaf woensdag 20 januari
  verzameld: "2026-12-09",
  vrijeDagen: [4, 6], // donderdag en zaterdag: geen leerwerk (0 = zondag)
};

/*
  Per vak: toets = wat er op het rooster staat, dag en tijd = toetsmoment,
  herhaal = minuten voor de laatste herhaling op de dag ervoor.
  Volgorde = volgorde in het rooster.
*/
const VAKKEN = [
  {
    id: "ne",
    naam: "Nederlands",
    kort: "NE",
    kleur: "#3b82f6",
    status: "bevestigd",
    toets: "Schrijfvaardigheid: zakelijke brief",
    dag: "2027-01-12", tijd: "11:00", herhaal: 20,
    bron: "Toetsrooster; itslearning > NE > Planner > Periode B: Schrijfvaardigheid",
    leerstof: [
      { id: "ne-brief", t: "Opbouw en vorm van de zakelijke brief", waar: "itslearning > NE > Planner > Periode B > 'Werkboek schrijfopdrachten'" },
      { id: "ne-oef", t: "Eén oefenbrief geschreven en nagekeken", waar: "Nakijken met de uitleg in het werkboek schrijfopdrachten" },
    ],
    tips: ["De toets is zelf een brief schrijven, dus één oefenbrief is hier echt leerwerk."],
  },
  {
    id: "wi",
    naam: "Wiskunde",
    kort: "WI",
    kleur: "#06b6d4",
    status: "bevestigd",
    toets: "H1 Procenten + H3 Formules en grafieken",
    dag: "2027-01-13", tijd: "09:00", herhaal: 40,
    bron: "Toetsrooster; itslearning > WI > Content > Periode A (H1) en Periode B (H3)",
    leerstof: [
      { id: "wi-1t", t: "H1 Procenten: uitleg en voorbeelden", waar: "WI-boek H1, les 1 t/m 8 (opgave 2 t/m 125)" },
      { id: "wi-1d", t: "H1 diagnostische toets", waar: "WI-boek H1: diagnostische toets, opgave 1 t/m 19" },
      { id: "wi-3t", t: "H3 Formules en grafieken: uitleg en voorbeelden", waar: "WI-boek H3, les 1 t/m 5 (opgave 2 t/m 74)" },
      { id: "wi-3d", t: "H3 diagnostische toets", waar: "WI-boek H3: diagnostische toets, opgave 1 t/m 9" },
      { id: "wi-tt", t: "Tussentoetsen H1 en H3 teruggekeken", waar: "Je gemaakte tussentoetsen H1 en H3" },
    ],
    tips: ["Maak de diagnostische toetsen als oefenproefwerk, met de klok erbij."],
  },
  {
    id: "te",
    naam: "Tekenen",
    kort: "TE",
    kleur: "#f97316",
    status: "bevestigd",
    toets: "Begrippenlijst: de 3 V's",
    dag: "2027-01-14", tijd: "09:00", herhaal: 15,
    bron: "Toetsrooster",
    leerstof: [
      { id: "te-vv", t: "Verschijningsvorm", waar: "Begrippenlijst tekenen" },
      { id: "te-vs", t: "Voorstelling", waar: "Begrippenlijst tekenen" },
      { id: "te-vg1", t: "Vormgeving: licht en kleur", waar: "Begrippenlijst tekenen" },
      { id: "te-vg2", t: "Vormgeving: ruimte, vorm en compositie", waar: "Begrippenlijst tekenen" },
    ],
    tips: ["Heb je de begrippenlijst niet? Vraag hem in de les tekenen."],
  },
  {
    id: "ec",
    naam: "Economie",
    kort: "EC",
    kleur: "#10b981",
    status: "bevestigd",
    toets: "H3 + H4",
    dag: "2027-01-15", tijd: "09:00", herhaal: 30,
    bron: "Toetsrooster; itslearning > EC > Content > Periode 2 > 3TL EC P2 planning",
    leerstof: [
      { id: "ec-31", t: "Par. 3.1", waar: "EC-boek par. 3.1 (opdrachten vanaf blz. 74)" },
      { id: "ec-32", t: "Par. 3.2", waar: "EC-boek par. 3.2 (opdrachten vanaf blz. 78)" },
      { id: "ec-33", t: "Par. 3.3", waar: "EC-boek par. 3.3 (opdrachten vanaf blz. 82)" },
      { id: "ec-34", t: "Par. 3.4", waar: "EC-boek par. 3.4 (opdrachten vanaf blz. 86)" },
      { id: "ec-41", t: "Par. 4.1", waar: "EC-boek par. 4.1 (opdrachten vanaf blz. 106)" },
      { id: "ec-42", t: "Par. 4.2", waar: "EC-boek par. 4.2 (opdrachten vanaf blz. 110)" },
      { id: "ec-43", t: "Par. 4.3", waar: "EC-boek par. 4.3 (opdrachten vanaf blz. 114)" },
      { id: "ec-44", t: "Par. 4.4", waar: "EC-boek par. 4.4 (opdrachten vanaf blz. 118)" },
    ],
    tips: ["Leer de theorie en de begrippen. Bij een berekening: snap je elke stap?"],
  },
  {
    id: "du",
    naam: "Duits",
    kort: "DU",
    kleur: "#ef4444",
    status: "bevestigd",
    toets: "Woordjes en grammatica van hoofdstuk 2 en 3",
    dag: "2027-01-15", tijd: "11:00", herhaal: 20,
    bron: "Toetsrooster; itslearning > DU > Content > planning 3tl periode 2",
    leerstof: [
      { id: "du-k2w", t: "Hoofdstuk 2 woordjes", waar: "Duitsboek blz. 90 t/m 92" },
      { id: "du-k2g", t: "Hoofdstuk 2 grammatica", waar: "Duitsboek blz. 90 t/m 92" },
      { id: "du-k3w", t: "Hoofdstuk 3 woordjes", waar: "Duitsboek blz. 130 t/m 132" },
      { id: "du-k3g", t: "Hoofdstuk 3 grammatica", waar: "Duitsboek blz. 130 t/m 132" },
    ],
    tips: ["Woordjes: kort en vaak werkt beter dan één keer lang."],
  },
  {
    id: "ma",
    naam: "Maatschappijleer",
    kort: "MA",
    kleur: "#8b5cf6",
    status: "bevestigd",
    toets: "H5 Criminaliteit + Actualiteit",
    dag: "2027-01-18", tijd: "09:00", herhaal: 30,
    bron: "Toetsrooster; werkboek: itslearning > MA > Content > Periode B/D > MA werkboek",
    leerstof: [
      { id: "ma-91", t: "5.1 Wat is criminaliteit?", waar: "Lesboek H5; werkboek blz. 166-168" },
      { id: "ma-92", t: "5.2 Oorzaken van criminaliteit", waar: "Lesboek H5; werkboek blz. 169-171" },
      { id: "ma-93", t: "5.3 Theorieën over criminaliteit", waar: "Lesboek H5; werkboek blz. 173-174" },
      { id: "ma-94", t: "5.4 Opgepakt ... en dan?", waar: "Lesboek H5; werkboek blz. 175-178" },
      { id: "ma-95", t: "5.5 De rechtszaak", waar: "Lesboek H5; werkboek blz. 180-182" },
      { id: "ma-96", t: "5.6 Preventie of repressie", waar: "Lesboek H5; werkboek blz. 184-186" },
      { id: "ma-h9", t: "Samenvatting en begrippenlijst", waar: "Werkboek blz. 188-191" },
      { id: "ma-act", t: "Actualiteit: nieuws over criminaliteit", waar: "NOS Jeugdjournaal of nos.nl, en de Actueel-stukjes in het werkboek blz. 166-186" },
    ],
    tips: ["In het werkboek heten de paragrafen 9.1 t/m 9.6. Het is dezelfde stof."],
  },
  {
    id: "ak",
    naam: "Aardrijkskunde",
    kort: "AK",
    kleur: "#f59e0b",
    status: "bevestigd",
    toets: "H3 Bronnen van energie: Nederland en Frankrijk",
    dag: "2027-01-19", tijd: "09:00", herhaal: 30,
    bron: "Toetsrooster; itslearning > AK > Planner, week 02",
    leerstof: [
      { id: "ak-brug", t: "De brug 1, 2 en 3", waar: "Digitale AK-boek, H3: De brug 1 t/m 3" },
      { id: "ak-31", t: "Par. 3.1", waar: "AK-boek H3, par. 3.1" },
      { id: "ak-32", t: "Par. 3.2", waar: "AK-boek H3, par. 3.2" },
      { id: "ak-33", t: "Par. 3.3 Frankrijk: energie in het landschap", waar: "AK-boek H3, par. 3.3" },
      { id: "ak-34", t: "Par. 3.4 Nederland en Frankrijk: energie in de toekomst", waar: "AK-boek H3, par. 3.4" },
      { id: "ak-begr", t: "Begrippen H3", waar: "AK-boek blz. 99" },
      { id: "ak-ppt", t: "Powerpoint en filmpjes", waar: "itslearning > AK > Planner > week 49 (powerpoint) en Content > 'Periode B H3 Bronnen van energie' (filmpjes)" },
      { id: "ak-oef", t: "Oefentoetsen H3", waar: "Digitale AK-boek, H3: oefentoetsen" },
      { id: "ak-exam", t: "Examentraining", waar: "AK-boek blz. 100 t/m 103" },
    ],
    tips: ["H4 Brazilië hoort niet bij dit proefwerk."],
  },
  {
    id: "en",
    naam: "Engels",
    kort: "EN",
    kleur: "#ec4899",
    status: "onbekend",
    toets: "Mondeling. De datum komt in Magister",
    bron: "Toetsrooster",
    leerstof: [
      { id: "en-datum", t: "Datum van het mondeling opgezocht", waar: "Magister" },
      { id: "en-vraag", t: "Gevraagd waar het mondeling over gaat", waar: "Docent Engels" },
    ],
    tips: [],
  },
];

const ALGEMEEN = { id: "alg", naam: "Algemeen", kort: "ALG", kleur: "#94a3b8" };

/*
  Planning: alleen leerwerk. d = datum, min = minuten, waar = waar je het vindt.
  Geen leerwerk op donderdag en zaterdag (voor de toetsweek). Eerste kerstvakantieweek en Nieuwjaarsdag vrij.
  In de toetsweek zet de app zelf een laatste herhaling op de dag voor elke toets.
  Bestaande id's zijn bewaard, zodat vinkjes blijven staan.
*/
const TAKEN = [
  // week 50
  { id: "p001", d: "2026-12-07", vak: "du", t: "Woordjes hoofdstuk 2, ronde 1", info: "Doorlezen en jezelf overhoren.", waar: "Duitsboek blz. 90 t/m 92", min: 15 },
  { id: "p005", d: "2026-12-09", vak: "du", t: "Woordjes hoofdstuk 2, ronde 2", info: "Alleen de woordjes die je nog niet kende.", waar: "Duitsboek blz. 90 t/m 92", min: 10 },
  { id: "p006", d: "2026-12-09", vak: "ak", t: "De brug 1, 2 en 3 doorlezen", info: "", waar: "Digitale AK-boek, H3: De brug 1 t/m 3", min: 15 },
  { id: "p008", d: "2026-12-11", vak: "du", t: "Woordjes hoofdstuk 2, ronde 3", info: "Beide kanten op overhoren.", waar: "Duitsboek blz. 90 t/m 92", min: 10 },
  { id: "q001", d: "2026-12-11", vak: "wi", t: "H1 Procenten: uitleg les 1 t/m 4", info: "Lees de uitleg en voorbeelden. Schrijf op wat je niet snapt.", waar: "WI-boek H1 (bij opgave 2 t/m 50)", min: 15 },
  { id: "q002", d: "2026-12-11", vak: "en", t: "Mondeling: datum en onderwerp navragen", info: "Kijk in Magister en vraag de docent waar het over gaat.", waar: "Magister en docent Engels", min: 5 },
  { id: "p009", d: "2026-12-13", vak: "ec", t: "Par. 3.1 leren", info: "Theorie lezen en de begrippen leren.", waar: "EC-boek par. 3.1 (opdrachten vanaf blz. 74)", min: 20 },
  { id: "p010", d: "2026-12-13", vak: "ak", t: "Begrippen H3, eerste helft", info: "", waar: "AK-boek blz. 99", min: 10 },

  // week 51
  { id: "q003", d: "2026-12-14", vak: "wi", t: "H1 Procenten: uitleg les 5 t/m 8", info: "Lees de uitleg en voorbeelden.", waar: "WI-boek H1 (bij opgave 52 t/m 125)", min: 20 },
  { id: "p012", d: "2026-12-14", vak: "du", t: "Grammatica hoofdstuk 2", info: "Schrijf de regels op een kaartje.", waar: "Duitsboek blz. 90 t/m 92", min: 15 },
  { id: "p013", d: "2026-12-15", vak: "ec", t: "Par. 3.2 leren", info: "", waar: "EC-boek par. 3.2 (opdrachten vanaf blz. 78)", min: 20 },
  { id: "p014", d: "2026-12-15", vak: "ak", t: "Par. 3.1 leren", info: "Lees de tekst en maak een korte samenvatting.", waar: "AK-boek H3, par. 3.1", min: 20 },
  { id: "q004", d: "2026-12-16", vak: "te", t: "Begrippen: verschijningsvorm en voorstelling", info: "", waar: "Begrippenlijst tekenen", min: 15 },
  { id: "p016", d: "2026-12-16", vak: "du", t: "Woordjes hoofdstuk 3, ronde 1", info: "", waar: "Duitsboek blz. 130 t/m 132", min: 15 },
  { id: "p017", d: "2026-12-18", vak: "ak", t: "Par. 3.2 leren", info: "Lees de tekst en maak een korte samenvatting.", waar: "AK-boek H3, par. 3.2", min: 20 },
  { id: "q005", d: "2026-12-18", vak: "te", t: "Begrippen: vormgeving", info: "Licht, kleur, ruimte, vorm en compositie.", waar: "Begrippenlijst tekenen", min: 15 },

  // kerstvakantie, tweede week
  { id: "p020", d: "2026-12-28", vak: "ec", t: "Par. 3.3 leren", info: "", waar: "EC-boek par. 3.3 (opdrachten vanaf blz. 82)", min: 25 },
  { id: "q006", d: "2026-12-28", vak: "wi", t: "H1 diagnostische toets", info: "Als oefenproefwerk, met de klok erbij. Fout? Lees die uitleg nog eens.", waar: "WI-boek H1: diagnostische toets, opgave 1 t/m 19", min: 40 },
  { id: "p022", d: "2026-12-28", vak: "du", t: "Woordjes hoofdstuk 3, ronde 2", info: "", waar: "Duitsboek blz. 130 t/m 132", min: 10 },
  { id: "q007", d: "2026-12-29", vak: "wi", t: "H3 Formules en grafieken: uitleg les 1 t/m 3", info: "Lees de uitleg en voorbeelden.", waar: "WI-boek H3 (bij opgave 2 t/m 47)", min: 25 },
  { id: "p024", d: "2026-12-29", vak: "ak", t: "Par. 3.3 leren", info: "", waar: "AK-boek H3, par. 3.3", min: 25 },
  { id: "q008", d: "2026-12-29", vak: "ma", t: "Actualiteit: één nieuwsbericht over criminaliteit", info: "Lees het en vertel het in drie zinnen na.", waar: "NOS Jeugdjournaal of nos.nl", min: 10 },
  { id: "p025", d: "2026-12-30", vak: "ec", t: "Par. 3.4 leren", info: "", waar: "EC-boek par. 3.4 (opdrachten vanaf blz. 86)", min: 25 },
  { id: "q009", d: "2026-12-30", vak: "wi", t: "H3 Formules en grafieken: uitleg les 4 en 5", info: "Lees de uitleg en voorbeelden.", waar: "WI-boek H3 (bij opgave 49 t/m 74)", min: 20 },
  { id: "q010", d: "2027-01-03", vak: "wi", t: "H3 diagnostische toets", info: "Als oefenproefwerk, met de klok erbij.", waar: "WI-boek H3: diagnostische toets, opgave 1 t/m 9", min: 25 },
  { id: "p029", d: "2027-01-03", vak: "du", t: "Grammatica hoofdstuk 3", info: "Schrijf de regels op een kaartje.", waar: "Duitsboek blz. 130 t/m 132", min: 15 },
  { id: "q011", d: "2027-01-03", vak: "ma", t: "5.1 Wat is criminaliteit?", info: "", waar: "Lesboek H5; werkboek blz. 166-168", min: 20 },

  // week 1
  { id: "p030", d: "2027-01-04", vak: "ec", t: "Par. 4.1 en 4.2 leren", info: "", waar: "EC-boek par. 4.1 en 4.2 (opdrachten vanaf blz. 106 en 110)", min: 40 },
  { id: "p031", d: "2027-01-04", vak: "ne", t: "Opbouw en vorm van de zakelijke brief", info: "Aanhef, opbouw, afsluiting, adressen en datum.", waar: "itslearning > NE > Planner > Periode B > 'Werkboek schrijfopdrachten'", min: 20 },
  { id: "p032", d: "2027-01-04", vak: "du", t: "Woordjes hoofdstuk 2 en 3, ronde 4", info: "Alles door elkaar.", waar: "Duitsboek blz. 90-92 en 130-132", min: 15 },
  { id: "q012", d: "2027-01-05", vak: "wi", t: "Tussentoetsen H1 en H3 terugkijken", info: "Doe de opgaven die fout gingen opnieuw.", waar: "Je gemaakte tussentoetsen H1 en H3", min: 25 },
  { id: "q013", d: "2027-01-05", vak: "ma", t: "5.2 Oorzaken van criminaliteit", info: "", waar: "Lesboek H5; werkboek blz. 169-171", min: 20 },
  { id: "q014", d: "2027-01-05", vak: "te", t: "Alle begrippen overhoren", info: "Laat iemand je overhoren.", waar: "Begrippenlijst tekenen", min: 15 },
  { id: "p036", d: "2027-01-06", vak: "ec", t: "Par. 4.3 en 4.4 leren", info: "", waar: "EC-boek par. 4.3 en 4.4 (opdrachten vanaf blz. 114 en 118)", min: 40 },
  { id: "p040", d: "2027-01-06", vak: "ne", t: "Eén oefenbrief schrijven en nakijken", info: "Dit is je oefenproefwerk.", waar: "Nakijken met het werkboek schrijfopdrachten", min: 30 },
  { id: "q015", d: "2027-01-08", vak: "ma", t: "5.3 en 5.4", info: "", waar: "Lesboek H5; werkboek blz. 173-178", min: 35 },
  { id: "p051", d: "2027-01-08", vak: "ec", t: "H3 en H4 herhalen: begrippen en berekeningen", info: "", waar: "EC-boek H3 en H4", min: 30 },
  { id: "p043", d: "2027-01-08", vak: "du", t: "Woordjes en grammatica overhoren", info: "Laat iemand je overhoren.", waar: "Duitsboek blz. 90-92 en 130-132", min: 15 },
  { id: "q016", d: "2027-01-10", vak: "ma", t: "5.5, 5.6 en de samenvatting", info: "Samenvatting en begrippenlijst invullen en leren.", waar: "Lesboek H5; werkboek blz. 180-191", min: 45 },
  { id: "q017", d: "2027-01-11", vak: "wi", t: "H1 en H3: wat je eerder fout had", info: "Alleen de opgaven die fout gingen.", waar: "WI-boek H1 en H3", min: 30 },
  { id: "q018", d: "2027-01-10", vak: "ma", t: "Actualiteit: één nieuwsbericht over criminaliteit", info: "Lees het en vertel het in drie zinnen na.", waar: "NOS Jeugdjournaal of nos.nl", min: 10 },
  { id: "p052", d: "2027-01-11", vak: "alg", t: "Tas inpakken voor de toetsweek", info: "Pen, potlood, geodriehoek, rekenmachine.", waar: "", min: 10 },

  // toetsweek: na de toetsen van vrijdag en in het weekend nog aardrijkskunde en maatschappijleer
  { id: "q020", d: "2027-01-15", vak: "ak", t: "Par. 3.4 leren", info: "", waar: "AK-boek H3, par. 3.4", min: 25 },
  { id: "q021", d: "2027-01-15", vak: "ak", t: "Powerpoint en filmpjes", info: "", waar: "itslearning > AK > Planner > week 49 en Content > 'Periode B H3 Bronnen van energie'", min: 30 },
  { id: "q022", d: "2027-01-17", vak: "ak", t: "Oefentoetsen H3", info: "", waar: "Digitale AK-boek, H3: oefentoetsen", min: 30 },
  { id: "q023", d: "2027-01-17", vak: "ma", t: "Actualiteit: nieuws van deze week", info: "Lees één bericht over criminaliteit.", waar: "NOS Jeugdjournaal of nos.nl", min: 10 },
  { id: "q024", d: "2027-01-18", vak: "ak", t: "Examentraining en alle begrippen", info: "", waar: "AK-boek blz. 100 t/m 103 en blz. 99", min: 30 },
];
