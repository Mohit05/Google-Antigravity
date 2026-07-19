$nodeDir = "C:\Users\mhtgu\Downloads\cubist-ai\node\node-v22.23.1-win-x64"
$env:PATH = "$nodeDir;" + $env:PATH

Write-Host "Installing dependencies with strict-ssl=false..."
npm install --strict-ssl=false --no-audit --no-fund

Write-Host "Starting the dev server..."
npm run dev
