@echo off
rem Runs the Godot port. Set GODOT to your Godot 4.7 executable if it is not on PATH.
if "%GODOT%"=="" set GODOT=Godot_v4.7.2-stable_win64.exe
"%GODOT%" --path "%~dp0"
