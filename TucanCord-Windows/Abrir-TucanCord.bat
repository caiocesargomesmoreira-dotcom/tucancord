@echo off
setlocal
cd /d "%~dp0"

REM Abre o TucanCord em modo app (Edge/Chrome) ou no navegador padrao.
set "URL=file:///%~dp0index.html"
set "URL=%URL:\=/%"

if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" --app="%URL%" --user-data-dir="%TEMP%\TucanCordProfile" --no-first-run
  exit /b
)
if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" --app="%URL%" --user-data-dir="%TEMP%\TucanCordProfile" --no-first-run
  exit /b
)
if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" --app="%URL%" --user-data-dir="%TEMP%\TucanCordProfile" --no-first-run
  exit /b
)
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" --app="%URL%" --user-data-dir="%TEMP%\TucanCordProfile" --no-first-run
  exit /b
)

start "" "%~dp0index.html"
exit /b
