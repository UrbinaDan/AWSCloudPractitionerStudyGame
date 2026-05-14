@echo off
TITLE AWS Cloud Practitioner Study Game - Launcher
COLOR 0B

echo =================================================================
echo        AWS CLOUD PRACTITIONER STUDY GAME - LAUNCHER
echo =================================================================
echo.
echo [IMPORTANT] Please ensure MongoDB is running locally at:
echo mongodb://localhost:27017/aws-study-game
echo.
echo =================================================================
echo.

:: --- SERVER SETUP ---
echo [1/3] Checking Backend Server...
cd server
if not exist node_modules (
    echo [!] node_modules not found in server. Installing dependencies...
    call npm install
) else (
    echo [OK] Backend dependencies already installed.
)

:: Start backend in a new window
echo [2/3] Starting Backend Server in a new window...
start "AWS Study Game - Backend" cmd /k "npm run dev"

cd ..

:: --- CLIENT SETUP ---
echo [3/3] Checking Frontend Client...
cd client
if not exist node_modules (
    echo [!] node_modules not found in client. Installing dependencies...
    call npm install
) else (
    echo [OK] Frontend dependencies already installed.
)

:: Start frontend in a new window
echo Starting Frontend Client in a new window...
start "AWS Study Game - Frontend" cmd /k "npm run dev"

cd ..

echo.
echo =================================================================
echo Application is launching!
echo.
echo The browser will open http://localhost:3000 in 5 seconds...
echo =================================================================
echo.

:: Wait for 5 seconds and open browser
timeout /t 5 /nobreak > nul
start http://localhost:3000

echo [DONE] You can close this window now. The app is running in the background.
pause
