@echo off
REM Orquesta de Laptops: doble clic para abrir la app en Windows.
REM La obra (app.ck, lib, partituras, muestras) va dentro de "Orquesta TWLR.app": en Mac es la app de doble clic,
REM en Windows es una carpeta normal. Este archivo tiene que quedar al lado de "Orquesta TWLR.app".
cd /d "%~dp0Orquesta TWLR.app\Contents\Resources\obra" || (
  echo No encuentro "Orquesta TWLR.app" al lado de este archivo.
  pause
  exit /b 1
)

set CHUCK=chuck
where chuck >nul 2>nul || set CHUCK="C:\Program Files\ChucK\bin\chuck.exe"
if not exist "C:\Program Files\ChucK" (
  where chuck >nul 2>nul || (
    echo No encontre ChucK. Instalalo desde https://chuck.stanford.edu/release/ y vuelve a abrir este archivo.
    pause
    exit /b 1
  )
)

REM IP de este computador en la red (la que tiene puerta de enlace: Wi-Fi o cable)
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "(Get-NetIPConfiguration | Where-Object { $_.IPv4DefaultGateway -ne $null -and $_.NetAdapter.Status -eq 'Up' } | Select-Object -First 1).IPv4Address.IPAddress"`) do set MIIP=%%i
if "%MIIP%"=="" set MIIP=127.0.0.1
echo Tu IP en la red: %MIIP%

rem --bufsize:512 (2026-12-09): con 256 los computadores mas lentos no alcanzaban (estatica).
%CHUCK% --bufsize:512 app.ck:%MIIP%
if errorlevel 1 pause
