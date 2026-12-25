$ErrorActionPreference = 'Stop'
Push-Location (Split-Path -Parent $PSScriptRoot)
try {
    $folder = Join-Path 'backups' (Get-Date -Format 'yyyyMMdd-HHmmss-fff')
    New-Item -ItemType Directory -Path $folder | Out-Null
    foreach ($file in 'news.json','pages.json') {
        $path = Join-Path $folder $file
        docker compose cp "backend:/app/data/$file" $path
        if ($LASTEXITCODE) { throw "Incomplete backup: $folder" }
        $data = Get-Content -LiteralPath $path -Raw -Encoding UTF8 | ConvertFrom-Json
        if ($null -eq $data) { throw "Empty JSON: $path" }
    }
    Write-Host "Backup OK: $folder"
} finally {
    Pop-Location
}
