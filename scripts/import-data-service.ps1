param(
    [string]$Address = $(if ($env:DATA_SERVICE_ADDR) { $env:DATA_SERVICE_ADDR } else { '127.0.0.1:50071' }),
    [string]$DataServiceRepo = $(if ($env:DATA_SERVICE_REPO) { $env:DATA_SERVICE_REPO } else { (Join-Path $PSScriptRoot '..\..\data-service') })
)

$ErrorActionPreference = 'Stop'
$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$serviceManifest = Join-Path $DataServiceRepo 'Cargo.toml'
if (-not (Test-Path -LiteralPath $serviceManifest)) {
    throw "Data Service Rust workspace not found: $serviceManifest. Set DATA_SERVICE_REPO."
}

$importer = $env:DATA_SERVICE_IMPORTER
if (-not $importer) {
    $buildRoot = Join-Path $env:TEMP 'data-service-import-build'
    & cargo build --quiet --manifest-path $serviceManifest --target-dir $buildRoot
    if ($LASTEXITCODE -ne 0) { throw "Data Service importer build failed ($LASTEXITCODE)" }
    $importer = Join-Path $buildRoot 'debug\data-service.exe'
}
if (-not (Test-Path -LiteralPath $importer)) {
    throw "Data Service importer executable not found: $importer"
}

foreach ($item in @(
    @{ Id = 'hellorobot/source-catalog/global-news-v1'; File = 'scripts/sources.json' },
    @{ Id = 'hellorobot/source-catalog/companies-v1'; File = 'scripts/sources-companies.json' }
)) {
    $path = (Resolve-Path (Join-Path $projectRoot $item.File)).Path
    & $importer import-file $Address $item.Id 'hellorobot' 'source-list-v1' 'application/json' auto $path
    if ($LASTEXITCODE -ne 0) { throw "Import failed: $($item.Id) ($LASTEXITCODE)" }
}
