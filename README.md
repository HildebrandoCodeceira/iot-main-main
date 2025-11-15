# Gerenciamento de Usuários (Frontend + Node.js Backend)

## Estrutura
```
gerenciamento_usuarios_node/
├── backend/
│   ├── server.js
│   ├── routes/
│   │   └── users.js
│   └── data/
│       └── users.json
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── assets/
│       └── logo-silo.jpeg (opcional)
├── package.json
└── README.md
```

## Como rodar

1. Instale dependências:
```bash
npm install
```

2. Inicie o servidor (modo desenvolvimento com nodemon):
```bash
npm run dev
```

3. Abra `frontend/index.html` no navegador (ou sirva via um servidor estático).
   - A API do backend roda em `http://localhost:3000/users`.
   - Se abrir `index.html` pelo filesystem (file://), o frontend fará requisições para `http://localhost:3000` normalmente.

Observação: para que a imagem `assets/logo-silo.jpeg` apareça, coloque um arquivo de imagem com esse nome em `frontend/assets`.
