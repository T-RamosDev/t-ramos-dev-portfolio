param(
  [switch]$SkipBuild,
  [switch]$ValidateOnly
)

$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$configPath = Join-Path $projectRoot "deploy.config.json"
$outputPath = Join-Path $projectRoot "out"

if (-not (Test-Path -LiteralPath $configPath -PathType Leaf)) {
  throw "Configuração de deploy não encontrada: $configPath"
}

$config = Get-Content -LiteralPath $configPath -Raw -Encoding UTF8 | ConvertFrom-Json

foreach ($property in @("host", "port", "user", "remotePath", "keyPath", "siteUrl")) {
  if (-not $config.$property) {
    throw "Campo obrigatório ausente em deploy.config.json: $property"
  }
}

if (-not (Test-Path -LiteralPath $config.keyPath -PathType Leaf)) {
  throw "Chave SSH não encontrada: $($config.keyPath)"
}

$scp = Get-Command "scp.exe" -ErrorAction Stop

if ($ValidateOnly) {
  Write-Host "Configuração válida."
  Write-Host "Destino: $($config.user)@$($config.host):$($config.remotePath)"
  Write-Host "Chave: $($config.keyPath)"
  exit 0
}

Push-Location $projectRoot
try {
  if (-not $SkipBuild) {
    Write-Host "Gerando export estático..."
    & pnpm.cmd run build
    if ($LASTEXITCODE -ne 0) {
      throw "O build falhou. O upload foi cancelado."
    }
  }

  $indexPath = Join-Path $outputPath "index.html"
  if (-not (Test-Path -LiteralPath $indexPath -PathType Leaf)) {
    throw "out/index.html não encontrado. Execute o build antes do upload."
  }

  $sources = @(
    Get-ChildItem -LiteralPath $outputPath -Force |
      Select-Object -ExpandProperty FullName
  )

  if ($sources.Count -eq 0) {
    throw "A pasta out está vazia."
  }

  $destination = "$($config.user)@$($config.host):$($config.remotePath)/"
  $arguments = @(
    "-r",
    "-P", [string]$config.port,
    "-i", [string]$config.keyPath,
    "-o", "StrictHostKeyChecking=accept-new",
    "-o", "ConnectTimeout=20"
  )

  Write-Host "Enviando $($sources.Count) itens para $($config.host)..."
  Write-Host "Digite a senha da chave SSH quando solicitado."
  & $scp.Source @arguments @sources $destination

  if ($LASTEXITCODE -ne 0) {
    throw "O upload SFTP falhou."
  }

  $separator = if ($config.siteUrl.Contains("?")) { "&" } else { "?" }
  $verificationUrl = "$($config.siteUrl)$($separator)deploy=$([DateTimeOffset]::UtcNow.ToUnixTimeSeconds())"
  $response = Invoke-WebRequest -Uri $verificationUrl -UseBasicParsing -TimeoutSec 30

  if ($response.StatusCode -ne 200) {
    throw "Upload concluído, mas o site respondeu com HTTP $($response.StatusCode)."
  }

  Write-Host "Deploy concluído: $($config.siteUrl)"
}
finally {
  Pop-Location
}
