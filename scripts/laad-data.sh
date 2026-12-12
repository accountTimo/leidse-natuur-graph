#!/usr/bin/env bash
# Laadt alle .ttl-bestanden uit data/ in de Blazegraph-namespace 'leidsenatuur'.
# Gebruik (vanuit de hoofdmap van de repo):  bash scripts/laad-data.sh
set -e

BASE="http://localhost:9999/bigdata"
NS="leidsenatuur"
DIR="$(cd "$(dirname "$0")/../data" && pwd)"

curl -s -X POST "$BASE/namespace" -H "Content-Type: text/plain" --data-binary @- > /dev/null <<EOF || true
com.bigdata.rdf.sail.namespace=$NS
com.bigdata.rdf.store.AbstractTripleStore.quads=false
com.bigdata.rdf.store.AbstractTripleStore.textIndex=true
com.bigdata.rdf.sail.truthMaintenance=false
EOF

curl -s -X POST "$BASE/namespace/$NS/sparql" --data-urlencode "update=CLEAR ALL" > /dev/null

for f in "$DIR"/*.ttl; do
  curl -s -X POST "$BASE/namespace/$NS/sparql" -H "Content-Type: text/turtle;charset=UTF-8" --data-binary @"$f" > /dev/null
  echo "Geladen: $(basename "$f")"
done

echo "Klaar. Endpoint: $BASE/namespace/$NS/sparql"
