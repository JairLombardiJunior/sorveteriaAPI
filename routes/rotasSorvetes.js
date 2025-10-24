const { Router } = require('express');

const {  getSorvetes, addSorvete, updateSorvete, deleteSorvete, getSorvetePorCodigo } = require('../controllers/sorveteController');

const rotasSorvetes = new Router();

rotasSorvetes.route('/sorvete')
   .get(getSorvetes)
   .post(addSorvete)
   .put(updateSorvete)

rotasSorvetes.route('/sorvete/:codigo')
   .get(getSorvetePorCodigo)
   .delete(deleteSorvete)

module.exports = { rotasSorvetes };