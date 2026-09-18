@echo off
set "PATH=C:\Users\Denis\AppData\Local\Programs\nodejs;C:\Users\Denis\AppData\Local\Programs\Git\cmd;%PATH%"
echo ============================================================
echo  Iniciando AgroServicios (Frontend + Backend Simultaneos)
echo  Frontend: http://localhost:4321
echo  Backend:  http://localhost:4000
echo ============================================================
call npm run dev
pause
