@echo off
rem FE :8085 — kill gateway + Vite truoc, roi chay dev stack (BE :8082 giu nguyen)
setlocal
cd /d "%~dp0..\uk.vue\src\main\webapp"
call npm run kill:fe
call npm run dev
