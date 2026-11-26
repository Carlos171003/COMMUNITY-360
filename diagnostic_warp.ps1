Write-Host '=== Cloudflare WARP services ==='
Get-Service | Where-Object { $_.Name -match 'Cloudflare|WARP' } | Format-Table Name, Status, StartType

Write-Host "`n=== Network adapters ==="
Get-NetAdapter | Format-Table Name, Status, InterfaceDescription -AutoSize

Write-Host "`n=== Resolve DNS via Google ==="
Resolve-DnsName api.neon.tech -Server 8.8.8.8 -Type A
