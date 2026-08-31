@echo off
rem BE :8082 — kill port truoc, roi chay Django (root .venv + manage.py shim)
setlocal
cd /d "%~dp0.."
node ".\uk.vue\src\main\webapp\build\cli\kill-be-ports.cjs"
".\.venv\Scripts\python.exe" "manage.py" runserver 127.0.0.1:8082
