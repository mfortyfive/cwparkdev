# Builds the app and uploads dist/ to an S3 bucket.
# Usage:  npm run deploy                      (uses $env:S3_BUCKET)
#         ./scripts/deploy.ps1 -Bucket my-bucket [-Profile myprofile]
param(
    [string]$Bucket = $env:S3_BUCKET,
    [string]$Profile = $env:AWS_PROFILE
)
$ErrorActionPreference = 'Stop'

if (-not $Bucket) { throw 'Set S3_BUCKET or pass -Bucket <name>.' }
$awsArgs = @()
if ($Profile) { $awsArgs += @('--profile', $Profile) }

Push-Location (Join-Path $PSScriptRoot '..')
try {
    npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Build failed.' }

    # Hashed assets never change: cache them for a year.
    aws s3 sync dist "s3://$Bucket" --delete --exclude 'index.html' `
        --cache-control 'public, max-age=31536000, immutable' @awsArgs
    if ($LASTEXITCODE -ne 0) { throw 'Asset upload failed.' }

    # index.html must always be revalidated so new deploys show up.
    aws s3 cp dist/index.html "s3://$Bucket/index.html" `
        --cache-control 'no-cache' --content-type 'text/html' @awsArgs
    if ($LASTEXITCODE -ne 0) { throw 'index.html upload failed.' }

    Write-Host "Deployed to s3://$Bucket"
}
finally { Pop-Location }
