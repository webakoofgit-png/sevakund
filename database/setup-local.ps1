$ErrorActionPreference = 'Stop'
Push-Location (Join-Path $PSScriptRoot '..')
try {
    if (Test-Path -LiteralPath '.env.local') {
        Write-Host 'An existing .env.local was found. Run npm.cmd run db:check to verify it.'
        return
    }
    $rootPassword = Read-Host 'MySQL root password' -AsSecureString
    try {
        $env:SEVAKUND_MYSQL_BOOTSTRAP_PASSWORD = [System.Net.NetworkCredential]::new('', $rootPassword).Password
        node database/bootstrap-local.mjs
        if ($LASTEXITCODE -ne 0) { throw 'Local MySQL setup failed.' }
    } finally {
        Remove-Item Env:SEVAKUND_MYSQL_BOOTSTRAP_PASSWORD -ErrorAction SilentlyContinue
        $rootPassword.Dispose()
    }
} catch {
    Write-Host $_.Exception.Message
} finally {
    Pop-Location
    [void](Read-Host 'Press Enter to close')
}
