# Wikidata-gegevens van de 5 planten (sprint 1)

Taiga #4 en #5, rubric 3 (bestaand SPARQL-endpoint) en 4 (dataverrijking). Opgezocht op 14 december 2026 via https://query.wikidata.org/ met `queries/wikidata-5-planten.rq`.

## Resultaat

| Soort | Wikidata | Familie | IUCN-status (P141) | Foto (P18) |
| --- | --- | --- | --- | --- |
| Ginkgo biloba | [Q43284](https://www.wikidata.org/wiki/Q43284) | Ginkgoaceae | bedreigd (endangered, Q96377276) | 2 foto's, eerste: `GINKGOBAUM-2.jpg` |
| Victoria amazonica | [Q162070](https://www.wikidata.org/wiki/Q162070) | Nymphaeaceae | **geen status in Wikidata** | `Victoria amazonica edit 1.jpg` |
| Amorphophallus titanum | [Q431224](https://www.wikidata.org/wiki/Q431224) | Araceae | bedreigd (endangered, Q96377276) | `Arum titan au jardin botanique de Nancy, floraison 2025.jpg` |
| Laburnum anagyroides | [Q147939](https://www.wikidata.org/wiki/Q147939) | Fabaceae | niet bedreigd (least concern, Q211005) | `Laburnum anagyroides ENBLA03.jpg` |
| Quercus robur | [Q165145](https://www.wikidata.org/wiki/Q165145) | Fagaceae | niet bedreigd (least concern, Q211005) | `Paprastasis azuolas.JPG` |

Ook gecontroleerd: Hortus botanicus Leiden is [Q2468128](https://www.wikidata.org/wiki/Q2468128). Alle Q-ID's in `data/planten.ttl` kloppen.

Foto's zijn bereikbaar via `http://commons.wikimedia.org/wiki/Special:FilePath/<bestandsnaam>`.

## Wat dit betekent voor de rest van het project

- **Victoria amazonica heeft geen P141.** Queries moeten de status daarom in `OPTIONAL` zetten, anders valt de plant weg. In de webapp tonen we dan "onbekend".
- **De ginkgo heeft twee foto's.** Zonder `SAMPLE` of `GROUP BY` krijg je die plant twee keer in de resultaten.
- **Familie staat niet direct bij de soort.** Je moet via P171 (moedertaxon) omhoog lopen tot een item met rang familie (P105 = Q35409). Bij de goudenregen zit de familie meer dan 4 stappen hoger (via de tribus), daarom gebruiken we `wdt:P171+`. Gebruik `SELECT DISTINCT`, anders krijg je honderden dubbele rijen omdat er meerdere paden naar boven zijn.
- **Voor de Jena-regels (sprint 2):** reken op de status-IRI (zoals `wd:Q96377276`), niet op het Nederlandse label. Het label voor least concern is in Wikidata "niet bedreigde soort", en daar zit het woord "bedreigde" ook in.

## Federated query (Taiga #5)

`queries/planten-wikidata.rq` combineert onze eigen plantdata in Blazegraph met Wikidata via `SERVICE <https://query.wikidata.org/sparql>`. Het resultaat is één rij per plant met naam, locatie, foto, familie en IUCN-status.

Getest:
- Het lokale deel op Blazegraph 2.1.5 met `data/ontologie.ttl` en `data/planten.ttl` geeft alle 5 planten met hun Wikidata-ID.
- Het SERVICE-deel op query.wikidata.org met die 5 ID's geeft per soort foto, familie en status (zie de tabel).
- De volledige query wordt door Blazegraph zonder fouten geparsed.

Uitvoeren met curl:

```bash
curl -X POST http://localhost:9999/blazegraph/sparql \
  -H 'Accept: text/csv' \
  --data-urlencode query@queries/planten-wikidata.rq
```
