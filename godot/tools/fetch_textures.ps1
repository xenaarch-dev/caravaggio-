# Downloads CC0 photo textures from Poly Haven into godot/assets/textures (shaders pick them up automatically).
# Run from the repo:  powershell -ExecutionPolicy Bypass -File godot\tools\fetch_textures.ps1
$ErrorActionPreference = "Stop"
$out = Join-Path $PSScriptRoot "..\assets\textures"
New-Item -ItemType Directory -Force -Path $out | Out-Null
$assets = Invoke-RestMethod "https://api.polyhaven.com/assets?t=textures"
$want = [ordered]@{
  "asphalt"  = "asphalt";
  "concrete" = "concrete_pavement|concrete_floor|pavement";
  "grass"    = "^grass|_grass";
  "sand"     = "sand";
  "stucco"   = "plaster|stucco";
  "planks"   = "wood_planks|planks";
}
foreach ($key in $want.Keys) {
  $slug = ($assets.PSObject.Properties.Name | Where-Object { $_ -match $want[$key] } | Select-Object -First 1)
  if (-not $slug) { Write-Host "no match for $key"; continue }
  $files = Invoke-RestMethod "https://api.polyhaven.com/files/$slug"
  $diff = $files.PSObject.Properties | Where-Object { $_.Name -match "^(Diffuse|diff)" } | Select-Object -First 1
  if (-not $diff) { Write-Host "no diffuse for $slug"; continue }
  $url = $diff.Value.'1k'.jpg.url
  $dest = Join-Path $out ($key + "_diff.jpg")
  Invoke-WebRequest $url -OutFile $dest
  Write-Host "$key <- $slug"
}
Write-Host "Done. Open the project in Godot once so it imports the textures."
