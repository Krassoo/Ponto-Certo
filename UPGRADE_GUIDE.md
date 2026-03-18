# 📚 Upgrade Guide - Melhorando o Projeto

Este documento descreve como melhorar o projeto com recursos mais avançados.

## 🗄️ 1. Banco de Dados

### MongoDB
```bash
npm install mongoose
```

**Exemplo: backend/src/models/Property.ts**
```typescript
import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: String,
  location: String,
  area: Number,
  description: String,
  price: Number,
  createdAt: { type: Date, default: Date.now }
});

export const Property = mongoose.model('Property', propertySchema);
```

### PostgreSQL
```bash
npm install sequelize pg pg-hstore
```

**Conexão em backend/src/database.ts**
```typescript
import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize(process.env.DATABASE_URL!);
```

## 🔐 2. Autenticação

### JWT
```bash
npm install jsonwebtoken bcryptjs
npm install -D @types/jsonwebtoken
```

**Middleware: backend/src/middleware/auth.ts**
```typescript
import jwt from 'jsonwebtoken';

export const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Token não fornecido' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Token inválido' });
  }
};
```

## 📧 3. Email

### Nodemailer
```bash
npm install nodemailer
npm install -D @types/nodemailer
```

**Serviço: backend/src/services/emailService.ts**
```typescript
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export const sendContactEmail = async (data) => {
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: 'admin@pontocerto.com.br',
    subject: `Novo contato: ${data.subject}`,
    text: `${data.name} (${data.email}) enviou:\n\n${data.message}`
  });
};
```

## 🧪 4. Testes

### Vitest (Frontend)
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

**Teste: frontend/src/components/__tests__/Navbar.test.tsx**
```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Navbar } from '../Navbar';

describe('Navbar', () => {
  it('renders logo', () => {
    render(<Navbar />);
    expect(screen.getByText('PONTO CERTO')).toBeInTheDocument();
  });
});
```

### Jest (Backend)
```bash
npm install -D jest ts-jest @types/jest
```

## 🐳 5. Docker

**Dockerfile Frontend:**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "dev"]
```

**Dockerfile Backend:**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports:
      - "5173:5173"
    environment:
      - VITE_API_URL=http://localhost:3000/api

  backend:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=mongodb://mongo:27017/ponto-certo
    depends_on:
      - mongo

  mongo:
    image: mongo:7
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

## 🔄 6. CI/CD - GitHub Actions

**.github/workflows/deploy.yml:**
```yaml
name: Deploy

on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 20
      
      - name: Install & Build Frontend
        run: |
          cd frontend
          npm ci
          npm run build
      
      - name: Install & Build Backend
        run: |
          cd backend
          npm ci
          npm run build
```

## 🌐 7. Deploy

### Frontend - Vercel
```bash
npm i -g vercel
cd frontend
vercel
```

### Backend - Railway.app
```bash
npm i -g @railway/cli
railway init
railway up
```

### Backend - Heroku
```bash
npm i -g heroku
heroku login
heroku create seu-app-ponto-certo
git push heroku main
```

## 📊 8. Analytics & Monitoring

### Google Analytics
```bash
npm install react-google-analytics
```

### Sentry (Error tracking)
```bash
npm install @sentry/react
npm install @sentry/node
```

## 🎨 9. Interface Melhorada

### TailwindCSS
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Material-UI
```bash
npm install @mui/material @emotion/react @emotion/styled
```

## 🔍 10. SEO & Performance

### React Helmet (Head management)
```bash
npm install react-helmet
```

### Lazy Loading
```typescript
import { lazy, Suspense } from 'react';

const Properties = lazy(() => import('./Properties'));

// No App:
<Suspense fallback={<div>Carregando...</div>}>
  <Properties />
</Suspense>
```

---

**Escolha as melhorias que fazem sentido para seu projeto!**
