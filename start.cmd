@echo off
setlocal
cd /d "%~dp0"
set "ASTRO_TELEMETRY_DISABLED=1"
set "RUNTIME=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if not exist "%RUNTIME%" set "RUNTIME=node"
if not exist "node_modules\astro\astro.js" (
  echo Install project dependencies first with npm ci.
  pause
  exit /b 1
)
"%RUNTIME%" node_modules\astro\astro.js dev --host 127.0.0.1 --port 4321 --open
if errorlevel 1 pause
