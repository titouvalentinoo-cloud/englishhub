@echo off
echo ===================================================
echo   Building English Grammar Master APK (Capacitor)
echo ===================================================

copy /Y "index.html" "www\index.html"
set PATH=C:\Program Files\nodejs;%PATH%
call npx cap copy android

powershell.exe -ExecutionPolicy Bypass -File "C:\Users\titou\android-build-tools\build_apk.ps1"

echo.
echo ===================================================
echo   Done! Check EnglishGrammarMaster.apk on Desktop
echo ===================================================
pause
