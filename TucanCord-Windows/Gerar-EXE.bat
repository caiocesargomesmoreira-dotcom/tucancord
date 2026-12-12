@echo off
setlocal
cd /d "%~dp0"
echo ==========================================
echo   TucanCord - Gerar EXE (Windows)
echo ==========================================
echo.

set "CSC=%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
if not exist "%CSC%" set "CSC=%WINDIR%\Microsoft.NET\Framework\v4.0.30319\csc.exe"

if not exist "%CSC%" (
  echo [ERRO] Compilador C# (csc.exe) nao encontrado.
  echo Instale o .NET Framework 4.x (ja vem no Windows) ou use o Visual Studio.
  pause
  exit /b 1
)

echo Compilando TucanCord.exe ...
"%CSC%" /nologo /target:winexe /optimize+ /out:"%~dp0TucanCord.exe" /r:System.Windows.Forms.dll /r:System.Drawing.dll "%~dp0TucanCord-Launcher.cs"
if errorlevel 1 (
  echo.
  echo [ERRO] Falha ao compilar.
  pause
  exit /b 1
)

echo.
echo [OK] TucanCord.exe gerado com sucesso!
echo Voce pode abrir o TucanCord.exe (mantenha os arquivos na mesma pasta).
pause
exit /b 0
