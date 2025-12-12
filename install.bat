@echo off
REM Node.js telepítés wrapper Visual Studio Node.js használatával

set NODE_PATH=C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Microsoft\VisualStudio\NodeJs
set PATH=%NODE_PATH%;%PATH%

echo Node.js version:
node --version

echo.
echo NPM version:
npm --version

echo.
echo Installing dependencies...
npm install

echo.
echo Done! Now you can run:
echo   run-server.bat
pause
