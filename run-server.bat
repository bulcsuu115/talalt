@echo off
REM Szerver indítás Visual Studio Node.js használatával

set NODE_PATH=C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Microsoft\VisualStudio\NodeJs
set PATH=%NODE_PATH%;%PATH%

echo Starting Talalt Targyak server with Supabase PostgreSQL...
echo.
echo Server will be available at: http://localhost:10000
echo Press Ctrl+C to stop the server
echo.

node server-production.js

echo.
echo Server stopped or error occurred!
pause

