@echo off
title Stop FleetChallan Offline Server
echo Stopping FleetChallan offline background server...
set "STOPSCRIPT=%TEMP%\fc_stop_%RANDOM%.vbs"
> "%STOPSCRIPT%" echo Set wmi = GetObject("winmgmts:\\.\root\cimv2")
>> "%STOPSCRIPT%" echo Set procs = wmi.ExecQuery("SELECT ProcessId, CommandLine FROM Win32_Process WHERE Name = 'node.exe'")
>> "%STOPSCRIPT%" echo count = 0
>> "%STOPSCRIPT%" echo For Each p In procs
>> "%STOPSCRIPT%" echo   If Not IsNull(p.CommandLine) Then
>> "%STOPSCRIPT%" echo     If InStr(LCase(p.CommandLine), "offline-server.cjs") ^> 0 Then
>> "%STOPSCRIPT%" echo       p.Terminate()
>> "%STOPSCRIPT%" echo       count = count + 1
>> "%STOPSCRIPT%" echo     End If
>> "%STOPSCRIPT%" echo   End If
>> "%STOPSCRIPT%" echo Next
>> "%STOPSCRIPT%" echo WScript.Echo "Stopped " ^& count ^& " FleetChallan server process(es)."
cscript //nologo "%STOPSCRIPT%"
del /q "%STOPSCRIPT%" >nul 2>nul
timeout /t 2 /nobreak >nul 2>nul
