param(
  [string]$OutDir = "dist"
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not [System.IO.Path]::IsPathRooted($OutDir)) {
  $OutDir = Join-Path $root $OutDir
}
$src = Join-Path $root "extension"

Push-Location $root
try {
  if (Test-Path -LiteralPath $OutDir) {
    Remove-Item -LiteralPath $OutDir -Recurse -Force
  }
  New-Item -ItemType Directory -Path $OutDir | Out-Null

  npx --yes web-ext build --source-dir $src --artifacts-dir $OutDir --overwrite-dest
  if ($LASTEXITCODE -ne 0) { throw "web-ext build falló" }

  $generated = Get-ChildItem -LiteralPath $OutDir -Filter *.zip | Select-Object -First 1
  if (-not $generated) { throw "No se generó ningún ZIP" }

  $manifest = Get-Content -LiteralPath (Join-Path $src "manifest.json") -Raw | ConvertFrom-Json
  $version = $manifest.version
  $xpi = Join-Path $OutDir "stickers-con-sonido-$version-firefox.xpi"
  $xpiStable = Join-Path $OutDir "stickers-con-sonido-firefox.xpi"

  Copy-Item -LiteralPath $generated.FullName -Destination $xpi -Force
  Copy-Item -LiteralPath $generated.FullName -Destination $xpiStable -Force
  Remove-Item -LiteralPath $generated.FullName -Force

  Write-Output ""
  Write-Output "Paquete generado:"
  Write-Output ("  Firefox: " + $xpi + "  (sin firmar)")
  Write-Output ("  Nombre estable para la release: " + $xpiStable)
  Write-Output ""
  Write-Output "Para Firefox normal hay que firmarlo como no listado en AMO:"
  Write-Output "  npx web-ext sign --source-dir extension --channel=unlisted --api-key ... --api-secret ..."
} finally {
  Pop-Location
}
