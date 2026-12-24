#!/usr/bin/env bash
set -euo pipefail

# Ensure SQLite file exists when using SQLite
if [ "${DB_CONNECTION:-sqlite}" = "sqlite" ]; then
    mkdir -p /app/database
    touch /app/database/database.sqlite
fi

# Ensure storage directories & public symlink exist
mkdir -p /app/storage/app/public/media \
         /app/storage/framework/cache/data \
         /app/storage/framework/sessions \
         /app/storage/framework/views \
         /app/storage/logs
php artisan storage:link --force || true

# Run migrations, seed default website content (non-destructive), and bootstrap admin from env
php artisan migrate --force
php artisan db:seed --force || true
php artisan admin:create --from-env || true

# Cache config/routes/views for fast responses
php artisan config:cache
php artisan route:cache
php artisan view:cache

exec php -S 0.0.0.0:"${PORT:-10000}" -t /app/public
