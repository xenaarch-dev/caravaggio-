# Puts a CARAVAGGIO shortcut on your desktop that starts the game.
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$s = (New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Desktop') + '\CARAVAGGIO.lnk')
$s.TargetPath = Join-Path $here 'Play CARAVAGGIO.bat'
$s.WorkingDirectory = $here
$s.WindowStyle = 7
$s.Description = 'Play CARAVAGGIO'
$s.Save()
Write-Host 'Shortcut created on your desktop: CARAVAGGIO'
