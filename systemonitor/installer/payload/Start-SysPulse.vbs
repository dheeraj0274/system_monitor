
Option Explicit

Dim shell, fso, root
Dim agentExe, nodeExe, serverFile, nodeFolder

Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

root = fso.GetParentFolderName(WScript.ScriptFullName)

agentExe = fso.BuildPath(root, "SysPulseAgent.exe")
nodeExe = fso.BuildPath(root, "runtime\node.exe")
serverFile = fso.BuildPath(root, "node-monitor\server.js")
nodeFolder = fso.BuildPath(root, "node-monitor")

If Not fso.FileExists(agentExe) Then
    MsgBox "SysPulseAgent.exe missing: " & agentExe
    WScript.Quit 1
End If

If Not fso.FileExists(nodeExe) Then
    MsgBox "Node.exe missing: " & nodeExe
    WScript.Quit 1
End If

If Not fso.FileExists(serverFile) Then
    MsgBox "server.js missing: " & serverFile
    WScript.Quit 1
End If

shell.CurrentDirectory = root

' Start Python metrics agent
shell.Run """" & agentExe & """", 0, False

' Start Node.js backend from its own folder
shell.CurrentDirectory = nodeFolder
shell.Run """" & nodeExe & """ """ & serverFile & """", 0, False

Set shell = Nothing
Set fso = Nothing
