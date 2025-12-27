const {Router}=require("express");
const getAllTiposHandler = require("./tipoHandler");

const tipoRouter=Router();

tipoRouter.get("/",getAllTiposHandler);


module.exports=tipoRouter;