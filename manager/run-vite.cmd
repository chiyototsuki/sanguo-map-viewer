@echo off
cd /d "%~dp0.."
set CI=true
node "node_modules\vite\bin\vite.js" --port 5173 --strictPort > "%~dp0vite.log" 2>&1
