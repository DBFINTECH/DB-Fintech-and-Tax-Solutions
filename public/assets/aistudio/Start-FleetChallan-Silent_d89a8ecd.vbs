Option Explicit
Dim ws, fso, appDir, serverJs, procArch, wow64, arch, nodeExe, candidates, i, cmd, wmi, procs, p, alreadyRunning
Set ws = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
appDir = fso.GetParentFolderName(WScript.ScriptFullName)
serverJs = appDir & "\offline-server.cjs"

If Not fso.FileExists(serverJs) Then
  MsgBox "FleetChallan server file is missing at: " & serverJs & vbCrLf & "Please extract the ZIP file completely and re-run Install-FleetChallan-Win7-11.bat.", 16, "FleetChallan"
  WScript.Quit 1
End If

alreadyRunning = False
On Error Resume Next
Set wmi = GetObject("winmgmts:\\.\root\cimv2")
If Err.Number = 0 Then
  Set procs = wmi.ExecQuery("SELECT ProcessId, CommandLine FROM Win32_Process WHERE Name = 'node.exe'")
  For Each p In procs
    If Not IsNull(p.CommandLine) Then
      If InStr(LCase(p.CommandLine), "offline-server.cjs") > 0 Then alreadyRunning = True
    End If
  Next
End If
On Error GoTo 0

If Not alreadyRunning Then
  procArch = UCase(ws.ExpandEnvironmentStrings("%PROCESSOR_ARCHITECTURE%"))
  wow64 = UCase(ws.ExpandEnvironmentStrings("%PROCESSOR_ARCHITEW6432%"))
  arch = "x64"
  If arch = "auto" Then
    If InStr(procArch, "64") > 0 Or InStr(wow64, "64") > 0 Then
      arch = "x64"
    Else
      arch = "x86"
    End If
  End If

  candidates = Array( _
    appDir & "\runtime\" & arch & "\node.exe", _
    appDir & "\runtime\x86\node.exe", _
    appDir & "\runtime\x64\node.exe", _
    ws.ExpandEnvironmentStrings("%ProgramFiles%") & "\nodejs\node.exe", _
    ws.ExpandEnvironmentStrings("%ProgramFiles(x86)%") & "\nodejs\node.exe", _
    "C:\Program Files\nodejs\node.exe", _
    "C:\Program Files (x86)\nodejs\node.exe" _
  )

  nodeExe = ""
  For i = 0 To UBound(candidates)
    If InStr(candidates(i), "%") = 0 And fso.FileExists(candidates(i)) Then
      nodeExe = candidates(i)
      Exit For
    End If
  Next
  If nodeExe = "" Then nodeExe = "node.exe"

  ws.CurrentDirectory = appDir
  cmd = """" & nodeExe & """ """ & serverJs & """"
  ws.Run cmd, 0, False
  WScript.Sleep 1500
End If

ws.Run "http://127.0.0.1:3000", 1, False
