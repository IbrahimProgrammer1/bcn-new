FROM php:8.4-cli

# Install system dependencies and PHP extensions (SQLite, MySQL, PostgreSQL, Zip)
RUN apt-get update && apt-get install -y \
    git \
    unzip \
    libpq-dev \
    libsqlite3-dev \
    libzip-dev \
    && docker-php-ext-install pdo pdo_sqlite pdo_mysql pdo_pgsql zip \
    && rm -rf /var/lib/apt/lists/*

# Configure PHP upload limits (5 MB images)
RUN echo "upload_max_filesize=5M\npost_max_size=8M\nmemory_limit=256M" > /usr/local/etc/php/conf.d/uploads.ini

# Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /app

# Install PHP dependencies first for better Docker layer caching
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-interaction --prefer-dist --optimize-autoloader --no-scripts

# Copy application source
COPY . .
RUN composer dump-autoload --optimize --no-dev \
    && chmod +x /app/docker/start.sh

EXPOSE 10000

CMD ["/app/docker/start.sh"]
