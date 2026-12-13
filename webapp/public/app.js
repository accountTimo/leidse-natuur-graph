const form = document.querySelector('#zoekformulier');
const results = document.querySelector('#resultaten');
const status = document.querySelector('#status');
async function loadPlants() {
  status.textContent = 'Gegevens worden geladen…'; results.replaceChildren();
  try {
    const response = await fetch('/api/planten?' + new URLSearchParams({ zoek: document.querySelector('#zoek').value }));
    const data = await response.json();
    if (!response.ok) throw new Error(data.fout);
    status.textContent = data.length ? `${data.length} plant(en) gevonden.` : 'Geen planten gevonden.';
    for (const plant of data) {
      const li = document.createElement('li'); const title = document.createElement('strong'); const location = document.createElement('span');
      title.textContent = plant.naam; location.textContent = `${plant.latijn} · Locatie: ${plant.locatie}`; li.append(title, location); results.append(li);
    }
  } catch (error) { status.textContent = error.message || 'Er ging iets mis.'; }
}
form.addEventListener('submit', event => { event.preventDefault(); loadPlants(); });
loadPlants();

