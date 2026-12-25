$ErrorActionPreference = 'Stop'
Push-Location (Split-Path -Parent $PSScriptRoot)
try {
    $binding = docker compose port frontend 80
    if ($LASTEXITCODE -or $binding -notmatch '^127\.0\.0\.1:([0-9]+)$') {
        throw 'Expected the project frontend on loopback.'
    }
    $port = $Matches[1]
    foreach ($route in '/admin','/api/health','/auth-api/health') {
        $response = Invoke-WebRequest -UseBasicParsing -Uri "http://$binding$route" -TimeoutSec 10
        if ($response.StatusCode -ne 200) { throw "Check $route" }
    }
    if (Get-Command node -ErrorAction SilentlyContinue) {
        $previousPort = $env:PORTAL_TEST_PORT
        try {
            $env:PORTAL_TEST_PORT = $port
            node --env-file=.env smoke.mjs
        } finally {
            $env:PORTAL_TEST_PORT = $previousPort
        }
    } else {
        Get-Content -Raw -Encoding UTF8 smoke.mjs | docker compose exec -T auth-service node --input-type=module - --compose-internal
    }
    if ($LASTEXITCODE) { throw 'Smoke test failed.' }
} finally {
    Pop-Location
}
