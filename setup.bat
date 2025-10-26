@echo off
echo 🚀 KingTut Setup Script
echo ======================
echo.

REM Check if node is installed
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 20+ first.
    exit /b 1
)

echo ✅ Node.js detected

REM Check if pnpm is installed
pnpm -v >nul 2>&1
if %errorlevel% neq 0 (
    echo 📦 Installing pnpm...
    npm install -g pnpm@9.5.0
)

echo ✅ pnpm detected

REM Install dependencies
echo.
echo 📦 Installing dependencies...
call pnpm install

REM Create environment files
echo.
echo 🔧 Creating environment files...

REM Landing app
if not exist "apps\landing\.env.local" (
    (
        echo NEXT_PUBLIC_API_URL=http://localhost:8080/api
        echo NEXT_PUBLIC_APP_URL=http://localhost:3000
    ) > apps\landing\.env.local
    echo ✅ Created apps\landing\.env.local
) else (
    echo ⏭️  apps\landing\.env.local already exists
)

REM Student app
if not exist "apps\student\.env.local" (
    (
        echo NEXT_PUBLIC_API_URL=http://localhost:8080/api
        echo NEXT_PUBLIC_APP_URL=http://localhost:3001
    ) > apps\student\.env.local
    echo ✅ Created apps\student\.env.local
) else (
    echo ⏭️  apps\student\.env.local already exists
)

REM Tutor app
if not exist "apps\tutor\.env.local" (
    (
        echo NEXT_PUBLIC_API_URL=http://localhost:8080/api
        echo NEXT_PUBLIC_APP_URL=http://localhost:3002
    ) > apps\tutor\.env.local
    echo ✅ Created apps\tutor\.env.local
) else (
    echo ⏭️  apps\tutor\.env.local already exists
)

echo.
echo ✨ Setup complete!
echo.
echo 📝 Next steps:
echo   1. Update the NEXT_PUBLIC_API_URL in .env.local files to point to your Java backend
echo   2. Run 'pnpm dev' to start all applications
echo   3. Open:
echo      - Landing: http://localhost:3000
echo      - Student: http://localhost:3001
echo      - Tutor: http://localhost:3002
echo.
echo Happy coding! 🎉
pause
