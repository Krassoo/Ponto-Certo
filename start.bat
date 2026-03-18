@echo off
REM Script para iniciar todo o projeto Ponto Certo
REM Requer NPM instalado

echo ============================================
echo.
echo  🚀 Iniciando Ponto Certo...
echo.
echo ============================================
echo.

REM Verifica se Node.js está instalado
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js não está instalado.
    echo Instale em: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✅ Node.js versão: %NODE_VERSION%
echo.

REM Inicia o backend
echo 📡 Iniciando Backend (http://localhost:3000)...
start cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak

REM Inicia o frontend
echo ⚛️  Iniciando Frontend (http://localhost:5173)...
start cmd /k "cd frontend && npm run dev"

echo.
echo ============================================
echo ✅ Projeto iniciado com sucesso!
echo ============================================
echo.
echo 📱 Frontend: http://localhost:5173
echo 📡 Backend:  http://localhost:3000
echo.
echo Feche os terminals para parar o projeto.
echo.
pause
