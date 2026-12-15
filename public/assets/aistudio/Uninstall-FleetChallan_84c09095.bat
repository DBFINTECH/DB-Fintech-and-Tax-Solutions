@echo off
setlocal
title Uninstall FleetChallan Offline
echo ========================================================================
echo   FleetChallan - Clean Uninstaller (Windows 7 - Windows 11)
echo ========================================================================
if exist "%~dp0Stop-FleetChallan.bat" call "%~dp0Stop-FleetChallan.bat"
set "INSTALL_DIR=%LOCALAPPDATA%\FleetChallan"
if "%LOCALAPPDATA%"=="" set "INSTALL_DIR=%USERPROFILE%\FleetChallan"
if exist "%INSTALL_DIR%\data\fleet-store.json" (
  copy /Y "%INSTALL_DIR%\data\fleet-store.json" "%USERPROFILE%\Desktop\FleetChallan-Data-Backup.json" >nul 2>nul
  echo [BACKUP] Saved your fleet database to Desktop\FleetChallan-Data-Backup.json
)
set "CLEANSC=%TEMP%\fc_rmshortcut_%RANDOM%.vbs"
> "%CLEANSC%" echo Set ws = CreateObject("WScript.Shell")
>> "%CLEANSC%" echo Set fso = CreateObject("Scripting.FileSystemObject")
>> "%CLEANSC%" echo d = ws.SpecialFolders("Desktop") ^& "\FleetChallan.lnk"
>> "%CLEANSC%" echo If fso.FileExists(d) Then fso.DeleteFile d, True
>> "%CLEANSC%" echo sm = ws.SpecialFolders("Programs") ^& "\FleetChallan"
>> "%CLEANSC%" echo If fso.FolderExists(sm) Then fso.DeleteFolder sm, True
cscript //nologo "%CLEANSC%"
del /q "%CLEANSC%" >nul 2>nul
echo Removed Desktop and Start Menu shortcuts.
echo You may now delete "%INSTALL_DIR%" if you no longer need it.
pause
