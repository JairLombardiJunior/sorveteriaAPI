const { Router } = require('express');

const { getTamanhos, addTamanho, updateTamanho, getTamanhoPorCodigo, deleteTamanho } = require('../controllers/tamanhoController');

const rotasTamanhos = new Router();

rotasTamanhos.route('/tamanho')
   .get(getTamanhos)
   .post(addTamanho)
   .put(updateTamanho)

rotasTamanhos.route('/tamanho/:codigo')
   .get(getTamanhoPorCodigo)
   .delete(deleteTamanho)

module.exports = { rotasTamanhos };