@echo off
setlocal
title BCN Laravel Backend Server (http://127.0.0.1:8000)

set "PATH=C:\tools\php86;C:\ProgramData\ComposerSetup\bin;%PATH%"

cd /d "%~dp0backend" 2>nul
if errorlevel 1 (
    echo [ERROR] Could not find the "backend" folder next to this script.
    echo.
    pause
    exit /b 1
)

where php >nul 2>nul
if errorlevel 1 (
    echo [ERROR] PHP was not found in PATH or C:\tools\php86.
    echo.
    pause
    exit /b 1
)

netstat -ano | findstr /R /C:":8000 .*LISTENING" >nul 2>nul
if not errorlevel 1 (
    echo ========================================================
    echo   [INFO] A server is already running on port 8000!
    echo   Admin Panel: http://127.0.0.1:8000/admin/login
    echo   Content API: http://127.0.0.1:8000/api/v1/content
    echo ========================================================
    echo.
    pause
    exit /b 0
)

if not exist "database\database.sqlite" (
    type nul > "database\database.sqlite"
    php artisan migrate --force
)

dir "public\storage" >nul 2>nul
if errorlevel 1 (
    rmdir "public\storage" >nul 2>nul
    php artisan storage:link
)

echo ========================================================
echo   British College of Nursing - Laravel Backend Server
echo   URL:         http://127.0.0.1:8000
echo   Admin Panel: http://127.0.0.1:8000/admin/login
echo   Content API: http://127.0.0.1:8000/api/v1/content
echo ========================================================
echo.
echo Keep this window open while using the backend.
echo Press Ctrl+C to stop the server.
echo.

php artisan serve --host=127.0.0.1 --port=8000

echo.
echo Server stopped.
pause
