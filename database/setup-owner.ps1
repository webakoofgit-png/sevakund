$ErrorActionPreference = 'Stop'
Push-Location (Join-Path $PSScriptRoot '..')
try {
    $password = Read-Host 'Set a new Sevakund owner password (at least 12 characters)' -AsSecureString
    $confirm = Read-Host 'Repeat the owner password' -AsSecureString
    $env:SEVAKUND_OWNER_SETUP_PASSWORD = [System.Net.NetworkCredential]::new('', $password).Password
    if ($env:SEVAKUND_OWNER_SETUP_PASSWORD -cne [System.Net.NetworkCredential]::new('', $confirm).Password) { throw 'Passwords do not match.' }
    node database/setup-owner.mjs
} catch {
    Write-Host $_.Exception.Message
} finally {
    Remove-Item Env:SEVAKUND_OWNER_SETUP_PASSWORD -ErrorAction SilentlyContinue
    if ($password) { $password.Dispose() }
    if ($confirm) { $confirm.Dispose() }
    Pop-Location
    [void](Read-Host 'Press Enter to close')
}
