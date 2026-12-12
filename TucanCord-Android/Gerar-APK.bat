@echo off
cd /d "%~dp0"
echo TucanCord - Gerar APK (debug)
echo Abra este projeto no Android Studio e use:
echo   Build ^> Build Bundle(s) / APK(s) ^> Build APK(s)
echo.
where gradle >nul 2>nul
if %errorlevel%==0 (
  call gradle assembleDebug
) else (
  echo Gradle nao encontrado no PATH. Abra no Android Studio.
)
pause
