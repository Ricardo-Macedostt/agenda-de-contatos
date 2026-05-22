const express = require('express');
const route = express.Router();

const homeController = require('./src/controllers/homeController');
const loginController = require('./src/controllers/loginController');
const contatoController = require('./src/controllers/contatoController');

const { loginRequired } = require('./src/middlewares/middleware');



// Home (AGORA PROTEGIDA)
route.get('/', homeController.index);

// Login (página)
route.get('/login/index', loginController.index);

// Cadastro
route.post('/login/register', loginController.register);

// Login
route.post('/login/login', loginController.login);

// Login
route.get('/login/logout', loginController.logout);

//Rotas de contato
route.get('/contato/index', loginRequired, contatoController.index);
route.post('/contato/register', loginRequired, contatoController.register);
route.get('/contato/index/:id', loginRequired, contatoController.editIndex);
route.post('/contato/edit/:id', loginRequired, contatoController.edit);
route.get('/contato/delete/:id', loginRequired, contatoController.delete);

module.exports = route;