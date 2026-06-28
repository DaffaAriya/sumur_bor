$ErrorActionPreference = 'Stop'

Set-Location $PSScriptRoot

if (-not (Test-Path 'vendor\autoload.php')) {
    composer install
}

if (-not (Test-Path '.env')) {
    Copy-Item '.env.example' '.env'
}

function Get-EnvValue($name) {
    $line = Get-Content '.env' | Where-Object { $_ -match "^$name=" } | Select-Object -First 1
    if (-not $line) {
        return ''
    }

    return ($line -replace "^$name=", '').Trim('"')
}

if ((Get-EnvValue 'DB_CONNECTION') -eq 'mysql') {
    $dbName = Get-EnvValue 'DB_DATABASE'
    $dbUser = Get-EnvValue 'DB_USERNAME'
    $dbPass = Get-EnvValue 'DB_PASSWORD'

    if (Get-Command mysql -ErrorAction SilentlyContinue) {
        $env:MYSQL_PWD = $dbPass
        mysql -u $dbUser -e "CREATE DATABASE IF NOT EXISTS ``$dbName`` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
        Remove-Item Env:\MYSQL_PWD -ErrorAction SilentlyContinue
    }
}

$appKey = Select-String -Path '.env' -Pattern '^APP_KEY=(.*)$'
if (-not $appKey -or [string]::IsNullOrWhiteSpace($appKey.Matches[0].Groups[1].Value)) {
    php artisan key:generate
}

php artisan migrate --seed --force

if (-not (Test-Path 'public\storage')) {
    php artisan storage:link
}

Write-Host ''
Write-Host 'Aplikasi berjalan di http://127.0.0.1:8000' -ForegroundColor Green
Write-Host 'Tekan Ctrl+C untuk menghentikan server.'
Write-Host ''

$serverRouter = 'server.php'
php -S 127.0.0.1:8000 -t public $serverRouter
