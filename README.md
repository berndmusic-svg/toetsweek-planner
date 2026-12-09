# Toetsweek 2 planner

Mobielvriendelijke planner voor toetsweek 2 (3TL, schooljaar 2026-2027): dagplanning, afvinken, leerstof per vak en voortgang. Geen account, geen server: alles draait in de browser en de voortgang staat in `localStorage` op de telefoon zelf.

## Toetsweek

Dinsdag 12 januari t/m dinsdag 19 januari 2027. Het papieren toetsrooster van school is leidend; de data staan al in de app.

| Dag | 09:00 | 11:00 |
|---|---|---|
| di 12 jan | | Nederlands: schrijfvaardigheid, zakelijke brief |
| wo 13 jan | Wiskunde: H1 + H3 | |
| do 14 jan | Tekenen: begrippenlijst 3 V's | |
| vr 15 jan | Economie: H3 + H4 | Duits: woordjes en grammatica H2 en H3 |
| ma 18 jan | Maatschappijleer: H5 Criminaliteit + Actualiteit | |
| di 19 jan | Aardrijkskunde: H3 Bronnen van energie | |

Engels: mondeling, rooster volgt in Magister.

## Wat er geleerd moet worden

Alleen leerwerk: PO's en maakopdrachten staan er bewust niet in. Bij elke taak staat waar je het vindt.

| Vak | Leerstof en vindplaats |
|---|---|
| Nederlands | Zakelijke brief: werkboek schrijfopdrachten (planner periode B), één oefenbrief |
| Wiskunde | H1 Procenten (les 1-8, opgave 2-125, diagnostische toets 1-19) en H3 Formules en grafieken (les 1-5, opgave 2-74, diagnostische toets 1-9), tussentoetsen terugkijken |
| Tekenen | Begrippenlijst: verschijningsvorm, voorstelling, vormgeving (licht, kleur, ruimte, vorm, compositie) |
| Economie | Par. 3.1-3.4 en 4.1-4.4; opdrachten per paragraaf vanaf blz. 74, 78, 82, 86, 106, 110, 114, 118 |
| Duits | Woordjes en grammatica H2 blz. 90-92, H3 blz. 130-132 |
| Maatschappijleer | H5 Criminaliteit: lesboek + werkboek blz. 166-191 (in het werkboek genummerd 9.1-9.6), samenvatting en begrippen blz. 188-191, actualiteit |
| Aardrijkskunde | De brug 1-3, par. 3.1-3.4, begrippen blz. 99, examentraining blz. 100-103, powerpoint en filmpjes, oefentoetsen digitale boek |

## Aanpassen

- Planning en leerstof staan in `data.js`. Eén bestand, gewone tekst.
- Na een wijziging: verhoog `VERSION` in `sw.js`, anders kan een telefoon de oude versie uit de cache blijven tonen.
- Testen op een andere datum: open de app met `?vandaag=2027-01-12`.
- Toetsdata staan per vak in `data.js` (`dag`, `tijd`). Wat Luuk zelf invult in de app gaat voor.

## Lokaal draaien

```
python -m http.server 5178
```

Open daarna `http://localhost:5178`.

## Online

De app staat via GitHub Pages op https://berndmusic-svg.github.io/toetsweek-planner/. Open de link op de telefoon en kies "Toevoegen aan beginscherm". De repo is openbaar; er staan bewust geen namen in.
