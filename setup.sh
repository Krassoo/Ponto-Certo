#!/bin/bash

echo "============================================"
echo "  PONTO CERTO - Website Setup"
echo "============================================"
echo ""
echo "Este script vai instalar as dependências necessárias."
echo ""

echo "[1/4] Instalando dependências do Backend..."
cd backend
npm install
cd ..

echo ""
echo "[2/4] Instalando dependências do Frontend..."
cd frontend
npm install
cd ..

echo ""
echo "============================================"
echo "  ✅ Instalação Concluída!"
echo "============================================"
echo ""
echo "Para iniciar o projeto, abra DOIS terminais:"
echo ""
echo "Terminal 1 - Backend:"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 - Frontend:"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "Frontend estará em: http://localhost:5173"
echo "Backend estará em: http://localhost:3000"
echo ""
