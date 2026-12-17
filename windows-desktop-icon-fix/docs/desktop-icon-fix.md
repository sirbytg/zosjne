# Windows 桌面快捷方式图标变白：排查与修复手册

记录桌面快捷方式图标变白（空白白纸图标）的完整排查过程、修复方法和预防要点，可复用于同类问题。配套脚本见 `../scripts/`。

## 一、现象与两种成因

重启后桌面部分快捷方式变成空白白纸图标，双击打开程序后图标又恢复正常。这类问题有两种独立成因，修复前必须先区分：

| 成因 | 判断方法 | 典型表现 |
| --- | --- | --- |
| 快捷方式断链（目标路径失效） | 检查 `.lnk` 指向的程序文件是否存在；目标不存在即为断链 | 图标空白；双击时系统自动解析到新位置后才刷新出正确图标 |
| 图标缓存损坏 | 目标文件都存在，仍显示空白；删除缓存数据库重启资源管理器后恢复 | 所有图标偶发空白，与程序移动无关 |

如果根因是软件目录迁移导致的断链，图标缓存只是叠加因素，单纯清缓存无法根治断链。

## 二、典型根因

软件安装目录被整体移动（例如从 `D:\文件夹2\` 迁到 `D:\软件\`），另外的文件夹快捷方式也可能改了位置。桌面快捷方式记录的还是旧绝对路径：目标文件找不到时，Windows 无法从程序 exe 提取图标，只能显示默认空白白纸图标；双击时 Shell Link 自动解析到新位置并重新关联，所以看起来"点开就恢复"。

## 三、排查步骤（PowerShell）

### 1. 检查所有桌面快捷方式的目标与图标是否有效

同时扫描当前用户桌面和公共桌面（`C:\Users\Public\Desktop`），读取快捷方式的目标路径、工作目录、图标路径，并逐一检查文件是否存在。可直接运行 `scripts/01-diagnose-shortcuts.ps1`，等价逻辑如下：

```powershell
$ws = New-Object -ComObject WScript.Shell
$desktops = @([Environment]::GetFolderPath('Desktop'), "$env:PUBLIC\Desktop")

$rows = foreach ($d in $desktops) {
  Get-ChildItem $d -Filter *.lnk | ForEach-Object {
    $sc = $ws.CreateShortcut($_.FullName)
    $iconFile = ($sc.IconLocation -split ',')[0]
    [PSCustomObject]@{
      Name          = $_.Name
      TargetExists  = if ($sc.TargetPath) { Test-Path -LiteralPath $sc.TargetPath } else { $false }
      Target        = $sc.TargetPath
      IconExists    = if ($iconFile) { Test-Path -LiteralPath $iconFile } else { 'default（取自 exe）' }
    }
  }
}
$rows | Sort-Object Name | Format-Table -AutoSize -Wrap
```

`TargetExists` 为 `False` 的条目即为断链快捷方式；`IconExists` 为 `False` 表示图标引用的 ico/exe 资源已丢失。

### 2. 在磁盘上定位程序的新位置

根据快捷方式名或 exe 文件名，在程序所在盘符搜索被移动后的真实路径：

```powershell
$names = '7zFM.exe', 'JianyingPro.exe', 'Code.exe', 'pycharm64.exe'
foreach ($n in $names) {
  $hit = Get-ChildItem D:\, E:\ -Recurse -Filter $n -ErrorAction SilentlyContinue |
         Select-Object -First 1 -ExpandProperty FullName
  Write-Output ("{0} => {1}" -f $n, ($(if ($hit) { $hit } else { 'NOT FOUND' })))
}
```

### 3. 确认图标缓存文件状态

图标缓存数据库位于：

- `%LOCALAPPDATA%\IconCache.db`
- `%LOCALAPPDATA%\Microsoft\Windows\Explorer\iconcache_*.db`

断链修复后如果图标仍是空白，才需要清理这组缓存。

## 四、修复步骤

### 1. 备份原快捷方式

改写 `.lnk` 前先复制到备份目录，便于回滚（修复脚本 `02-fix-shortcut.ps1` 会自动完成备份）：

```powershell
$backup = '备份目录绝对路径'
New-Item -ItemType Directory -Force -Path $backup | Out-Null
Copy-Item -LiteralPath $lnkPath -Destination (Join-Path $backup $lnkName) -Force
```

### 2. 修正快捷方式的目标、工作目录和图标路径

用 `WScript.Shell` 打开快捷方式，改写三个字段后保存：

```powershell
$ws = New-Object -ComObject WScript.Shell
$sc = $ws.CreateShortcut($lnkPath)
$sc.TargetPath       = 'D:\软件\程序目录\app.exe'
$sc.WorkingDirectory = 'D:\软件\程序目录'
$sc.IconLocation     = 'D:\软件\程序目录\app.exe,0'
$sc.Arguments       = '-c shortcut_desktop'   # 原启动参数保留不改
$sc.Save()
```

注意：启动参数 `Arguments` 必须原样保留，只改路径相关字段。图标路径中的 `,0` / `,10` 是资源序号，需与原快捷方式保持一致。

### 3. 公共桌面快捷方式权限不足时的处理

创建在 `C:\Users\Public\Desktop` 的快捷方式由系统或安全软件生成，当前用户通常只有读取和删除权限、无法覆盖保存（报错"无法保存快捷方式"）。处理办法：

1. 在当前用户桌面新建同名快捷方式，填入修正后的目标、参数和图标；
2. Windows 合并显示桌面时，用户桌面条目优先于公共桌面同名条目，旧条目不显示；
3. 公共桌面旧文件如 ACL 允许删除可直接删除，删不掉保留也不影响使用。

### 4. 重建图标缓存

断链修正后，若残留空白图标，结束资源管理器、删除缓存数据库、再重启（脚本 `03-rebuild-icon-cache.ps1`）：

```powershell
Stop-Process -Name explorer -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 1

Remove-Item -LiteralPath "$env:LOCALAPPDATA\IconCache.db" -Force -ErrorAction SilentlyContinue
Remove-Item -LiteralPath "$env:LOCALAPPDATA\Microsoft\Windows\Explorer\iconcache_*.db" -Force -ErrorAction SilentlyContinue

Start-Sleep -Seconds 1
Start-Process explorer.exe
& ie4uinit.exe -show
```

执行时桌面和任务栏会短暂消失后自动恢复，属正常现象。少量缓存数据库被资源管理器占用无法删除不影响结果，重启后系统会重建。

## 五、预防与复发提醒

- 不要直接剪切移动软件安装目录，尤其是写过注册表、有文件关联和服务的程序。移动后除桌面快捷方式外，开始菜单、文件关联、卸载信息、组件路径也会一起断链。
- 确实需要迁移软件时，优先卸载后重装到新目录，或使用正规的软件搬家工具；迁移完成后检查桌面、开始菜单快捷方式是否仍指向有效路径。
- 绿色软件移动目录后，手动更新快捷方式的目标路径、工作目录和图标路径，而不是只靠系统自动解析。
- 个别图标残留空白时，先按 `F5` 刷新桌面；无效再按第四节第 4 步重建图标缓存。
- 若问题在重启后反复出现，先排查是否有程序目录被安全软件、同步盘或清理工具自动移动，缓存损坏只是表象。
