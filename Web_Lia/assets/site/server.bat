@echo off
setlocal EnableDelayedExpansion
title Lia Private Server - Server Setup
chcp 65001 >nul

rem ==========================================================
rem  Ganti domain di bawah dengan domain server aslimu
rem ==========================================================
set "SRV=growtopia.liaps.site"
set "DOM=liaps.site"
set "HOSTS=%SystemRoot%\System32\drivers\etc\hosts"
set "BACKUP=%SystemRoot%\System32\drivers\etc\hosts.liaps.bak"
set "TMP=%TEMP%\hosts_liaps.tmp"

:MENU
cls
echo.
echo   ==========================================
echo     Lia Private Server - Server Setup
echo   ==========================================
echo.
echo   Server : %SRV%
echo.
echo   [1] Pasang / perbarui server
echo   [H] Hapus - kembali ke Growtopia asli
echo   [Q] Keluar
echo.
set /p "CHOICE=Pilih (1/H/Q): "

if /i "%CHOICE%"=="1" goto INSTALL
if /i "%CHOICE%"=="H" goto UNINSTALL
if /i "%CHOICE%"=="Q" goto QUIT
goto MENU

:INSTALL
echo.
echo  Sedang menyiapkan file hosts...

rem --- buka kunci file hosts (biasanya antivirus yang mengunci) ---
icacls "%HOSTS%" /grant "%USERNAME%:F" /t /c >nul 2>&1
attrib -r -s -h "%HOSTS%" >nul 2>&1

rem --- backup sekali saja ---
if not exist "%BACKUP%" (
    copy /y "%HOSTS%" "%BACKUP%" >nul
    echo  Backup dibuat: %BACKUP%
)

rem --- buang entri lama milik server ini ---
if exist "%HOSTS%" (
    findstr /v /c:"%SRV%" /c:"%DOM%" "%HOSTS%" > "%TMP%" 2>nul
    if errorlevel 1 copy /y "%HOSTS%" "%TMP%" >nul
    move /y "%TMP%" "%HOSTS%" >nul
)

rem --- tulis entri baru ---
>>"%HOSTS%" echo 0.0.0.0 %SRV%
>>"%HOSTS%" echo 0.0.0.0 %DOM%

echo.
echo  [OK] Server sudah dipasang di file hosts.
echo  Sekarang buka Growtopia lalu klik Play Online.
echo.
pause
goto QUIT

:UNINSTALL
echo.
if exist "%BACKUP%" (
    copy /y "%BACKUP%" "%HOSTS%" >nul
    echo  [OK] File hosts dipulihkan ke kondisi awal.
) else (
    if exist "%HOSTS%" (
        findstr /v /c:"%SRV%" /c:"%DOM%" "%HOSTS%" > "%TMP%" 2>nul
        move /y "%TMP%" "%HOSTS%" >nul
        echo  [OK] Entri server dihapus dari file hosts.
    )
)
echo  Sekarang buka Growtopia lalu klik Play Online untuk kembali ke Growtopia asli.
echo.
pause
goto QUIT

:QUIT
endlocal
exit /b 0
