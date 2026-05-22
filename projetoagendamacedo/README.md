# 📒 Agenda de Contatos

Aplicação web full-stack de agenda pessoal com autenticação de usuários. Cada usuário tem sua própria lista de contatos, isolada dos demais.

## 🚀 Tecnologias

- **Backend:** Node.js, Express.js
- **Banco de dados:** MongoDB + Mongoose
- **Autenticação:** express-session + bcryptjs
- **Segurança:** Helmet, CSRF (csurf)
- **Template Engine:** EJS
- **Frontend:** Bootstrap 5, Bootstrap Icons
- **Build:** Webpack + Babel

## ✨ Funcionalidades

- Cadastro e login de usuários com senha criptografada
- Sessão persistente com MongoDB
- Proteção CSRF em todos os formulários
- Cada usuário visualiza apenas seus próprios contatos
- Criar, editar e excluir contatos
- Mensagens de feedback (erros e sucesso) com flash messages
- Layout responsivo com Bootstrap 5

## 📦 Como rodar localmente

### Pré-requisitos
- Node.js (v14+)
- MongoDB rodando localmente ou Atlas

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/projetoagendamacedo.git
cd projetoagendamacedo

# Instale as dependências
npm install

# Configure o ambiente
cp .env.example .env
# Edite o .env com sua string de conexão MongoDB

# Compile o bundle do frontend
npm run dev

# Inicie o servidor
npm start
```

Acesse: [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura do Projeto

```
projetoagendamacedo/
├── frontend/           # JS e CSS do cliente (entrada do Webpack)
│   ├── main.js
│   └── assets/css/
├── public/             # Arquivos estáticos servidos pelo Express
│   └── assets/js/bundle.js
├── src/
│   ├── controllers/    # Lógica das rotas
│   ├── middlewares/    # Autenticação, CSRF, flash
│   ├── models/         # Schemas e lógica de negócio (Mongoose)
│   └── views/          # Templates EJS
├── routes.js
├── server.js
└── .env.example
```

## 🔐 Variáveis de Ambiente

| Variável | Descrição |
|---|---|
| `CONNECTIONSTRING` | URI de conexão do MongoDB |
