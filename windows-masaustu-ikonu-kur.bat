@echo off
chcp 65001 >nul
set "APP_DIR=%~dp0"
set "APP_DIR=%APP_DIR:~0,-1%"

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$WshShell = New-Object -ComObject WScript.Shell; " ^
  "$Desktop = [Environment]::GetFolderPath('Desktop'); " ^
  "$Shortcut = $WshShell.CreateShortcut((Join-Path $Desktop '11. Sinif Cografya Atlasi.lnk')); " ^
  "$Shortcut.TargetPath = '%APP_DIR%\index.html'; " ^
  "$Shortcut.WorkingDirectory = '%APP_DIR%'; " ^
  "$Shortcut.IconLocation = '%APP_DIR%\icons\favicon.ico,0'; " ^
  "$Shortcut.Description = '11. Sinif Cografya Etkilesimli Atlas - Habibullah Ustun Kiz AIHL | Salih Gokmen'; " ^
  "$Shortcut.Save()"

echo.
echo [OK] "11. Sinif Cografya Atlasi" masaustu ikonu olusturuldu!
pause
