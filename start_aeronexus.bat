@echo off
title AeroNexus Launcher
echo ============================================
echo   AeroNexus - Starting Frontend & Backend
echo ============================================
echo.

cd /d "%~dp0"

echo [1/2] Starting FastAPI Backend on http://127.0.0.1:8000 ...
start "AeroNexus Backend (FastAPI)" cmd /k "cd /d ""%~dp0backend"" && .venv\Scripts\python.exe -c ""import uvicorn; uvicorn.run('app.main:app', host='127.0.0.1', port=8000)"""

echo [2/2] Starting React + Vite Frontend on http://127.0.0.1:5173 ...
start "AeroNexus Frontend (Vite)" cmd /k "set ""PATH=C:\Program Files\nodejs;%PATH%"" && cd /d ""%~dp0frontend"" && npm.cmd run dev -- --host 127.0.0.1 --port 5173"

echo.
echo Both servers are launching in separate windows.
echo Frontend: http://127.0.0.1:5173
echo API Docs: http://127.0.0.1:8000/docs
echo.
timeout /t 4 >nul
start "" "http://127.0.0.1:5173"
