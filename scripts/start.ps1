$ErrorActionPreference = 'Stop'
Push-Location (Split-Path -Parent $PSScriptRoot)
try {
    if (-not (Test-Path -LiteralPath .env)) {
        if (Get-Command node -ErrorAction SilentlyContinue) {
            node init.mjs
        } else {
            docker run --rm --mount "type=bind,source=$PWD,target=/project" -w /project node:22-alpine node init.mjs
        }
        if ($LASTEXITCODE) { throw 'Check existing .env files before initializing.' }
    }
    docker compose config --quiet
    if ($LASTEXITCODE) { throw 'Invalid Compose configuration.' }
    docker compose up -d --build --wait --wait-timeout 120
    if ($LASTEXITCODE) { throw 'Startup failed. Check docker compose logs --tail 100' }
    docker compose ps
    if ($LASTEXITCODE) { throw 'Cannot list services.' }
    $binding = docker compose port frontend 80
    if ($LASTEXITCODE -or !$binding) { throw 'Missing frontend port.' }
    Write-Host "http://$binding/admin"
} finally {
    Pop-Location
}
