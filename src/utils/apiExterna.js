const axios = require('axios'); 

const getPokemonsApi = async () => {
  try {
    const url = 'https://pokeapi.co/api/v2/pokemon?limit=10';
    const response = await axios.get(url);
    
    const pokemonPromises = response.data.results.map(p => axios.get(p.url));
    const allResponses = await Promise.all(pokemonPromises);

    const simplifiedPokemons = allResponses.map(res => {
      const p = res.data;

      // Extraemos las stats buscando por el nombre exacto que devuelve la API
      const hp = p.stats.find(s => s.stat.name === 'hp')?.base_stat;
      const attack = p.stats.find(s => s.stat.name === 'attack')?.base_stat;
      const defense = p.stats.find(s => s.stat.name === 'defense')?.base_stat;
      const speed = p.stats.find(s => s.stat.name === 'speed')?.base_stat;

      return {
        id: p.id,
        name: p.name,
        image: p.sprites.other['official-artwork'].front_default,
        health: hp,
        attack: attack,
        defense: defense,
        speed: speed,
        height: p.height,
        weight: p.weight
      };
    });

    return simplifiedPokemons;

  } catch (error) {
    console.error("Error al obtener los pokemons:", error.message);
  }
};

// Ejemplo de ejecución
//getPokemonsApi().then(data => console.log(data));




const getPokemonByIdApi = async (id) => {
    try {
        const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const p = res.data;

        // Retornamos el objeto con la misma estructura que pide tu proyecto
        return {
            id: p.id,
            name: p.name,
            image: p.sprites.other['official-artwork'].front_default,
            health: p.stats.find(s => s.stat.name === 'hp')?.base_stat,
            attack: p.stats.find(s => s.stat.name === 'attack')?.base_stat,
            defense: p.stats.find(s => s.stat.name === 'defense')?.base_stat,
            speed: p.stats.find(s => s.stat.name === 'speed')?.base_stat,
            height: p.height,
            weight: p.weight
        };
    } catch (error) {
        throw new Error(`No se encontró el Pokémon con ID: ${id}`);
    }
};
const getTypesPokemons = async ()=>{

  try {
    const url=`https://pokeapi.co/api/v2/type`;
  const response = await axios.get(url);
  
 


  const simplificadeType = response.data.results.map(type=>type.name);
  return simplificadeType;
  } catch (error) {
    console.log("error al obtener los tipos",error.message);
  }

  

}


module.exports={getPokemonsApi,getPokemonByIdApi,getTypesPokemons};