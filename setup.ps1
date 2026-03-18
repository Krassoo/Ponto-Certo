# Ponto Certo Installation Script for PowerShell

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  PONTO CERTO - Website Setup" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Este script vai instalar as dependências necessárias." -ForegroundColor Yellow
Write-Host ""

Write-Host "[1/4] Instalando dependências do Backend..." -ForegroundColor Green
Set-Location backend
npm install
Set-Location ..

Write-Host ""
Write-Host "[2/4] Instalando dependências do Frontend..." -ForegroundColor Green
Set-Location frontend
npm install
Set-Location ..

Write-Host ""
Write-Host "============================================" -ForegroundColor Green
Write-Host "  ✅ Instalação Concluída!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green
Write-Host ""
Write-Host "Para iniciar o projeto, abra DOIS terminais:" -ForegroundColor Yellow
Write-Host ""
Write-Host "Terminal 1 - Backend:" -ForegroundColor Cyan
Write-Host "  cd backend" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Terminal 2 - Frontend:" -ForegroundColor Cyan
Write-Host "  cd frontend" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Frontend estará em: http://localhost:5173" -ForegroundColor Green
Write-Host "Backend estará em: http://localhost:3000" -ForegroundColor Green
Write-Host ""
Read-Host "Pressione Enter para sair"
