const API_BASE = 'https://pokeapi.co/api/v2';
const POKEMON_COUNT = 50;

async function loadPokemon() {
  const grid = document.getElementById('grid');
  const loading = document.getElementById('loading');
  const error = document.getElementById('error');

  loading.classList.remove('hidden');
  error.classList.add('hidden');
  grid.innerHTML = '';

  try {
    const response = await fetch(`${API_BASE}/pokemon?limit=${POKEMON_COUNT}&offset=0`);
    if (!response.ok) throw new Error('Failed to fetch Pokémon list');
    const data = await response.json();

    const detailPromises = data.results.map(p => fetch(p.url).then(r => r.json()));
    const pokemonList = await Promise.all(detailPromises);

    loading.classList.add('hidden');
    renderGrid(pokemonList);

  } catch (err) {
    loading.classList.add('hidden');
    error.classList.remove('hidden');
    console.error('Error loading Pokémon:', err);
  }
}

function renderGrid(pokemonList) {
  const grid = document.getElementById('grid');
  pokemonList.forEach(pokemon => {
    const card = createCard(pokemon);
    grid.appendChild(card);
  });
}

function createCard(pokemon) {
  const card = document.createElement('div');
  card.className = 'pokemon-card';

  const id = String(pokemon.id).padStart(3, '0');
  const imgSrc = pokemon.sprites.other['official-artwork'].front_default
    || pokemon.sprites.front_default;

  const types = pokemon.types.map(t =>
    `<span class="type-badge type-${t.type.name}">${t.type.name}</span>`
  ).join('');

  card.innerHTML = `
    <span class="card-id">#${id}</span>
    <img class="card-img" src="${imgSrc}" alt="${pokemon.name}" loading="lazy" />
    <span class="card-name">${pokemon.name}</span>
    <div class="type-badges">${types}</div>
    <a class="details-btn" href="details.html?name=${pokemon.name}">View Details</a>
  `;

  return card;
}

loadPokemon();