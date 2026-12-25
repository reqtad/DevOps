$ErrorActionPreference = 'Stop'
Push-Location (Split-Path -Parent $PSScriptRoot)
try {
    docker compose down
    if ($LASTEXITCODE) { throw 'Could not stop the project.' }
} finally {
    Pop-Location
}
