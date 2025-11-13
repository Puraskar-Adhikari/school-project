@echo off
REM Shree Nawaratna Secondary School - Image File Check Script
REM This script checks if the school image is in the correct location

echo.
echo ========================================
echo School Image Setup Checker
echo ========================================
echo.

cd /d c:\html\

echo Checking for required files in c:\html\
echo.

if exist "structure.html" (
    echo [OK] structure.html found
) else (
    echo [MISSING] structure.html NOT found
)

if exist "style.css" (
    echo [OK] style.css found
) else (
    echo [MISSING] style.css NOT found
)

if exist "script.js" (
    echo [OK] script.js found
) else (
    echo [MISSING] script.js NOT found
)

if exist "school-building.jpg" (
    echo [FOUND] school-building.jpg found ✓
    for /f "usebackq" %%A in ('school-building.jpg') do (
        echo File size: %%~zA bytes
    )
) else (
    echo [MISSING] school-building.jpg NOT found ✗
    echo.
    echo ACTION REQUIRED:
    echo 1. Find the school building image file
    echo 2. Save it as: school-building.jpg
    echo 3. Save location: c:\html\
    echo 4. Run this script again
)

echo.
echo ========================================
echo Files in c:\html\ directory:
echo ========================================
echo.
dir /b

echo.
echo ========================================
echo To view the setup guide, open:
echo IMAGE_SETUP.html in your browser
echo ========================================
echo.

pause
