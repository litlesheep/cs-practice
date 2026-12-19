@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 計概出題網站
python --version >nul 2>&1 || (echo 找不到 Python，請先安裝 Python 3。 & pause & exit /b 1)
python -c "import anthropic" >nul 2>&1 || (echo 第一次使用：正在安裝 anthropic 套件... & python -m pip install --quiet anthropic)
python server.py
pause
