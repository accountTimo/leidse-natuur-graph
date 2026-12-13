const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '127.0.0.1';
const endpoint = process.env.SPARQL_ENDPOINT || 'http://127.0.0.1:9999/bigdata/sparql';
const files = { '/': ['index.html', 'text/html; charset=utf-8'], '/app.js': ['app.js', 'text/javascript; charset=utf-8'], '/style.css': ['style.css', 'text/css; charset=utf-8'] };
const query = `PREFIX lng: <https://w3id.org/leidse-natuur-graph/ontologie#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
SELECT ?naam ?latijn ?locatie WHERE {
  ?plant a lng:Plant; lng:isExemplaarVan ?soort; lng:staatOp ?plek .
  ?soort rdfs:label ?naam; lng:wetenschappelijkeNaam ?latijn .
  ?plek rdfs:label ?locatie .
  FILTER(langMatches(lang(?naam), 'nl') && langMatches(lang(?locatie), 'nl'))
} ORDER BY ?naam LIMIT 100`;

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method !== 'GET') { res.writeHead(405); return res.end(); }
  if (url.pathname === '/api/planten') {
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'application/sparql-results+json' }, body: new URLSearchParams({ query }), signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error('SPARQL endpoint unavailable');
      const data = await response.json();
      const search = (url.searchParams.get('zoek') || '').toLocaleLowerCase('nl');
      const plants = data.results.bindings.map(row => ({ naam: row.naam.value, latijn: row.latijn.value, locatie: row.locatie?.value || 'Onbekend' })).filter(row => (row.naam + " " + row.latijn).toLocaleLowerCase('nl').includes(search));
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify(plants));
    } catch (error) {
      console.error('Fout bij ophalen planten:', error.message);
      res.writeHead(503, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ fout: 'De plantgegevens zijn momenteel niet beschikbaar.' }));
    }
  }
  const file = files[url.pathname];
  if (!file) { res.writeHead(404); return res.end('Niet gevonden'); }
  try { const content = await fs.readFile(path.join(__dirname, 'public', file[0])); res.writeHead(200, { 'Content-Type': file[1] }); res.end(content); }
  catch { res.writeHead(500); res.end('Bestand niet beschikbaar'); }
}).listen(port, host, () => console.log(`Website luistert op ${host}:${port}`));



