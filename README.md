# Toetsweek 2 planner

Mobielvriendelijke planner voor toetsweek 2 (3TL, schooljaar 2026-2027): dagplanning, afvinken, leerstof per vak en voortgang. Geen account, geen server: alles draait in de browser en de voortgang staat in `localStorage` op de telefoon zelf.

## Toetsweek

Dinsdag 12 januari t/m dinsdag 19 januari 2027. Lessen weer vanaf woensdag 20 januari. Kerstvakantie 19 december t/m 3 januari.

Het rooster (welke toets op welke dag) stond op 6 december 2026 nog niet op itslearning. Vul de data in bij **Vakken** zodra het bekend is; de app plant dan zelf een laatste herhaling op de dag ervoor.

## Wat er geleerd moet worden

Verzameld uit itslearning op 6 december 2026.

| Vak | Toets | Leerstof | Zekerheid |
|---|---|---|---|
| Aardrijkskunde | Proefwerk H3 Bronnen van energie | De brug 1-3, par. 3.1-3.4, begrippen blz. 99, powerpoint en filmpjes uit de planner, oefentoetsen digitaal boek, examentraining blz. 100-103 | bevestigd (planner week 02) |
| Duits | Leertoets K2 en K3 | K2 woordjes en grammatica blz. 90-92, K3 woordjes en grammatica blz. 130-132 | bevestigd (planning periode 2) |
| Economie | Toets H3 en H4 | Par. 3.1-3.4 en 4.1-4.4 met de opdrachten uit de planning | bevestigd (planning P2) |
| Nederlands | Toets schrijfvaardigheid | Zakelijke brief, werkboek schrijfvaardigheid | bevestigd (planner periode B) |
| Maatschappijleer | Eindtoets | H1 (1.1-1.4), H2 (2.2-2.4), H9 (9.1-9.6) | waarschijnlijk, geen datum vermeld |
| Wiskunde | Proefwerk H5 en H10 (goniometrie) | H5 opgaven 1-73 + diagnostische toets, H10 opgaven 2-72 + diagnostische toets | waarschijnlijk, geen datum vermeld |
| Engels | onbekend | Nog niets op itslearning | navragen |

Techniek, muziek, kunstvakken en LO: niets gevonden voor deze toetsweek.

## Deadlines vóór de toetsweek

| Wanneer | Wat |
|---|---|
| week 50 (7-11 dec) | Duits: toets luister- en leesvaardigheid |
| wo 16 dec, 23:59 | Economie: PO Economie in beeld inleveren |
| week 51 | Duits: Supergruppenbrief K3 |
| week 1 (4-8 jan) | Aardrijkskunde: PO Bronnen van energie inleveren; Duits: Supergruppenbrief K4 |
| onbekend | Maatschappijleer: PO criminaliteit |

## Aanpassen

- Planning en leerstof staan in `data.js`. Eén bestand, gewone tekst.
- Na een wijziging: verhoog `VERSION` in `sw.js`, anders kan een telefoon de oude versie uit de cache blijven tonen.
- Testen op een andere datum: open de app met `?vandaag=2027-01-12`.

## Lokaal draaien

```
python -m http.server 5178
```

Open daarna `http://localhost:5178`.

## Op de telefoon zetten

De app moet via https bereikbaar zijn. Bijvoorbeeld met Cloudflare Pages gekoppeld aan deze repo (geen build-stap, uitvoermap `/`). Open de link op de telefoon en kies "Toevoegen aan beginscherm". Houd de repo privé.
