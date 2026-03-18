# Ponto Certo - Imobiliária Comercial

Site profissional para a Ponto Certo com **React + TypeScript** no frontend e **Node.js/Express + TypeScript** no backend.

## 🏗️ Estrutura do Projeto

```
PONTO CERTO/
├── frontend/          # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   ├── services/       # Serviços de API
│   │   ├── types/          # Tipos TypeScript
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── index.html
│
└── backend/           # Express + TypeScript
    ├── src/
    │   ├── routes/         # APIs endpoints
    │   ├── types/          # Tipos TypeScript
    │   ├── data/           # Dados e banco de dados
    │   └── server.ts       # Servidor principal
    ├── package.json
    ├── tsconfig.json
    └── .env
```

## 📋 Requisitos

- **Node.js** (versão 16+)
- **npm** ou **yarn**

## 🚀 Instalação e Execução

### 1. Backend (Terminal 1)

```bash
# Navegue para a pasta backend
cd backend

# Instale as dependências
npm install

# Inicie o servidor
npm run dev
```

O backend rodará em `http://localhost:3000`

### 2. Frontend (Terminal 2)

```bash
# Navegue para a pasta frontend
cd frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O frontend rodará em `http://localhost:5173`

## 🎯 Funcionalidades

### Frontend
- ✅ **Navbar Responsiva** - Navegação fixa com scroll suave
- ✅ **Hero Section** - Apresentação visualmente atrativa
- ✅ **Sobre a Empresa** - Informações sobre a Ponto Certo
- ✅ **Serviços** - 6 serviços principais com informações
- ✅ **Catálogo de Imóveis** - Carregamento dinâmico da API
- ✅ **Formulário de Contato** - Com validação e envio para o backend
- ✅ **Footer** - Links sociais e informações
- ✅ **Responsivo** - Otimizado para mobile, tablet e desktop

### Backend
- ✅ **GET /api/properties** - Lista todas as propriedades
- ✅ **GET /api/properties/:id** - Obtém propriedade específica
- ✅ **POST /api/contact** - Recebe mensagens de contato
- ✅ **GET /api/health** - Verifica status da API
- ✅ **CORS Configurado** - Aceita requisições do frontend
- ✅ **Validação** - Validação de dados de entrada
- ✅ **Tipagem TypeScript** - Todo o código totalmente tipado

## 🔧 Configurações

### Frontend - `.env`
```
VITE_API_URL=http://localhost:3000/api
```

### Backend - `.env`
```
PORT=3000
NODE_ENV=development
```

## 📱 Dados de Exemplo

O backend vem com 5 propriedades pré-carregadas:
1. Loja Commercial Center Imirim - Aluga (R$ 5.000/mês)
2. Ponto Comercial Centro - Venda (R$ 800.000)
3. Franquia Fast Food Tatuapé - Franquia (R$ 450.000)
4. Sala Comercial Vila Mariana - Aluga (R$ 3.500/mês)
5. Loja Pinturas Zona Leste - Venda (R$ 600.000)

## 🎨 Design

- **Cores**: Azul corporativo (#1e3c72, #2a5298), Laranja destaque (#ff6b35)
- **Tipografia**: Segoe UI, sans-serif
- **Responsividade**: Mobile-first approach
- **Animações**: Transições suaves e efeitos hover

## 📦 Dependências Principais

### Frontend
- React 18.2
- Vite 5.0
- TypeScript 5.3
- Axios (para requisições HTTP)

### Backend
- Express 4.18
- TypeScript 5.2
- CORS 2.8
- dotenv 16.3

## 🚀 Build para Produção

### Frontend
```bash
cd frontend
npm run build
# Gera pasta 'dist' pronta para deploy
```

### Backend
```bash
cd backend
npm run build
npm start
# Executa arquivo compilado em dist/
```

## 🔗 Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/health` | Verifica status da API |
| GET | `/api/properties` | Lista todas propriedades |
| GET | `/api/properties/:id` | Obtém uma propriedade |
| POST | `/api/contact` | Envia mensagem de contato |

### Exemplo de POST /api/contact
```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "phone": "(11) 99999-9999",
  "subject": "aluguel",
  "message": "Gostaria de informações..."
}
```

## 📝 Notas

- O backend armazena dados em memória (não em banco de dados)
- Para produção, integre com um banco de dados real
- As mensagens de contato são apenas exibidas no console
- Para enviar emails, adicione um serviço como SendGrid ou Nodemailer

## 🤝 Próximos Passos Sugeridos

1. **Integrar Banco de Dados** - MongoDB ou PostgreSQL
2. **Autenticação** - JWT para admin panel
3. **Admin Panel** - Adição/edição de propriedades
4. **Email** - Sistema de notificação por email
5. **Deploy** - Vercel (frontend), Heroku/Railway (backend)
6. **Analytics** - Rastrear visitas e contatos

---

**Desenvolvido para Ponto Certo - Imobiliária Comercial** 🏢
