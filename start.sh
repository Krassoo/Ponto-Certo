#!/bin/bash

# Script para iniciar todo o projeto Ponto Certo

echo "🚀 Iniciando Ponto Certo..."
echo ""

# Verifica se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Instale em: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js versão: $(node -v)"
echo ""

# Inicia o backend em background
echo "📡 Iniciando Backend (http://localhost:3000)..."
cd backend
npm run dev &
BACKEND_PID=$!
cd ..
sleep 2

# Inicia o frontend
echo "⚛️  Iniciando Frontend (http://localhost:5173)..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "✅ Projeto iniciado com sucesso!"
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "📡 Backend:  http://localhost:3000"
echo ""
echo "Pressione Ctrl+C para parar tudo..."
echo ""

# Processa Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; echo '❌ Projeto parado'; exit" INT

# Aguarda indefinidamente
wait
