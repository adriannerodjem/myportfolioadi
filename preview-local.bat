@echo off
title Portfolio - Local Preview
cd /d "%~dp0"
echo.
echo  Starting your portfolio locally...
echo  This PC:      http://localhost:8000
echo  Same Wi-Fi phone: use your PC IP (run ipconfig, look for IPv4)
echo.
echo  Keep this window open while viewing. Press Ctrl+C to stop.
echo.
start "Portfolio server" /min cmd /c python -m http.server 8000 --bind 0.0.0.0
timeout /t 2 >nul
start "" "http://localhost:8000"
python -m http.server 8000 --bind 0.0.0.0
