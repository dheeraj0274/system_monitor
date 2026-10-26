
#define MyAppName "SysPulse"
#define MyAppVersion "0.1.0"

[Setup]
AppId={{7F4B8C2D-9A61-4E32-B7D5-1A8F63C92041}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
DefaultDirName={localappdata}\Programs\SysPulse
DefaultGroupName=SysPulse
PrivilegesRequired=lowest
OutputDir=output
OutputBaseFilename=SysPulseSetup
UninstallDisplayIcon={app}\SysPulseAgent.exe
ArchitecturesInstallIn64BitMode=x64
WizardStyle=modern
CloseApplications=no

[Tasks]
Name: "startup"; Description: "Start SysPulse automatically when I sign in to Windows"; Flags: unchecked

[Files]
Source: "payload\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\Start SysPulse"; Filename: "{sys}\wscript.exe"; Parameters: """{app}\Start-SysPulse.vbs"""
Name: "{group}\Uninstall SysPulse"; Filename: "{uninstallexe}"
Name: "{userdesktop}\SysPulse"; Filename: "{sys}\wscript.exe"; Parameters: """{app}\Start-SysPulse.vbs"""; Tasks: startup
Name: "{userstartup}\SysPulse"; Filename: "{sys}\wscript.exe"; Parameters: """{app}\Start-SysPulse.vbs"""; Tasks: startup

[Run]
Filename: "{sys}\wscript.exe"; Parameters: """{app}\Start-SysPulse.vbs"""; Description: "Start SysPulse now"; Flags: postinstall nowait skipifsilent
