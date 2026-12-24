#!/usr/bin/env bash
set -euo pipefail

# Send Laravel logs to stderr so Railway displays exact error messages in Deployment Logs
export LOG_CHANNEL="${LOG_CHANNEL:-stderr}"

# Ensure SQLite file exists when using SQLite
if [ "${DB_CONNECTION:-sqlite}" = "sqlite" ]; then
    mkdir -p /app/database
    touch /app/database/database.sqlite
fi

# Ensure writable storage directories & public symlink exist
mkdir -p /app/storage/app/public/media \
         /app/storage/framework/cache/data \
         /app/storage/framework/sessions \
         /app/storage/framework/views \
         /app/storage/logs
chmod -R 775 /app/storage /app/bootstrap/cache /app/database || true
php artisan storage:link --force || true

# Clear stale caches, run migrations, seed defaults, and bootstrap admin from env
php artisan migrate --force
php artisan optimize:clear
php artisan db:seed --force || true
php artisan admin:create --from-env || true

# Cache routes and views (keep config dynamic so env vars always apply cleanly)
php artisan route:cache
php artisan view:cache

exec php artisan serve --host=0.0.0.0 --port="${PORT:-10000}" --no-reload
