@echo off
echo ============================================
echo  Pokemon Automation - Setup ^& Run
echo ============================================
echo.

echo [1/3] Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo ERROR: npm install failed
    pause
    exit /b 1
)

echo.
echo [2/3] Installing Playwright browsers...
npx playwright install chromium
if %errorlevel% neq 0 (
    echo ERROR: Playwright install failed
    pause
    exit /b 1
)

echo.
echo [3/3] Running automation test...
npx playwright test
if %errorlevel% neq 0 (
    echo.
    echo Test finished with errors. Check output above.
) else (
    echo.
    echo SUCCESS! Test completed.
)

echo.
echo Opening HTML report...
npx playwright show-report
pause
