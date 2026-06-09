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
    if (!response.ok) throw new Error('Pokémon not found');
    const pokemon = await response.json();

    document.title = `${capitalize(pokemon.name)} — Pokédex`;

    loading.classList.add('hidden');
    details.classList.remove('hidden');
    renderDetails(pokemon);

  } catch (err) {
    loading.classList.add('hidden');
    error.classList.remove('hidden');
    console.error('Error loading details:', err);
  }
}

function renderDetails(pokemon) {
  const container = document.getElementById('details');

  const id = String(pokemon.id).padStart(3, '0');
  const imgSrc = pokemon.sprites.other['official-artwork'].front_default
    || pokemon.sprites.front_default;

  const types = pokemon.types.map(t =>
    `<span class="type-badge type-${t.type.name}">${t.type.name}</span>`
  ).join('');

  const heightM = (pokemon.height / 10).toFixed(1);
  const weightKg = (pokemon.weight / 10).toFixed(1);

  const statsHTML = pokemon.stats.map(s => {
    const pct = Math.min(100, Math.round((s.base_stat / 255) * 100));
    return `
      <div class="stat-row">
        <span class="stat-name">${s.stat.name.replace('-', ' ')}</span>
        <span class="stat-val">${s.base_stat}</span>
        <div class="stat-bar-bg">
          <div class="stat-bar-fill" style="width: ${pct}%"></div>
        </div>
      </div>`;
  }).join('');

  const abilitiesHTML = pokemon.abilities.map(a =>
    `<span class="ability-tag">${a.ability.name.replace('-', ' ')}${a.is_hidden ? ' <em>(hidden)</em>' : ''}</span>`
  ).join('');

  const movesHTML = pokemon.moves.slice(0, 20).map(m =>
    `<span class="move-tag">${m.move.name.replace('-', ' ')}</span>`
  ).join('');

  container.innerHTML = `
    <div class="details-hero">
      <img class="details-img" src="${imgSrc}" alt="${pokemon.name}" />
      <div class="details-info">
        <p class="details-id">#${id}</p>
        <h2 class="details-name">${pokemon.name}</h2>
        <div class="details-types">${types}</div>
        <div class="details-meta">
          <div class="meta-item">
            <span class="meta-label">Height</span>
            <span class="meta-value">${heightM} m</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Weight</span>
            <span class="meta-value">${weightKg} kg</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Base XP</span>
            <span class="meta-value">${pokemon.base_experience ?? '—'}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="details-section">
      <p class="section-title">Base Stats</p>
      ${statsHTML}
    </div>

    <div class="details-section">
      <p class="section-title">Abilities</p>
      <div class="abilities-list">${abilitiesHTML}</div>
    </div>

    <div class="details-section">
      <p class="section-title">Moves (first 20)</p>
      <div class="moves-grid">${movesHTML}</div>
    </div>
  `;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

loadDetails();