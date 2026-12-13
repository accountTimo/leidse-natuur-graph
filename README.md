# Leidse Natuur Graph

Een webapplicatie die planten uit de Hortus botanicus Leiden combineert met open data uit Wikidata en GBIF. De data staat als RDF in Blazegraph en wordt bevraagd met SPARQL. Project voor de module Incredible Data Sharing (KEDASH), Hogeschool Leiden, 2026-2027.

Projectgroep: Liou Hu, Mathijs Balk, Sebas Tillema, Timo Nagel.

## Mappen

| Map | Inhoud |
| --- | --- |
| `data/` | Ontologie en plantdata in Turtle (`.ttl`) |
| `queries/` | Voorbeeldqueries in SPARQL (`.rq`) |
| `webapp/` | De webapplicatie |
| `dev/blazegraph/` | Dockerfile voor de lokale Blazegraph-omgeving |
| `docs/` | Technische documentatie |

```bash
git clone <url-van-deze-repo> // Eenmalig clonen, daarna, zolang je in de juiste map zit, docker compose uitvoeren.
cd leidse-natuur-graph
docker compose up --build
```

De website staat op http://localhost:3000. Blazegraph staat op http://localhost:9999/blazegraph/ en het lokale SPARQL-endpoint op:

```text
http://localhost:9999/blazegraph/sparql
```

## Afspraken voor de data

- URI's beginnen met `https://w3id.org/leidse-natuur-graph/` (geen example.org). De aanvraag voor de w3id-verwijzing loopt nog volgens de ontologie.
- Klassen en eigenschappen staan in `data/ontologie.ttl` onder de prefix `lng:`.
- Planten en andere dingen krijgen een URI onder `https://w3id.org/leidse-natuur-graph/id/`.
- Geen blank nodes.
- Soorten worden met `owl:sameAs` aan Wikidata gekoppeld.

## Licentie

De data in `data/` valt onder [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
