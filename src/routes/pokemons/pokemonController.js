const {Pokemon,Tipos}=require("../../db");
const {getPokemonsApi,getPokemonByIdApi}=require("../../utils/apiExterna");




const getAllPokemones = async()=>{
    const bdd = await Pokemon.findAll();
    const api = await getPokemonsApi();
    return [...bdd,...api];
    

    
};
const ordenPokemones = async(order)=>{
    const allPokemons = await getAllPokemones()
    if(order==="asc"){
        return allPokemons.sort((a, b) => a.name.localeCompare(b.name));
    }else if (order ==="dsc"){
        return allPokemons.sort((a, b) => b.name.localeCompare(a.name));
    }
    return allPokemons
}
const getByIdPokemonBdd = async (id, source) => {
    // Si el source es api, llamamos a la función que trae uno solo por ID
    if (source === "api") {
        return await getPokemonByIdApi(id);
    } else {
        // Si no, lo busca en tu base de datos (PostgreSQL/Sequelize)
        return await Pokemon.findByPk(id);
    }
};
const namePokemon= async (name)=>{
    //return await Pokemon.findAll({where:{Nombre:name}})
   const arrayPokemons = await getAllPokemones();

    // 2. Filtramos comparando el nombre recibido
    const filterName = arrayPokemons.filter((pokemon) => 
        pokemon.name.toLowerCase().includes(name.toLowerCase())
    );

    // 3. Si no hay coincidencias, lanzamos un error o devolvemos un mensaje
    if (filterName.length === 0) {
        throw new Error(`No se encontró ningún Pokémon con el nombre: ${name}`);
    }

    return filterName;
    
}
const postPokemonController=async({name,image,health,attack,defense,speed,height,weight})=>{
    
    if(!name || !image || !health || !attack || !defense){
        throw Error("Faltan datos obligatorios");
    }
    const pokemon = await Pokemon.create({
        name,image,health,attack,defense,speed,height,weight
     });
     
     return pokemon;

}
const putPokemonController=async({id,name,image,health,attack,defense,speed,height,weight})=>{
    const pokemon = await Pokemon.findByPk(id);
    if(!pokemon){
        throw Error("el id no existe");
    }
    
    let updatePokemon = await Pokemon.update({
        name,image,health,attack,defense,speed,height,weight
    });
    return updatePokemon;
}
const deletePokemonController=async(id)=>{
    const deletePokemon=await Pokemon.findByPk(id);
    const aux={...deletePokemon};
    await deletePokemon.destroy()
    return aux;
}


module.exports={
    getAllPokemones,
    namePokemon,
    getByIdPokemonBdd,
    postPokemonController,
    putPokemonController,
    deletePokemonController,
    ordenPokemones
}