$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $root "assets\previews"
$cdpScript = Join-Path $PSScriptRoot "cdp-fullshot.mjs"
New-Item -ItemType Directory -Path $outDir -Force | Out-Null

# Clean up old preview files so only dedicated 3D Showcase projects remain
Get-ChildItem -Path $outDir -File | Remove-Item -Force -ErrorAction SilentlyContinue

$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
if (-not (Test-Path $chrome)) {
  $chrome = "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
}
if (-not (Test-Path $chrome)) {
  Write-Error "Chrome executable not found."
}

$ffmpeg = (Get-Command ffmpeg -ErrorAction Stop).Source
$node = (Get-Command node -ErrorAction Stop).Source

$targets = @(
  @{ slug = "lavanta-market";   path = "website\projects\lavanta-market\index.html" },
  @{ slug = "atelier-kraft";    path = "website\projects\atelier-kraft\index.html" },
  @{ slug = "autohaus-brenner"; path = "website\projects\autohaus-brenner\index.html" }
)

foreach ($t in $targets) {
  $htmlFull = Join-Path $root $t.path
  if (-not (Test-Path $htmlFull)) {
    Write-Error "Missing source HTML: $htmlFull"
  }

  $uri = [System.Uri]::new($htmlFull).AbsoluteUri
  $rawPng = Join-Path $outDir "$($t.slug)-raw.png"
  $posterJpg = Join-Path $outDir "$($t.slug)-poster.jpg"
  $previewMp4 = Join-Path $outDir "$($t.slug)-preview.mp4"

  & $node $cdpScript $chrome $uri $rawPng
  if ($LASTEXITCODE -ne 0 -or -not (Test-Path $rawPng)) {
    Write-Error "CDP capture failed for $($t.slug)"
  }

  $prevEAP = $ErrorActionPreference
  $ErrorActionPreference = "Continue"

  & $ffmpeg -y -loglevel error -i $rawPng -vf "crop=1280:800:0:0,scale=960:600" -q:v 4 $posterJpg
  $ffCode1 = $LASTEXITCODE

  & $ffmpeg -y -loglevel error -loop 1 -i $rawPng -t 6 `
    -vf "crop=1280:800:0:'(ih-800)*(0.5-0.5*cos(2*PI*t/6))',scale=960:600" `
    -r 30 -c:v libx264 -pix_fmt yuv420p -movflags +faststart -crf 24 -an `
    $previewMp4
  $ffCode2 = $LASTEXITCODE

  $ErrorActionPreference = $prevEAP
  if ($ffCode1 -ne 0 -or $ffCode2 -ne 0) { Write-Error "FFmpeg failed for $($t.slug)" }

  Remove-Item -Path $rawPng -Force -ErrorAction SilentlyContinue
  $mp4Size = [Math]::Round((Get-Item $previewMp4).Length / 1KB, 1)
  $jpgSize = [Math]::Round((Get-Item $posterJpg).Length / 1KB, 1)
  Write-Output "OK: $($t.slug) -> poster=${jpgSize}KB, video=${mp4Size}KB"
}
