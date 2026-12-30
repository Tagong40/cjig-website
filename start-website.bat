@echo off
cd /d "%~dp0"
title CJIG website
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get it from https://nodejs.org and run this again.
  pause
  exit /b 1
)
where yarn >nul 2>nul
if errorlevel 1 (
  echo Yarn is not installed. Run "npm install -g yarn" and then run this again.
  pause
  exit /b 1
)
fc /b package.json node_modules\.cjig-package.json >nul 2>nul
if errorlevel 1 (
  echo Installing. This can take a few minutes...
  call yarn install
  if errorlevel 1 (
    echo Installation failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
  copy /y package.json node_modules\.cjig-package.json >nul
)
echo.
echo Website: http://localhost:3000
echo Editor:  http://localhost:3000/keystatic
echo Close this window to stop the website.
echo.
call yarn dev
pause
