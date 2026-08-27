@echo off
title One More Frame
cd /d "%~dp0"

echo.
echo   One More Frame
echo   starting a local server...
echo.

rem --- Python (py launcher, then python) ---
where py >nul 2>nul
if %errorlevel%==0 (
  start "" "http://localhost:5173"
  py -m http.server 5173
  goto :eof
)

python --version >nul 2>nul
if %errorlevel%==0 (
  start "" "http://localhost:5173"
  python -m http.server 5173
  goto :eof
)

rem --- Node ---
where node >nul 2>nul
if %errorlevel%==0 (
  start "" "http://localhost:5173"
  npx --yes serve -l 5173 .
  goto :eof
)

echo   Neither Python nor Node.js was found on this computer.
echo.
echo   You can still look at the site: just double-click index.html.
echo   The camera in the booth will not work that way - browsers only
echo   allow it on http://localhost or on an https:// address.
echo.
echo   To get the booth working, install either:
echo     Python  -  https://www.python.org/downloads/  (tick "Add to PATH")
echo     Node.js -  https://nodejs.org/
echo   then run this file again.
echo.
pause
