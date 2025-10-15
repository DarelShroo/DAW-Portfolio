const API_URL = 'https://pokeapi.co/api/v2/pokemon/';

// Obtener Pokémon
async function getPokemon(id) {
  try {
    const response = await fetch(`${API_URL}${id}`);
    if (!response.ok) {
      throw new Error('La respuesta no ha sido exitosa');
    }
    const data = await response.json();
    console.log(JSON.stringify(data, null, 2));
    return data;
  } catch (error) {
    console.error(`Error al obtener el Pokémon ${id}:`, error);
    return null;
  }
}

// Generar Card
function generateCard(pokemon) {
  const card = document.createElement('div');
  card.className = 'card_pokemon';
  card.classList.add('pokemon-card');

  const id = document.createElement('div');
  id.className = 'id_pokemon';
  id.innerText = `#${pokemon.id}`;

  const nombre = document.createElement('div');
  nombre.className = 'nombre_pokemon';
  nombre.innerText = pokemon.name;

  const tipo = document.createElement('div');
  tipo.className = 'tipo_pokemon';
  tipo.innerText = `Tipo: ${pokemon.types.map((t) => t.type.name).join(', ')}`;

  const altura = document.createElement('div');
  altura.className = 'altura_pokemon';
  altura.innerText = `Altura: ${pokemon.height}`;

  const peso = document.createElement('div');
  peso.className = 'peso_pokemon';
  peso.innerText = `Peso: ${pokemon.weight}`;

  const imagen = document.createElement('img');
  imagen.className = 'imagen_pokemon';
  imagen.src = pokemon.sprites.front_default;
  imagen.alt = pokemon.name;

  card.append(id, nombre, imagen, tipo, altura, peso);

  return card;
}

// Filtrar Pokémon por tipo
function filterTypePokemon(pokemons, type) {
  return pokemons.filter((pokemon) =>
    pokemon.types.some((t) => t.type.name === type)
  );
}

// Generar pokémons
async function generatePokemons(start, end) {
  const container = document.querySelector('.container-pokemon');

  for (let i = start; i < end; i++) {
    const pokemon = await getPokemon(i);
    if (pokemon) {
      // Solo agregamos si existe
      const card = generateCard(pokemon);
      container.appendChild(card);
    }
  }
}

// Buscar Pokémon
async function searchPokemon(query) {
  const container = document.querySelector('.container-pokemon');
  container.innerHTML = ''; // Limpiar contenedor
  const pokemon = await getPokemon(query);
  if (pokemon) {
    const card = generateCard(pokemon);
    container.appendChild(card);
  } else {
    container.innerText = 'Pokémon no encontrado';
  }
}

// Llamada inicial
document.addEventListener('DOMContentLoaded', () => {
  generatePokemons(1, 20);

  // Manejar búsqueda
  const form = document.getElementById('search-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = document.getElementById('input-search').value.trim();
    if (query) {
      searchPokemon(query);
    }
  });
});
