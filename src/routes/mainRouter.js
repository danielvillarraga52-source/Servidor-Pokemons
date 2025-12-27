const {Router}=require("express");
const pokemonRouter = require("../routes/pokemons/pokemonRouter");
const tipoRouter = require("../routes/tipos/tiposRouter");

const mainRouter = Router();

mainRouter.use("/pokemons",pokemonRouter);
mainRouter.use("/tipoPokemons",tipoRouter);




module.exports=mainRouter;