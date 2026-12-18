@echo off
title WishLink Events - Romantic Apology Website (WLE-2026-0002)
echo Starting WLE-2026-0002 Romantic Apology Website...
echo Open http://localhost:3004 in your browser once ready.
echo.
cd /d "%~dp0"
if exist ".next\BUILD_ID" (
  npm run start
) else (
  npm run dev
)
pause
