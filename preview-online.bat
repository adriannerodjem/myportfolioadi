@echo off
title Portfolio - Public Link
cd /d "%~dp0"
echo.
echo  Starting the public link for your portfolio...
echo  Wait a few seconds, then copy the https://....trycloudflare.com address below.
echo  Send that link to anyone. Keep this window open - closing it kills the link.
echo.
start "Portfolio server" /min cmd /c python -m http.server 8000 --bind 0.0.0.0
timeout /t 2 >nul
"C:\Program Files (x86)\cloudflared\cloudflared.exe" tunnel --url http://localhost:8000
