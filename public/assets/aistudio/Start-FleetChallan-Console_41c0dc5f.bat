@echo off
setlocal
title FleetChallan Offline Server (Windows 7 - Windows 11)
cd /d "%~dp0"
set "PREF_ARCH=x64"
if /I "%PREF_ARCH%"=="auto" (
  set "PREF_ARCH=x86"
  if /I "%PROCESSOR_ARCHITECTURE%"=="AMD64" set "PREF_ARCH=x64"
  if /I "%PROCESSOR_ARCHITEW6432%"=="AMD64" set "PREF_ARCH=x64"
)
set "NODE_BIN="
if exist "%~dp0runtime\%PREF_ARCH%\node.exe" set "NODE_BIN=%~dp0runtime\%PREF_ARCH%\node.exe"
if not defined NODE_BIN if exist "%~dp0runtime\x86\node.exe" set "NODE_BIN=%~dp0runtime\x86\node.exe"
if not defined NODE_BIN if exist "%~dp0runtime\x64\node.exe" set "NODE_BIN=%~dp0runtime\x64\node.exe"
if not defined NODE_BIN set "NODE_BIN=node"
echo Starting FleetChallan Multi-System Network Server (Port 3000)...
echo   This PC  : http://127.0.0.1:3000
for /f "tokens=2 delims=:" %%I in ('ipconfig ^| findstr /i "IPv4"') do echo   LAN URL  : http://%%I:3000
start "" "http://127.0.0.1:3000"
"%NODE_BIN%" "%~dp0offline-server.cjs"
pause
