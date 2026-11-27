@echo off
title CARAVAGGIO
cd /d "%~dp0"
where node >nul 2>nul
if not errorlevel 1 (
  node "%~dp0launcher\launch.mjs"
  goto :eof
)
rem no Node.js? no problem: Windows PowerShell runs the game server
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0launcher\serve.ps1"
