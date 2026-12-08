$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$webDir = Join-Path $root "website"
$assetsDir = Join-Path $root "assets"
$distDir = Join-Path $root "dist"

Write-Output "Building self-contained deploy folder: $distDir"

if (Test-Path $distDir) {
  Remove-Item -Path $distDir -Recurse -Force
}
New-Item -ItemType Directory -Path $distDir | Out-Null

# 1. Copy website/ into dist/
Copy-Item -Path (Join-Path $webDir "*") -Destination $distDir -Recurse -Force

# 2. Copy assets/ into dist/assets/ (excluding internal offline PNG exporter tool)
Copy-Item -Path $assetsDir -Destination (Join-Path $distDir "assets") -Recurse -Force
$internalExporter = Join-Path $distDir "assets\export-png.html"
if (Test-Path $internalExporter) {
  Remove-Item -Path $internalExporter -Force
}

# 3. Rewrite relative paths in dist/*.html (top-level pages)
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
Get-ChildItem -Path $distDir -Filter "*.html" -File | ForEach-Object {
  $text = [System.IO.File]::ReadAllText($_.FullName, [System.Text.Encoding]::UTF8)
  $text = $text.Replace("../assets/", "assets/")
  # Remove internal brand-guidelines link from public production footer
  $text = $text -replace '<a href="\.\./brand-guidelines\.html">[^<]*</a>\s*', ''
  [System.IO.File]::WriteAllText($_.FullName, $text, $utf8NoBom)
}

# 4. Rewrite relative paths in dist/demos/*.html
$demosDir = Join-Path $distDir "demos"
if (Test-Path $demosDir) {
  Get-ChildItem -Path $demosDir -Filter "*.html" -File | ForEach-Object {
    $text = [System.IO.File]::ReadAllText($_.FullName, [System.Text.Encoding]::UTF8)
    $text = $text.Replace("../../assets/", "../assets/")
    [System.IO.File]::WriteAllText($_.FullName, $text, $utf8NoBom)
  }
}

# 5. Verify every relative href/src inside dist/ resolves
$broken = 0
Get-ChildItem -Path $distDir -Recurse -Filter "*.html" | ForEach-Object {
  $htmlFile = $_
  $content = Get-Content -Path $htmlFile.FullName -Raw -Encoding UTF8
  $matches = [regex]::Matches($content, '(?:href|src)="([^"]+)"')
  foreach ($m in $matches) {
    $val = $m.Groups[1].Value
    if ($val -match '^(https?:|mailto:|tel:|#|data:)') { continue }
    $clean = ($val -split '[?#]')[0]
    if ([string]::IsNullOrWhiteSpace($clean)) { continue }
    $target = Join-Path $htmlFile.DirectoryName $clean
    if (-not (Test-Path $target)) {
      Write-Error "BROKEN LINK in dist/$($htmlFile.Name): $val -> $target"
      $broken++
    }
  }
}

Write-Output "dist/ build complete. Broken links: $broken"
