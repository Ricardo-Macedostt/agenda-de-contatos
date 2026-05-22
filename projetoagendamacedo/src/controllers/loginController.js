const Login = require('../models/LoginModel');

// Página de login/cadastro
exports.index = (req, res) => {
  if(req.session.user) return res.render('login-logado');
  return res.render('login');
};

// 🔥 REGISTRO
exports.register = async function (req, res) {
  try {
    const login = new Login(req.body);
    await login.register();

    if (login.errors.length > 0) {
      req.flash('errors', login.errors);
      req.session.save(() => res.redirect('/login/index'));
      return;
    }

    req.flash('success', 'Usuário cadastrado com sucesso!');
    req.session.save(() => res.redirect('/login/index'));

  } catch (e) {
    console.log(e);
    return res.render('404');
  }
};

// 🔥 LOGIN
exports.login = async function (req, res) {
  try {
    const login = new Login(req.body);
    await login.login();

    if (login.errors.length > 0) {
      req.flash('errors', login.errors);
      req.session.save(() => res.redirect('/login/index'));
      return;
    }

  
    req.flash('success', 'Você entrou no sistema!');
    // ✅ salva usuário na sessão
    req.session.user = login.user;
    req.session.save(() => res.redirect('/'));

  } catch (e) {
    console.log(e);
    return res.render('404');
  }
};

exports.logout = function (req, res){
  req.session.destroy();
  res.redirect('/');
};