@echo off
echo ===================================================
echo     Demarrage de NetPark (Backend + Frontend)
echo ===================================================

set "PROJECT_DIR=%~dp0"

echo [1/2] Lancement du serveur backend NestJS...
start "NetPark Backend" cmd /k "cd /d "%PROJECT_DIR%backend" && npm run start"

echo [2/2] Lancement du serveur frontend (port 5500)...
start "NetPark Frontend" cmd /k "cd /d "%PROJECT_DIR%" && node server.js"

echo Attente du demarrage des serveurs (6 secondes)...
timeout /t 6 /nobreak > nul

echo Ouverture de l'application dans le navigateur...
start http://localhost:5500/index-1.html

echo.
echo ===================================================
echo  NetPark est lance !
echo  Frontend : http://localhost:5500/index-1.html
echo  Backend  : http://localhost:3000
echo  Fermez les deux fenetres noires pour tout arreter.
echo ===================================================
