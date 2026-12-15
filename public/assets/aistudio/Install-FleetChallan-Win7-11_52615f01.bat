@echo off
setlocal EnableDelayedExpansion
title FleetChallan Offline Installer (Windows 7 - Windows 11 32/64-bit)
cd /d "%~dp0"
echo ========================================================================
echo   FLEETCHALLAN - OFFLINE DESKTOP INSTALLER (WINDOWS 7 SP1 TO WIN 11)
echo   Edition       : Windows 7-11 64-bit (x64)
echo   Registered To : Demo Fleet Operator
echo   Contact       : demo@example.com / 0000000000
echo   Developer     : Vaibhav Balde (vaibhave.balde@gmail.com)
echo ========================================================================
echo.

REM --- 1. Detect Windows CPU Architecture (32-bit x86 vs 64-bit x64) ---
set "TARGET_ARCH=x64"
if /I "%~1"=="x86" set "TARGET_ARCH=x86"
if /I "%~1"=="x64" set "TARGET_ARCH=x64"
set "DETECTED_ARCH=x86"
if /I "%PROCESSOR_ARCHITECTURE%"=="AMD64" set "DETECTED_ARCH=x64"
if /I "%PROCESSOR_ARCHITEW6432%"=="AMD64" set "DETECTED_ARCH=x64"
if /I "%PROCESSOR_ARCHITECTURE%"=="ARM64" set "DETECTED_ARCH=x64"
if /I "%TARGET_ARCH%"=="auto" set "TARGET_ARCH=%DETECTED_ARCH%"

set "IS_WIN7=0"
ver | findstr /C:"6.1." >nul && set "IS_WIN7=1"
echo [INFO] Detected Windows OS Architecture : %DETECTED_ARCH% (Install Target: %TARGET_ARCH%)
if "%IS_WIN7%"=="1" echo [INFO] Windows 7 SP1 detected - using zero-dependency Win7 offline mode.

REM --- 2. Locate Portable or System Node.js Runtime (NO npm install needed!) ---
set "NODE_BIN="
if exist "%~dp0runtime\%TARGET_ARCH%\node.exe" set "NODE_BIN=%~dp0runtime\%TARGET_ARCH%\node.exe"
if not defined NODE_BIN if exist "%~dp0runtime\x86\node.exe" set "NODE_BIN=%~dp0runtime\x86\node.exe"
if not defined NODE_BIN if exist "%~dp0runtime\x64\node.exe" set "NODE_BIN=%~dp0runtime\x64\node.exe"
if not defined NODE_BIN (
  for /f "delims=" %%I in ('where node 2^>nul') do (
    if not defined NODE_BIN set "NODE_BIN=%%I"
  )
)
if not defined NODE_BIN if exist "%ProgramFiles%\nodejs\node.exe" set "NODE_BIN=%ProgramFiles%\nodejs\node.exe"
if not defined NODE_BIN if exist "%ProgramFiles(x86)%\nodejs\node.exe" set "NODE_BIN=%ProgramFiles(x86)%\nodejs\node.exe"

if not defined NODE_BIN (
  echo.
  echo [ACTION REQUIRED] Node.js runtime was not found on this PC.
  echo FleetChallan requires ZERO npm install, only a one-time Node.js runtime:
  echo.
  if "%IS_WIN7%"=="1" (
    if /I "%TARGET_ARCH%"=="x64" (
      echo   Windows 7 64-bit ^(x64^): https://nodejs.org/dist/v13.14.0/node-v13.14.0-x64.msi
    ) else (
      echo   Windows 7 32-bit ^(x86^): https://nodejs.org/dist/v13.14.0/node-v13.14.0-x86.msi
    )
  ) else (
    if /I "%TARGET_ARCH%"=="x64" (
      echo   Windows 8.1/10/11 64-bit ^(x64^): https://nodejs.org/dist/v20.18.1/node-v20.18.1-x64.msi
    ) else (
      echo   Windows 8.1/10/11 32-bit ^(x86^): https://nodejs.org/dist/v20.18.1/node-v20.18.1-x86.msi
    )
  )
  echo.
  echo Or copy a portable node.exe into runtime\%TARGET_ARCH%\node.exe and re-run.
  echo.
  pause
  exit /b 1
)
echo [OK] Runtime found: %NODE_BIN%

REM --- 0. Verify Installer Was Extracted (Not Run Directly Inside a ZIP Preview) ---
if not exist "%~dp0offline-server.cjs" (
  echo.
  echo [ERROR] Please EXTRACT the downloaded ZIP archive before running Setup!
  echo Right-click the .zip file ^> click "Extract All..." ^> open the extracted folder
  echo and run Install-FleetChallan-Win7-11.bat again.
  echo.
  pause
  exit /b 1
)
if not exist "%~dp0Start-FleetChallan-Silent.vbs" (
  echo [ERROR] Companion file Start-FleetChallan-Silent.vbs missing. Extract the full ZIP first.
  pause
  exit /b 1
)

