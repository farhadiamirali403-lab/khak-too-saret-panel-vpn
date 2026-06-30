@echo off
echo ============================================
echo  خاک تو سرت - VPN Management Panel
echo  Creator: امیر علی فرهادی
echo ============================================
echo.

echo [1] Installing Wrangler CLI...
call npm install -g wrangler 2>nul

echo [2] Login to Cloudflare...
call wrangler login

echo [3] Creating D1 Database...
call wrangler d1 create khak-too-saret-db
echo.
echo ⚠️  Copy the database_id and paste it in wrangler.toml
echo.
pause

echo [4] Creating KV Namespace...
call wrangler kv namespace create KV
echo.
echo ⚠️  Copy the namespace id and paste it in wrangler.toml
echo.
pause

echo [5] Creating R2 Bucket...
call wrangler r2 bucket create khak-too-saret-backups 2>nul

echo [6] Deploying Worker...
call wrangler deploy

echo.
echo ✅ Deployment complete!
echo 🌐 Your panel is live at: https://khak-too-saret.YOUR_SUBDOMAIN.workers.dev
echo.
echo Default credentials:
echo   Username: admin
echo   Password: admin123
echo.
pause
