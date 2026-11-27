# CARAVAGGIO launcher that needs nothing installed: a tiny local web server built from Windows PowerShell.
# It serves the game folder on this computer only (127.0.0.1) and opens it full screen in Edge or Chrome.
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = (Resolve-Path (Join-Path $here '..\game')).Path
$port = 8140; if ($env:CARAVAGGIO_PORT) { $port = [int]$env:CARAVAGGIO_PORT }
$types = @{ '.html' = 'text/html; charset=utf-8'; '.js' = 'text/javascript'; '.json' = 'application/json'; '.png' = 'image/png'; '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'; '.glb' = 'model/gltf-binary'; '.wasm' = 'application/wasm'; '.mp3' = 'audio/mpeg'; '.ogg' = 'audio/ogg'; '.wav' = 'audio/wav'; '.css' = 'text/css'; '.svg' = 'image/svg+xml'; '.webp' = 'image/webp' }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:$port/")
try { $listener.Start() } catch { Write-Host "Port $port is busy. Is CARAVAGGIO already running?"; Read-Host 'Press Enter to close'; exit 1 }
$url = "http://127.0.0.1:$port/index.html"
Write-Host "CARAVAGGIO is running at $url"
Write-Host 'Keep this window open while you play. Close it to quit.'
if (-not $env:CARAVAGGIO_NO_BROWSER) {
  $browsers = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe")
  $exe = $browsers | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
  $prof = [IO.Path]::GetFullPath((Join-Path $here '..\.profile'))
  if ($exe) { Start-Process -FilePath $exe -ArgumentList @("--app=$url", '--start-fullscreen', "--user-data-dir=`"$prof`"", '--no-first-run', '--no-default-browser-check', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--force-high-performance-gpu', '--autoplay-policy=no-user-gesture-required') }
  else { Start-Process $url }
}
while ($listener.IsListening) {
  $ctx = $listener.GetContext(); $res = $ctx.Response
  try {
    $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath); if ($rel.EndsWith('/')) { $rel += 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root ($rel.TrimStart('/') -replace '/', '\')))
    if (-not $file.StartsWith($root + '\') -or -not (Test-Path -LiteralPath $file -PathType Leaf)) { $res.StatusCode = 404 } # never anything outside the game folder
    else {
      $ct = $types[[IO.Path]::GetExtension($file).ToLower()]; if (-not $ct) { $ct = 'application/octet-stream' }
      $bytes = [IO.File]::ReadAllBytes($file); $res.ContentType = $ct; $res.Headers.Add('Cache-Control', 'no-cache'); $res.ContentLength64 = $bytes.Length; $res.OutputStream.Write($bytes, 0, $bytes.Length)
    }
  } catch { try { $res.StatusCode = 500 } catch { } } finally { try { $res.Close() } catch { } }
}
