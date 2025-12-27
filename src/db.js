const  {Sequelize}=require("sequelize");
const PokemonsModel=require("./models/Pokemon");
const TipoModel=require("./models/Tipos");
require("dotenv").config();

const {DB_USER,DB_PASSWORD,DB_HOST,DB_PORT,DB_NAME}=process.env

//const sequelize = new Sequelize('postgres://user:pass@example.com:5432/dbname')
const sequelize = new Sequelize(`postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}`,
    {
    logging:false
});
PokemonsModel(sequelize)
TipoModel(sequelize)

const {Pokemon,Tipos}=sequelize.models;
Pokemon.belongsToMany(Tipos, { through: 'tipoPokemons' });
Tipos.belongsToMany(Pokemon, { through: 'tipoPokemons' });





module.exports={
    ...sequelize.models,
    conn:sequelize
}