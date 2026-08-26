@echo off
title SynthiCV - AI Resume Synthesizer & Dashboard
echo ========================================================
echo   Starting SynthiCV AI Resume Synthesizer Platform
echo ========================================================
echo.

echo [1/2] Starting Backend Server (Port 5000)...
start "SynthiCV Backend" cmd /k "cd /d %~dp0backend && npm.cmd start"

timeout /t 2 >nul

echo [2/2] Starting Frontend App (Port 5173)...
start "SynthiCV Frontend" cmd /k "cd /d %~dp0frontend && npm.cmd run dev"

timeout /t 3 >nul

echo.
echo Opening http://localhost:5173 in browser...
start http://localhost:5173

echo.
echo ========================================================
echo   Both servers are running! 
echo   Close the opened terminal windows to stop the servers.
echo ========================================================
