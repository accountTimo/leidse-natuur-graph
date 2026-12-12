# Laadt alle .ttl-bestanden uit data/ in de Blazegraph-namespace 'leidsenatuur'.
# Gebruik (vanuit de hoofdmap van de repo):  powershell -ExecutionPolicy Bypass -File scripts\laad-data.ps1

$base = "http://localhost:9999/bigdata"
$ns   = "leidsenatuur"
$data = Join-Path $PSScriptRoot "..\data"

# Namespace aanmaken (geeft een melding als hij al bestaat, dat is prima)
$props = @"
com.bigdata.rdf.sail.namespace=$ns
com.bigdata.rdf.store.AbstractTripleStore.quads=false
com.bigdata.rdf.store.AbstractTripleStore.textIndex=true
com.bigdata.rdf.sail.truthMaintenance=false
"@
try {
  Invoke-WebRequest -UseBasicParsing -Method Post -Uri "$base/namespace" -ContentType "text/plain" -Body $props | Out-Null
  Write-Host "Namespace '$ns' aangemaakt."
} catch {
  Write-Host "Namespace '$ns' bestaat al (of Blazegraph draait niet: start eerst 'docker compose up -d')."
}

# Oude data weghalen, zodat je altijd de versie uit de repo hebt
Invoke-WebRequest -UseBasicParsing -Method Post -Uri "$base/namespace/$ns/sparql" -Body @{ update = "CLEAR ALL" } | Out-Null

foreach ($f in Get-ChildItem $data -Filter *.ttl) {
  $bytes = [IO.File]::ReadAllBytes($f.FullName)
  Invoke-WebRequest -UseBasicParsing -Method Post -Uri "$base/namespace/$ns/sparql" -ContentType "text/turtle;charset=UTF-8" -Body $bytes | Out-Null
  Write-Host "Geladen: $($f.Name)"
}

$r = Invoke-RestMethod -Method Post -Uri "$base/namespace/$ns/sparql" -Body @{ query = "SELECT (COUNT(*) AS ?n) WHERE { ?s ?p ?o }" } -Headers @{ Accept = "application/sparql-results+json" }
Write-Host "Klaar. Aantal triples: $($r.results.bindings[0].n.value)"
Write-Host "Endpoint: $base/namespace/$ns/sparql"