REM --- 2B. Mandatory Legal Terms, Liability Disclaimer & Dependency Consent (India) ---
set "CONSENT_OK=0"
if /I "%~1"=="/ACCEPT" set "CONSENT_OK=1"
if /I "%~2"=="/ACCEPT" set "CONSENT_OK=1"
if "%CONSENT_OK%"=="0" (
  echo.
  echo ========================================================================
  echo   TERMS, LIABILITY DISCLAIMER ^& DEPENDENCY CONSENT ^(REPUBLIC OF INDIA^)
  echo ========================================================================
  echo   Creator/Developer: Vaibhav Balde ^(vaibhave.balde@gmail.com^)
  echo   1. Provided AS-IS with zero warranties ^(Indian Contract Act 1872 / IT Act 2000^).
  echo   2. Explicit consent granted for local storage, OS APIs, HTTPS portals ^& Node.js.
  echo   3. Creator/Developer has ZERO liability for user acts, misuse, data loss, or fines
  echo      ^(aggregate cap INR 1,000^). User fully indemnifies Creator/Developer ^(Sec 124-125^).
  echo   4. Full legal text is in TERMS-AND-CONSENT-INDIA.txt.
  echo.
  set /p "USER_AGREE=Type ACCEPT and press Enter to agree and install (anything else cancels): "
  if /I not "!USER_AGREE!"=="ACCEPT" (
    echo [CANCELLED] Installation aborted because Terms ^& Consent were not accepted.
    pause
    exit /b 1
  )
)

REM --- 3. Install to Per-User AppData Folder (Works on Win7-11 without Admin UAC) ---
set "INSTALL_DIR=%LOCALAPPDATA%\FleetChallan"
if "%LOCALAPPDATA%"=="" set "INSTALL_DIR=%USERPROFILE%\FleetChallan"
if exist "%~dp0Stop-FleetChallan.bat" call "%~dp0Stop-FleetChallan.bat" >nul 2>nul
echo [1/4] Installing files to "%INSTALL_DIR%" ...
if not exist "%INSTALL_DIR%" mkdir "%INSTALL_DIR%"
if not exist "%INSTALL_DIR%\dist" mkdir "%INSTALL_DIR%\dist"
if not exist "%INSTALL_DIR%\data" mkdir "%INSTALL_DIR%\data"

copy /Y "%~dp0offline-server.cjs" "%INSTALL_DIR%\offline-server.cjs" >nul
copy /Y "%~dp0Start-FleetChallan-Silent.vbs" "%INSTALL_DIR%\Start-FleetChallan-Silent.vbs" >nul
copy /Y "%~dp0Start-FleetChallan-Console.bat" "%INSTALL_DIR%\Start-FleetChallan-Console.bat" >nul
copy /Y "%~dp0Stop-FleetChallan.bat" "%INSTALL_DIR%\Stop-FleetChallan.bat" >nul
copy /Y "%~dp0Uninstall-FleetChallan.bat" "%INSTALL_DIR%\Uninstall-FleetChallan.bat" >nul
if exist "%~dp0Launch-FleetChallan-Online-Web.url" copy /Y "%~dp0Launch-FleetChallan-Online-Web.url" "%INSTALL_DIR%\Launch-FleetChallan-Online-Web.url" >nul
if exist "%~dp0.env.example" copy /Y "%~dp0.env.example" "%INSTALL_DIR%\.env.example" >nul
if exist "%~dp0INSTALLER-MANIFEST.json" copy /Y "%~dp0INSTALLER-MANIFEST.json" "%INSTALL_DIR%\INSTALLER-MANIFEST.json" >nul
if exist "%~dp0README-WINDOWS-7-11-OFFLINE.txt" copy /Y "%~dp0README-WINDOWS-7-11-OFFLINE.txt" "%INSTALL_DIR%\README-WINDOWS-7-11-OFFLINE.txt" >nul
if exist "%~dp0TERMS-AND-CONSENT-INDIA.txt" copy /Y "%~dp0TERMS-AND-CONSENT-INDIA.txt" "%INSTALL_DIR%\TERMS-AND-CONSENT-INDIA.txt" >nul
if not exist "%INSTALL_DIR%\.env" if exist "%~dp0.env.example" copy /Y "%~dp0.env.example" "%INSTALL_DIR%\.env" >nul

echo [2/4] Copying prebuilt web interface with all 42 Traffic ^& RTO portals (zero npm install)...
if exist "%~dp0dist" xcopy /E /I /Y /Q "%~dp0dist\*" "%INSTALL_DIR%\dist\" >nul
if exist "%~dp0chrome-autofill-extension" xcopy /E /I /Y /Q "%~dp0chrome-autofill-extension\*" "%INSTALL_DIR%\chrome-autofill-extension\" >nul
if exist "%~dp0runtime" xcopy /E /I /Y /Q "%~dp0runtime\*" "%INSTALL_DIR%\runtime\" >nul

REM Preserve existing fleet database if already installed
if not exist "%INSTALL_DIR%\data\fleet-store.json" (
  if exist "%~dp0data\fleet-store.json" copy /Y "%~dp0data\fleet-store.json" "%INSTALL_DIR%\data\fleet-store.json" >nul
)

