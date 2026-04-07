@echo off
echo Cleaning up views directory...
if exist views (
    rd /s /q views
    echo Views directory removed.
) else (
    echo Views directory not found.
)

echo Installing dependencies...
npm install express nodemon cors helmet compression --no-fund --no-audit

echo Installation complete.
node -v
npm list express
