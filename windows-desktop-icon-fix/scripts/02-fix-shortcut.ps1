<#
.SYNOPSIS
  备份并修正单个桌面快捷方式的目标路径、工作目录和图标路径。

.PARAMETER LnkPath
  快捷方式 .lnk 的完整路径。

.PARAMETER TargetPath
  修复后的程序或文件夹完整路径。

.PARAMETER WorkingDirectory
  工作目录；不传时保留原值。

.PARAMETER IconLocation
  图标路径与资源序号，例如 "D:\app\app.exe,0"；不传时保留原图标。

.PARAMETER Arguments
  启动参数；必须与原快捷方式保持一致，不要丢失。

.PARAMETER BackupDir
  原快捷方式备份目录，默认放在脚本上级目录的 lnk-backup 文件夹。

.EXAMPLE
  .\02-fix-shortcut.ps1 `
    -LnkPath "$env:USERPROFILE\Desktop\7-Zip.lnk" `
    -TargetPath "D:\软件\7-Zip\7zFM.exe" `
    -WorkingDirectory "D:\软件\7-Zip" `
    -IconLocation "D:\软件\7-Zip\7zFM.exe,0"
#>
param(
  [Parameter(Mandatory = $true)][string]$LnkPath,
  [Parameter(Mandatory = $true)][string]$TargetPath,
  [string]$WorkingDirectory,
  [string]$IconLocation,
  [string]$Arguments,
  [string]$BackupDir
)

$ErrorActionPreference = 'Stop'

if (-not (Test-Path -LiteralPath $LnkPath)) { throw "快捷方式不存在: $LnkPath" }
if (-not (Test-Path -LiteralPath $TargetPath)) {
  Write-Warning "目标路径尚不存在，仍按指定值写入: $TargetPath"
}

if (-not $BackupDir) { $BackupDir = Join-Path $PSScriptRoot '..\lnk-backup' }
New-Item -ItemType Directory -Force -Path $BackupDir | Out-Null
$BackupDir = (Resolve-Path -Path $BackupDir).Path

$backupFile = Join-Path $BackupDir ([IO.Path]::GetFileName($LnkPath))
Copy-Item -LiteralPath $LnkPath -Destination $backupFile -Force

$ws = New-Object -ComObject WScript.Shell
$sc = $ws.CreateShortcut($LnkPath)
$sc.TargetPath = $TargetPath
if ($WorkingDirectory) { $sc.WorkingDirectory = $WorkingDirectory }
if ($IconLocation) { $sc.IconLocation = $IconLocation }
if ($PSBoundParameters.ContainsKey('Arguments')) { $sc.Arguments = $Arguments }
$sc.Save()

Write-Output "已修复: $LnkPath  ->  $TargetPath"
Write-Output "原文件备份: $backupFile"
