@echo off
rem Automated playthrough: plays the game by itself, then writes screenshots + report.json to
rem %APPDATA%\Godot\app_userdata\CARAVAGGIO\qa\
if "%GODOT%"=="" set GODOT=Godot_v4.7.2-stable_win64.exe
"%GODOT%" --path "%~dp0" -- --qa
echo Exit code (failures): %ERRORLEVEL%
explorer "%APPDATA%\Godot\app_userdata\CARAVAGGIO\qa"
pause
