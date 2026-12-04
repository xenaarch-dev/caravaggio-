@echo off
rem Headless health checks (no window): every script compiles with autoloads registered, and the
rem booted main scene has a camera, lights and visible meshes. Uses %GODOT% like the other .bat files.
if "%GODOT%"=="" set GODOT=Godot_v4.7.2-stable_win64.exe
cd /d "%~dp0"
"%GODOT%" --headless --path . --import
"%GODOT%" --headless --path . --script res://tests/check_scripts_compile.gd
set SCRIPTS=%ERRORLEVEL%
"%GODOT%" --headless --path . --script res://tests/check_3d_scene.gd -- res://scenes/main.tscn
set SCENE=%ERRORLEVEL%
echo.
echo Scripts check exit code: %SCRIPTS%   (0 = all compile)
echo Scene check exit code:   %SCENE%   (0 = camera, lights and meshes OK)
pause
