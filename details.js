const API_BASE = 'https://pokeapi.co/api/v2';

async function loadDetails() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('name');

  const loading = document.getElementById('loading');
  const error = document.getElementById('error');
  const details = document.getElementById('details');

  if (!name) {
    loading.classList.add('hidden');
    error.classList.remove('hidden');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/pokemon/${name}`);
    if (!response.ok) throw new Error('Not found');
    const pokemon = await response.json();

    document.title = pokemon.name;

    loading.classList.add('hidden');
    details.classList.remove('hidden');
    renderDetails(pokemon);

  } catch (err) {
    loading.classList.add('hidden');
    error.classList.remove('hidden');
  }
}

function renderDetails(pokemon) {
  const container = document.getElementById('details');

  const id = String(pokemon.id).padStart(3, '0');
  const img = pokemon.sprites.other['official-artwork'].front_default
    || pokemon.sprites.front_default;

  const height = (pokemon.height / 10).toFixed(1);
  const weight = (pokemon.weight / 10).toFixed(1);

  container.innerHTML = `
    <div class="details-hero">
      <img src="${img}" alt="${pokemon.name}" />
      <div>
        <p class="details-id">#${id}</p>
        <h2 class="details-name">${pokemon.name}</h2>
        <p class="details-hw">Height: <strong>${height} m</strong> &nbsp; Weight: <strong>${weight} kg</strong></p>
      </div>
    </div>
  `;
}

loadDetails();
