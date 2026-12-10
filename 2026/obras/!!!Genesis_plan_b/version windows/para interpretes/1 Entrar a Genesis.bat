@echo off
rem Abre Genesis (sala del PC maestro) en Chrome: http://genesis.local
set "URL=http://genesis.local:47800/v3.html"
set "C=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%C%" set "C=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not exist "%C%" set "C=%LocalAppData%\Google\Chrome\Application\chrome.exe"
if exist "%C%" (start "" "%C%" "%URL%") else (start "" "%URL%")
