const {Router}=require("express");
const {getAllPokemonsHandler,getPokemonHandler,postPokemonHandler,putPokemonHandler,deletePokemon}=require("./pokemonHandler");


const pokemonRouter = Router();
pokemonRouter.get("/",getAllPokemonsHandler);
pokemonRouter.post("/postPokemon",postPokemonHandler);
pokemonRouter.put("/putPokemon/:id",putPokemonHandler);
pokemonRouter.delete("/deletePokemon/:id",deletePokemon);
pokemonRouter.get("/:id",getPokemonHandler);



module.exports=pokemonRouter;