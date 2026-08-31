@echo off
rem Kill het port dev — gateway :8085 + Vite 5200-5999 + BE :8082
setlocal
cd /d "%~dp0..\uk.vue\src\main\webapp"
call npm run kill:all
