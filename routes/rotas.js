const { Router } = require('express');

const { rotasTamanhos } = require('./rotasTamanhos');
const { rotasSorvetes } = require('./rotasSorvetes');
const { rotasClientes } = require('./rotasClientes');

const rotas = new Router();

rotas.use(rotasTamanhos);
rotas.use(rotasSorvetes);
rotas.use(rotasClientes);

module.exports = rotas;