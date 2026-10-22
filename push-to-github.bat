@echo off
chcp 65001 >nul
title Push bigdata-ai to GitHub (v2)

cd /d "C:\Users\97545\Desktop\bigdata-ai"

echo ==============================================
echo   推送 bigdata-ai (v2 - GCM 自动认证)
echo   本地待推送 commit:
git log origin/main..main --oneline 2>nul
echo.
echo   远程: nanasun10086/bigdata-ai
echo ==============================================
echo.

git push origin main
set RC=%errorlevel%

echo.
if %RC%==0 (
    echo ==============================================
    echo   [OK] 推送成功
    echo   访问 https://github.com/nanasun10086/bigdata-ai 查看
    echo ==============================================
) else (
    echo ==============================================
    echo   [FAIL] 错误码=%RC%
    echo.
    echo   诊断步骤:
    echo   1) 报错窗口请截图发给我
    echo   2) 或者运行桌面"诊断GCM.bat"
    echo ==============================================
)
echo.
pause