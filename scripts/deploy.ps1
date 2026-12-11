# Builds the app and uploads dist/ to the site's S3 bucket (served through CloudFront).
# Usage:  npm run deploy                      (bucket: $env:S3_BUCKET, else cwpark-dot-dev)
#         ./scripts/deploy.ps1 -Bucket my-bucket [-Profile myprofile]
#
# Upload order keeps the live site working mid-deploy: new files go up first, index.html
# (which points at them) next, and stale files are deleted last.
param(
    [string]$Bucket = $(if ($env:S3_BUCKET) { $env:S3_BUCKET } else { 'cwpark-dot-dev' }),
    [string]$Profile = $env:AWS_PROFILE
)
$ErrorActionPreference = 'Stop'

$awsArgs = @()
if ($Profile) { $awsArgs += @('--profile', $Profile) }

function Invoke-Aws {
    aws @args @awsArgs
    if ($LASTEXITCODE -ne 0) { throw "aws $($args[0..1] -join ' ') failed." }
}

Push-Location (Join-Path $PSScriptRoot '..')
try {
    npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Build failed.' }

    # 1. Built assets have content hashes in their names, so a file never changes: cache for a year.
    Invoke-Aws s3 sync dist/assets "s3://$Bucket/assets" `
        --cache-control 'public, max-age=31536000, immutable'

    # 2. Everything else from public/ (favicon, etc.) keeps its name across deploys: cache briefly.
    Invoke-Aws s3 sync dist "s3://$Bucket" --exclude 'assets/*' --exclude 'index.html' `
        --cache-control 'public, max-age=3600'

    # 3. index.html must always be revalidated so a new deploy shows up right away.
    Invoke-Aws s3 cp dist/index.html "s3://$Bucket/index.html" `
        --cache-control 'no-cache' --content-type 'text/html; charset=utf-8'

    # 4. Remove files from older deploys. Only now, after index.html points at the new ones.
    #    --size-only: everything was just uploaded, so sizes match and nothing is re-sent
    #    (a re-send would drop the cache headers set above); this pass only deletes.
    Invoke-Aws s3 sync dist "s3://$Bucket" --delete --size-only --exclude 'index.html'

    Write-Host "Deployed to s3://$Bucket"
}
finally { Pop-Location }
