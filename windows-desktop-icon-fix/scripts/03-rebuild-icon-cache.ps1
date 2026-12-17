<#
.SYNOPSIS
  重建 Windows 图标缓存并重启资源管理器。

.DESCRIPTION
  结束 explorer、删除 IconCache.db 与 iconcache_*.db、重启 explorer 并刷新图标。
  桌面和任务栏会短暂消失后自动恢复，属正常现象。
#>

$ErrorActionPreference = 'Continue'

Stop-Process -Name explorer -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 1

Remove-Item -LiteralPath "$env:LOCALAPPDATA\IconCache.db" -Force -ErrorAction SilentlyContinue
Remove-Item -LiteralPath "$env:LOCALAPPDATA\Microsoft\Windows\Explorer\iconcache_*.db" -Force -ErrorAction SilentlyContinue

Start-Sleep -Seconds 1
Start-Process explorer.exe
& ie4uinit.exe -show

Write-Output '图标缓存已重建，资源管理器已重启。'
