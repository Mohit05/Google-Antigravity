$url = "https://nodejs.org/dist/v22.23.1/node-v22.23.1-win-x64.zip"
$zipFile = Join-Path $PSScriptRoot "node.zip"
$destDir = Join-Path $PSScriptRoot "node"

Write-Host "Downloading Node.js..."
Invoke-WebRequest -Uri $url -OutFile $zipFile -UseBasicParsing

Write-Host "Extracting Node.js..."
if (Test-Path $destDir) {
    Remove-Item $destDir -Recurse -Force
}
Expand-Archive -Path $zipFile -DestinationPath $destDir

Write-Host "Cleaning up zip file..."
Remove-Item $zipFile

# Let's locate node.exe and npm
$nodeFolder = Get-ChildItem -Path $destDir -Directory | Select-Object -First 1
$nodeExePath = Join-Path $nodeFolder.FullName "node.exe"
$npmCmdPath = Join-Path $nodeFolder.FullName "npm.cmd"

Write-Host "Testing Node installation..."
Write-Host "Node: $nodeExePath"
Write-Host "NPM: $npmCmdPath"

& $nodeExePath --version
& $npmCmdPath --version

Write-Host "Node.js setup completed successfully!"
