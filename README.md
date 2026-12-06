# Toetsweek 2 planner

Mobielvriendelijke planner voor toetsweek 2 (3TL, schooljaar 2026-2027): dagplanning, afvinken, leerstof per vak en voortgang. Geen account, geen server: alles draait in de browser en de voortgang staat in `localStorage` op de telefoon zelf.

## Toetsweek

Dinsdag 12 januari t/m dinsdag 19 januari 2027. Lessen weer vanaf woensdag 20 januari. Kerstvakantie 19 december t/m 3 januari.

De planning begint op maandag 7 december met korte taken en wordt richting de toetsweek langer. Op donderdag en zaterdag staat er niets gepland.

Het rooster (welke toets op welke dag) stond op 6 december 2026 nog niet op itslearning. Vul de data in bij **Vakken** zodra het bekend is; de app plant dan zelf een laatste herhaling op de dag ervoor.

## Wat er geleerd moet worden

Verzameld uit itslearning op 6 december 2026. De app bevat alleen leerwerk voor de toetsweek: PO's en maakopdrachten staan er bewust niet in. Bij elke taak staat waar je het vindt.

| Vak | Toets | Leerstof en vindplaats |
|---|---|---|
| Aardrijkskunde | Proefwerk H3 Bronnen van energie | De brug 1-3 (digitale boek), par. 3.1-3.4 (AK-boek H3), begrippen blz. 99, examentraining blz. 100-103, powerpoint (planner week 49), filmpjes (Content, Periode B H3), oefentoetsen digitale boek |
| Duits | Leertoets K2 en K3 | Woordjes en grammatica K2 blz. 90-92, K3 blz. 130-132 |
| Economie | Toets H3 en H4 | Par. 3.1-3.4 en 4.1-4.4; opdrachten per paragraaf vanaf blz. 74, 78, 82, 86, 106, 110, 114, 118 |
| Maatschappijleer | Eindtoets | Lesboek + werkboek: 1.1 blz. 4-5, 1.2 blz. 6-7, 1.3 blz. 8-11, 1.4 blz. 12-13, H1 samenvatting en begrippen blz. 16-17; 2.2 blz. 20-21, 2.3 blz. 22-25, 2.4 blz. 26-27, H2 samenvatting en begrippen blz. 29-31; 9.1 blz. 166-168, 9.2 blz. 169-171, 9.3 blz. 173-174, 9.4 blz. 175-178, 9.5 blz. 180-182, 9.6 blz. 184-186, H9 samenvatting en begrippen blz. 188-191 |
| Nederlands | Toets schrijfvaardigheid | Zakelijke brief: werkboek schrijfopdrachten (planner periode B), één oefenbrief |
| Wiskunde | Proefwerk H5 en H10 (goniometrie) | Uitleg H5 en H10, diagnostische toets H5 (1-13) en H10 (1-14) als oefenproefwerk |
| Engels | onbekend | Navragen bij de docent |

Techniek, muziek, kunstvakken en LO: niets gevonden voor deze toetsweek.

## Aanpassen

- Planning en leerstof staan in `data.js`. Eén bestand, gewone tekst.
- Na een wijziging: verhoog `VERSION` in `sw.js`, anders kan een telefoon de oude versie uit de cache blijven tonen.
- Testen op een andere datum: open de app met `?vandaag=2027-01-12`.

## Lokaal draaien

```
python -m http.server 5178
```

Open daarna `http://localhost:5178`.

## Online

De app staat via GitHub Pages op https://berndmusic-svg.github.io/toetsweek-planner/. Open de link op de telefoon en kies "Toevoegen aan beginscherm". De repo is openbaar; er staan bewust geen namen in.