echo [3/4] Creating Desktop and Start Menu shortcuts (Win7-11 native VBScript)...
set "MKSC=%TEMP%\fc_mkshortcut_%RANDOM%.vbs"
> "%MKSC%" echo Set ws = CreateObject("WScript.Shell")
>> "%MKSC%" echo Set fso = CreateObject("Scripting.FileSystemObject")
>> "%MKSC%" echo installDir = "%INSTALL_DIR%"
>> "%MKSC%" echo wscriptExe = ws.ExpandEnvironmentStrings("%%SystemRoot%%") ^& "\System32\wscript.exe"
>> "%MKSC%" echo iconLoc = ws.ExpandEnvironmentStrings("%%SystemRoot%%") ^& "\System32\shell32.dll,13"
>> "%MKSC%" echo vbsFile = installDir ^& "\Start-FleetChallan-Silent.vbs"
>> "%MKSC%" echo Set d = ws.CreateShortcut(ws.SpecialFolders("Desktop") ^& "\FleetChallan.lnk")
>> "%MKSC%" echo If fso.FileExists(vbsFile) Then
>> "%MKSC%" echo   d.TargetPath = wscriptExe
>> "%MKSC%" echo   d.Arguments = """" ^& vbsFile ^& """"
>> "%MKSC%" echo Else
>> "%MKSC%" echo   d.TargetPath = installDir ^& "\Start-FleetChallan-Console.bat"
>> "%MKSC%" echo End If
>> "%MKSC%" echo d.WorkingDirectory = installDir
>> "%MKSC%" echo d.Description = "FleetChallan Offline Installed / Online Workable"
>> "%MKSC%" echo d.IconLocation = iconLoc
>> "%MKSC%" echo d.Save
>> "%MKSC%" echo If fso.FileExists(installDir ^& "\Launch-FleetChallan-Online-Web.url") Then fso.CopyFile installDir ^& "\Launch-FleetChallan-Online-Web.url", ws.SpecialFolders("Desktop") ^& "\FleetChallan (Online Web).url", True
>> "%MKSC%" echo sm = ws.SpecialFolders("Programs") ^& "\FleetChallan"
>> "%MKSC%" echo If Not fso.FolderExists(sm) Then fso.CreateFolder(sm)
>> "%MKSC%" echo Set s1 = ws.CreateShortcut(sm ^& "\FleetChallan.lnk")
>> "%MKSC%" echo If fso.FileExists(vbsFile) Then
>> "%MKSC%" echo   s1.TargetPath = wscriptExe
>> "%MKSC%" echo   s1.Arguments = """" ^& vbsFile ^& """"
>> "%MKSC%" echo Else
>> "%MKSC%" echo   s1.TargetPath = installDir ^& "\Start-FleetChallan-Console.bat"
>> "%MKSC%" echo End If
>> "%MKSC%" echo s1.WorkingDirectory = installDir
>> "%MKSC%" echo s1.IconLocation = iconLoc
>> "%MKSC%" echo s1.Save
>> "%MKSC%" echo Set s2 = ws.CreateShortcut(sm ^& "\Stop FleetChallan.lnk")
>> "%MKSC%" echo s2.TargetPath = installDir ^& "\Stop-FleetChallan.bat"
>> "%MKSC%" echo s2.WorkingDirectory = installDir
>> "%MKSC%" echo s2.Save
>> "%MKSC%" echo Set s3 = ws.CreateShortcut(sm ^& "\Uninstall FleetChallan.lnk")
>> "%MKSC%" echo s3.TargetPath = installDir ^& "\Uninstall-FleetChallan.bat"
>> "%MKSC%" echo s3.WorkingDirectory = installDir
>> "%MKSC%" echo s3.Save
cscript //nologo "%MKSC%"
del /q "%MKSC%" >nul 2>nul

echo [4/4] Configuring Multi-System LAN Access (Port 3000) ^& Launching FleetChallan...
netsh advfirewall firewall delete rule name="FleetChallan Multi-System LAN (Port 3000)" >nul 2>nul
netsh advfirewall firewall add rule name="FleetChallan Multi-System LAN (Port 3000)" dir=in action=allow protocol=TCP localport=3000 profile=private,domain >nul 2>nul
set "LAN_IP="
for /f "tokens=2 delims=:" %%I in ('ipconfig ^| findstr /i "IPv4"') do (
  if not defined LAN_IP set "LAN_IP=%%I"
)
if defined LAN_IP set "LAN_IP=%LAN_IP: =%"
if exist "%INSTALL_DIR%\Start-FleetChallan-Silent.vbs" (
  "%SystemRoot%\System32\wscript.exe" "%INSTALL_DIR%\Start-FleetChallan-Silent.vbs"
) else (
  start "" "%INSTALL_DIR%\Start-FleetChallan-Console.bat"
)
echo.
echo ========================================================================
echo   Installation Complete! (Multi-System LAN Network Ready)
echo   Installed Folder : %INSTALL_DIR%
echo   Desktop Shortcut : FleetChallan (+ Online Web shortcut)
echo   This PC URL      : http://127.0.0.1:3000
if defined LAN_IP echo   Other PCs / LAN  : http://%LAN_IP%:3000
echo ========================================================================
echo.
pause
