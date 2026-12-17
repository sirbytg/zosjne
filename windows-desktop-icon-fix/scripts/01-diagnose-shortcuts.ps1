<#
.SYNOPSIS
  只读扫描桌面快捷方式，检查目标路径与图标资源是否有效。

.DESCRIPTION
  扫描当前用户桌面和公共桌面的 .lnk，输出 TargetExists / IconExists 状态。
  本脚本不修改任何文件。

.PARAMETER CsvPath
  可选：将结果导出为 CSV 文件。

.EXAMPLE
  .\01-diagnose-shortcuts.ps1
  .\01-diagnose-shortcuts.ps1 -CsvPath .\shortcuts.csv
#>
param(
  [string]$CsvPath
)

$ErrorActionPreference = 'Stop'

$ws = New-Object -ComObject WScript.Shell
$desktops = @([Environment]::GetFolderPath('Desktop'), "$env:PUBLIC\Desktop")

$rows = foreach ($d in $desktops) {
  Get-ChildItem $d -Filter *.lnk -ErrorAction SilentlyContinue | ForEach-Object {
    $sc = $ws.CreateShortcut($_.FullName)
    $iconFile = ($sc.IconLocation -split ',')[0]
    [PSCustomObject]@{
      Name         = $_.Name
      Location     = $d
      TargetExists = if ($sc.TargetPath) { Test-Path -LiteralPath $sc.TargetPath } else { $false }
      Target       = $sc.TargetPath
      WorkDir      = $sc.WorkingDirectory
      Icon         = $sc.IconLocation
      IconExists   = if ($iconFile) { Test-Path -LiteralPath $iconFile } else { 'default' }
      Arguments    = $sc.Arguments
    }
  }
}

$rows | Sort-Object Name | Format-Table -AutoSize -Wrap

if ($CsvPath) {
  $rows | Export-Csv -LiteralPath $CsvPath -NoTypeInformation -Encoding UTF8
  Write-Output "结果已导出: $CsvPath"
}
