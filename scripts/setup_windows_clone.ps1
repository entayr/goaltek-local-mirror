param(
  [string]$RepoUrl = "https://github.com/entayr/goaltek-local-mirror.git",
  [string]$CloneRoot = "C:\\Users\\Public",
  [string]$ProjectName = "goaltek-local-mirror",
  [string]$NodeVersion = "22.18.0"
)

$ErrorActionPreference = "Stop"

function Ensure-Folder($p) { if (!(Test-Path $p)) { New-Item -ItemType Directory -Path $p | Out-Null } }

Write-Host "→ Cloning repo"
Ensure-Folder $CloneRoot
Set-Location $CloneRoot
if (!(Test-Path "$CloneRoot\$ProjectName")) {
  git clone $RepoUrl
}
Set-Location "$CloneRoot\$ProjectName\frontend"

Write-Host "→ Installing NVM for Windows if missing"
$NvmHome = "C:\\nvm"
$NodeSymlink = "C:\\Program Files\\nodejs"

$NvmExe = "$NvmHome\\nvm.exe"

if (!(Test-Path $NvmExe)) {
  Invoke-WebRequest -Uri "https://github.com/coreybutler/nvm-windows/releases/latest/download/nvm-setup.exe" -OutFile "$env:TEMP\nvm-setup.exe"
  Start-Process "$env:TEMP\nvm-setup.exe" -ArgumentList "/SILENT" -Wait
  [System.Environment]::SetEnvironmentVariable("NVM_HOME", $NvmHome, "Machine")
  [System.Environment]::SetEnvironmentVariable("NVM_SYMLINK", $NodeSymlink, "Machine")
  Ensure-Folder $NvmHome
  Ensure-Folder $NodeSymlink
  $env:NVM_HOME = $NvmHome
  $env:NVM_SYMLINK = $NodeSymlink
}

$env:PATH = "$NvmHome;$NodeSymlink;$env:PATH"

Write-Host "→ Installing Node $NodeVersion"
& $NvmExe install $NodeVersion | Out-Null
& $NvmExe use $NodeVersion | Out-Null

Write-Host "node -v = " + (& "$NodeSymlink\node.exe" -v)
Write-Host "npm  -v = " + (& "$NodeSymlink\npm.cmd" -v)

Write-Host "→ npm install"
& "$NodeSymlink\npm.cmd" install

Write-Host "→ Start dev server on :3000"
& "$NodeSymlink\npm.cmd" run dev -- --port 3000
