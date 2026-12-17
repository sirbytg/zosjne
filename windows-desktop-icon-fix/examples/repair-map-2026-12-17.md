# 修复实例：2026-12-17 桌面快捷方式断链对照表

> 本机实例记录。软件安装目录当天从 `D:\文件夹2\` 整体迁移到 `D:\软件\`，桌面快捷方式仍指向旧绝对路径，导致图标变白。下表为旧目标路径 → 修复后新目标路径，仅作同类问题的对照参考。

| 快捷方式 | 旧目标路径 | 新目标路径 |
| --- | --- | --- |
| 7zFM | `D:\文件夹2\7-Zip\7zFM.exe` | `D:\软件\7-Zip\7zFM.exe` |
| 剪映专业版 | `D:\文件夹2\电脑剪映专业版 v6.0.1 免安装版\Jianying_Pro\JianyingPro.exe` | `D:\软件\电脑剪映专业版 v6.0.1 免安装版\Jianying_Pro\JianyingPro.exe` |
| BleachBit | `D:\文件夹2\BleachBit\bleachbit.exe` | `D:\软件\BleachBit\bleachbit.exe` |
| Everything | `D:\文件夹2\program\everything\Everything.exe` | `D:\软件\program\everything\Everything.exe` |
| PDFgear | `D:\文件夹2\PDFgear\PDFLauncher.exe` | `D:\软件\PDFgear\PDFLauncher.exe` |
| PyCharm | `D:\文件夹2\PyCharm 2025.3.2.1\bin\pycharm64.exe` | `D:\软件\PyCharm 2025.3.2.1\bin\pycharm64.exe` |
| TieZ | `D:\文件夹2\TieZ\tiez-app.exe` | `D:\软件\TieZ\tiez-app.exe` |
| Visual Studio Code | `D:\文件夹2\Microsoft VS Code\Code.exe` | `D:\软件\Microsoft VS Code\Code.exe` |
| Python学习 | `D:\文件夹\Python学习` | `D:\软件\Python学习` |
| Edge下载地址 | `E:\Microsoft Edge下载地址` | `E:\文件存放位置\Microsoft Edge下载地址` |
| 火绒应用商店 | `D:\文件夹2\Huorong\AppStore\bin\HrAppStoreNotify.exe` | `D:\软件\Huorong\AppStore\bin\HrAppStoreNotify.exe`（图标资源序号 `,10`，启动参数 `-c shortcut_desktop` 保留） |

## 处理备注

- 改写前已将原 `.lnk` 备份到本机 `lnk-backup` 目录，可回滚。
- 火绒应用商店的旧快捷方式位于公共桌面 `C:\Users\Public\Desktop`，权限锁定无法覆盖保存；改为在当前用户桌面新建同名修正版快捷方式，显示时用户桌面条目优先。
- 11 个快捷方式修复后目标路径全部验证存在；随后重建图标缓存并重启资源管理器，图标恢复正常。
