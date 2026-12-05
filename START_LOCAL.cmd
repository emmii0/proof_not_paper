@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
 echo Install Node.js 22 first from https://nodejs.org/
 pause
 exit /b 1
)
if not exist node_modules (
 call npm install
 if errorlevel 1 (echo Dependency installation failed. & pause & exit /b 1)
)
if not exist .env.local (
 copy .env.example .env.local >nul
 echo Open .env.local and configure Supabase, or set PNP_DEMO=1 for a local demo.
 pause
 exit /b 0
)
call npm run dev
pause
