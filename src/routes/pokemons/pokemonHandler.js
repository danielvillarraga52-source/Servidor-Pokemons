const {ordenPokemones,getByIdPokemonBdd,getAllPokemones,postPokemonController,namePokemon,putPokemonController,deletePokemonController}=require("./pokemonController")


const getAllPokemonsHandler = async(req,res)=>{
    const {name,order}=req.query;
    try {
        if(name) {
            const pokemonByName= await namePokemon(name);
            res.status(200).json(pokemonByName);
        }else if(order){
         const pokemonOrdenamiento = await ordenPokemones(order);
         res.status(200).json(pokemonOrdenamiento)   
        }else{
            const allPokemons = await getAllPokemones();
            res.status(200).json(allPokemons);
        }
        
    } catch (error) {
        res.status(400).json({error:error.message})
    }
    
    
};
const getPokemonHandler = async (req, res) => {
    const { id } = req.params;
    // Si no es un número, es de la BDD, si es número, es de la API
    const source = isNaN(id) ? "bdd" : "api"; 
    
    try {
        const onePokemon = await getByIdPokemonBdd(id, source);
        if (!onePokemon) return res.status(404).json({ error: "Pokémon no encontrado" });
        
        res.status(200).json(onePokemon);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}
const postPokemonHandler=async(req,res)=>{
    const {name,image,health,attack,defense,speed,height,weight}=req.body;
    //console.log(Nombre,Imagen,Vida,Ataque,Defensa,Velocidad,Altura,Peso)
    
    try {
        const createPokemon= await (postPokemonController({name,image,health,attack,defense,speed,height,weight})) 
        
        res.status(200).json(createPokemon);
        
    } catch (error) {
        res.status(400).json({error:error.message});
    }
}
const putPokemonHandler=async(req,res)=>{
    const {id}=req.params;
    const {name,image,health,attack,defense,speed,height,weight}=req.body;
    try {
        const updatePokemon =await putPokemonController({id,name,image,health,attack,defense,speed,height,weight});
        res.status(200).json(updatePokemon);
    } catch (error) {
        res.status(400).json({error:error.message});
    }
}
const deletePokemon=async(req,res)=>{
    const {id}=req.params;
    try {
        const pokemonDelete=await deletePokemonController(id);
        res.status(200).json(pokemonDelete);
    } catch (error) {
        res.status(400).json({error:error.message});
    }
}

module.exports={
    getAllPokemonsHandler,
    getPokemonHandler,
    postPokemonHandler,
    putPokemonHandler,
    deletePokemon
}

