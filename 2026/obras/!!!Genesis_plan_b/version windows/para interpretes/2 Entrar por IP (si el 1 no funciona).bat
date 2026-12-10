<# : parte cmd
@echo off
title Genesis - buscando la sala...
powershell -NoProfile -ExecutionPolicy Bypass -Command "iex ((Get-Content -LiteralPath '%~f0' -Encoding UTF8) -join [char]10)"
exit /b
#>
# Busca el PC maestro (Genesis Sala o la app) en la red local y abre Chrome con su IP.
$puerto = 47800
Write-Host "Buscando la sala de Genesis en la red..."
$mias = [System.Net.NetworkInformation.NetworkInterface]::GetAllNetworkInterfaces() |
  Where-Object { $_.OperationalStatus -eq 'Up' } |
  ForEach-Object { $_.GetIPProperties().UnicastAddresses } |
  Where-Object { $_.Address.AddressFamily -eq 'InterNetwork' } |
  ForEach-Object { $_.Address.ToString() } |
  Where-Object { $_ -notlike '127.*' -and $_ -notlike '169.254.*' }
$redes = $mias | ForEach-Object { ($_ -split '\.')[0..2] -join '.' } | Select-Object -Unique
$intentos = @()
foreach ($r in $redes) {
  foreach ($i in 1..254) {
    $c = New-Object System.Net.Sockets.TcpClient
    $intentos += [pscustomobject]@{ ip = "$r.$i"; c = $c; t = $c.ConnectAsync("$r.$i", $puerto) }
  }
}
$fin = (Get-Date).AddSeconds(3)
while ((Get-Date) -lt $fin -and ($intentos | Where-Object { -not $_.t.IsCompleted })) { Start-Sleep -Milliseconds 100 }
$abiertos = $intentos | Where-Object { $_.t.Status -eq 'RanToCompletion' } | ForEach-Object { $_.ip }
$intentos | ForEach-Object { try { $_.c.Close() } catch {} }
$sala = $null
foreach ($ip in $abiertos) {
  try {
    $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 "http://${ip}:$puerto/api/info"
    if ($r.Content -match '"puerto"') { $sala = $ip; break }
  } catch {}
}
if (-not $sala) {
  Write-Host ""
  Write-Host "No encontre la sala."
  Write-Host " - Esta abierta la ventana negra de Genesis Sala en el PC maestro?"
  Write-Host " - Esta laptop esta en el mismo wifi/router que el PC maestro?"
  Write-Host "Tambien puedes escribir en Chrome la IP que muestra la ventana negra, con :47800 al final."
  Read-Host "Enter para cerrar"
  exit
}
$url = "http://${sala}:$puerto/v3.html"
Write-Host "Sala encontrada: $url"
$chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
            "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
            "$env:LocalAppData\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($chrome) { Start-Process $chrome $url } else { Start-Process $url }
