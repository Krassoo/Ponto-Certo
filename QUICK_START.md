# 🚀 Guia Rápido de Inicialização

## Opção 1: Usando Script de Setup (Windows)

### PowerShell (Recomendado)
```powershell
.\setup.ps1
```

### CMD
```cmd
setup.bat
```

## Opção 2: Instalação Manual

### Passo 1: Backend
```bash
cd backend
npm install
npm run dev
```
✅ Backend rodará em `http://localhost:3000`

### Passo 2: Frontend (em outro terminal)
```bash
cd frontend
npm install
npm run dev
```
✅ Frontend rodará em `http://localhost:5173`

## 🧪 Testando a API

Abra seu navegador e visite:
- Frontend: http://localhost:5173
- API Health: http://localhost:3000/api/health
- Propriedades: http://localhost:3000/api/properties

## 📝 Estrutura de Pastas

```
├── frontend/
│   ├── src/
│   │   ├── components/       # Componentes React
│   │   ├── services/         # Cliente API (axios)
│   │   ├── types/            # Tipos TypeScript
│   │   ├── App.tsx           # App principal
│   │   └── main.tsx          # Entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── routes/           # API endpoints
│   │   │   ├── properties.ts
│   │   │   └── contact.ts
│   │   ├── data/             # Base de dados em memória
│   │   │   └── db.ts
│   │   ├── types/            # Interfaces TypeScript
│   │   │   └── index.ts
│   │   └── server.ts         # Server Express
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
│
├── README.md                 # Documentação completa
├── setup.bat / setup.ps1     # Scripts de instalação
└── .gitignore
```

## 🔧 Endpoints Disponíveis

### Propriedades
```
GET  /api/properties          # Lista todas
GET  /api/properties/:id      # Uma propriedade
```

### Contato
```
POST /api/contact             # Envia mensagem
```

### Health
```
GET  /api/health              # Status da API
```

## 💾 Dados de Teste

O backend vem com 5 propriedades pré-carregadas. Veja em `backend/src/data/db.ts`

## 🎨 Stack Utilizado

**Frontend:**
- ⚛️ React 18
- 📦 Vite
- 🔵 TypeScript
- 📡 Axios

**Backend:**
- 🟩 Node.js
- ⚡ Express
- 🔵 TypeScript
- 🌐 CORS

## 🛠️ Para Produção

### Build Frontend
```bash
cd frontend
npm run build
# Pasta 'dist' pronta para deploy
```

### Build Backend
```bash
cd backend
npm run build
npm start
# Executa dist/server.js
```

## 📚 Próximos Passos

1. Adicione um banco de dados real (MongoDB/PostgreSQL)
2. Implemente autenticação (JWT)
3. Crie um painel de admin
4. Configure CI/CD (GitHub Actions)
5. Deploy em plataformas como Vercel + Railway ou Netlify + Heroku

---

**Desenvolvido com ❤️ para Ponto Certo**
