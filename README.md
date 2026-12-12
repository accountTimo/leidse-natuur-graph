# Leidse Natuur Graph

Een webapplicatie die planten uit de Hortus botanicus Leiden combineert met open data uit Wikidata en GBIF. De data staat als RDF in Blazegraph en wordt bevraagd met SPARQL. Project voor de module Incredible Data Sharing (KEDASH), Hogeschool Leiden, 2026-2027.

Projectgroep: Liou Hu, Mathijs Balk, Sebas Tillema, Timo Nagel.

## Mappen

| Map | Inhoud |
| --- | --- |
| `data/` | Ontologie en plantdata in Turtle (`.ttl`) |
| `queries/` | Voorbeeldqueries in SPARQL (`.rq`) |
| `scripts/` | Script om de data in Blazegraph te laden |
| `webapp/` | De webapplicatie |
| `docs/` | Technische documentatie |

## Opstarten

Je hebt [Docker Desktop](https://www.docker.com/products/docker-desktop/) en [Git](https://git-scm.com/) nodig.

```bash
git clone <url-van-deze-repo>
cd leidse-natuur-graph
docker compose up -d
```

Wacht ongeveer 20 seconden tot Blazegraph is opgestart en laad dan de data:

- Windows: `powershell -ExecutionPolicy Bypass -File scripts\laad-data.ps1`
- Mac/Linux: `bash scripts/laad-data.sh`

Blazegraph staat daarna op http://localhost:9999/bigdata/ en het SPARQL-endpoint op:

```
http://localhost:9999/bigdata/namespace/leidsenatuur/sparql
```

Heb je data aangepast of nieuwe data opgehaald met `git pull`? Draai het laadscript opnieuw. Het script leegt de namespace eerst, zodat je altijd precies de versie uit de repo hebt.

> Draait er al een andere Blazegraph op poort 9999 (bijvoorbeeld uit de lessen)? Stop die eerst met `docker stop <naam>`.

## Afspraken voor de data

- URI's beginnen met `https://w3id.org/leidse-natuur-graph/` (geen example.org).
- Klassen en eigenschappen staan in `data/ontologie.ttl` onder de prefix `lng:`.
- Planten en andere dingen krijgen een URI onder `https://w3id.org/leidse-natuur-graph/id/`.
- Geen blank nodes.
- Soorten worden met `owl:sameAs` aan Wikidata gekoppeld.

## Licentie

De data in `data/` valt onder [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
