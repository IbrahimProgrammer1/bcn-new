<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

<p align="center">
<a href="https://github.com/laravel/framework/actions"><img src="https://github.com/laravel/framework/workflows/tests/badge.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p>

## About Laravel

Laravel is a web application framework with expressive, elegant syntax. We believe development must be an enjoyable and creative experience to be truly fulfilling. Laravel takes the pain out of development by easing common tasks used in many web projects, such as:

- [Simple, fast routing engine](https://laravel.com/docs/routing).
- [Powerful dependency injection container](https://laravel.com/docs/container).
- Multiple back-ends for [session](https://laravel.com/docs/session) and [cache](https://laravel.com/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/docs/eloquent).
- Database agnostic [schema migrations](https://laravel.com/docs/migrations).
- [Robust background job processing](https://laravel.com/docs/queues).
- [Real-time event broadcasting](https://laravel.com/docs/broadcasting).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## British College Content Admin

The admin panel is available at `/admin/login`. It provides session-authenticated CRUD for website content grouped into sections, an image library, and a read-only public content API at `/api/v1/content`.

After configuring `.env` and installing dependencies:

```powershell
$env:Path = 'C:\tools\php86;C:\ProgramData\ComposerSetup\bin;' + $env:Path
php artisan key:generate
if (-not (Test-Path 'database/database.sqlite')) { New-Item -ItemType File -Path 'database/database.sqlite' | Out-Null }
php artisan migrate
php artisan storage:link
php artisan admin:create admin@example.com "Site Administrator"
php artisan serve
```

The admin account command prompts for a password and requires at least 12 characters. There is no public registration or seeded default admin account. Set `FRONTEND_ORIGINS` in `.env` to the comma-separated origin(s) allowed to read the public API and `FRONTEND_URL` to the Next.js site origin for image previews.

Existing website content is included in `database/seeders/data/website-content.json`. The first visit to the admin overview automatically imports missing defaults; **Load missing site content** can restore any missing defaults later. Imports are repeatable and never overwrite existing admin edits. A fresh database can also load the same defaults with `php artisan db:seed`.

After editing content in the local admin, run `php artisan content:snapshot` from `backend/` to export the current database records and uploaded media into `database/seeders/data/website-content.json` and `database/seeders/media/`. Commit both updated seed files and media before deployment. `php artisan db:seed` loads these records where they are missing; it intentionally does not replace records already present, so it fully populates a fresh production database but does not overwrite existing production content. To refresh defaults from the static frontend source (not CMS database edits), run `node scripts/export-current-site-content.cjs` from the repository root. Content items keep nested fields as JSON, and image uploads are stored under the public `media/` path.

For local development, the Next.js server connects to `http://127.0.0.1:8000/api/v1/content` by default. For deployment or another backend host, set `BCN_CONTENT_API_URL` in the Next.js server environment (not a `NEXT_PUBLIC_` variable) and restart/redeploy the frontend. The frontend fetches uncached published content on each page request, so admin edits are reflected after the next page load or refresh. If the API is unavailable, bundled defaults remain visible and the Next.js server logs the connection failure.

The API exposes published items only. `GET /api/v1/content/{section}` returns one section; `GET /api/v1/content` returns all sections.

## Learning Laravel

Laravel has the most extensive and thorough [documentation](https://laravel.com/docs) and video tutorial library of all modern web application frameworks, making it a breeze to get started with the framework.

In addition, [Laracasts](https://laracasts.com) contains thousands of video tutorials on a range of topics including Laravel, modern PHP, unit testing, and JavaScript. Boost your skills by digging into our comprehensive video library.

You can also watch bite-sized lessons with real-world projects on [Laravel Learn](https://laravel.com/learn), where you will be guided through building a Laravel application from scratch while learning PHP fundamentals.

## Agentic Development

Laravel's predictable structure and conventions make it ideal for AI coding agents like Claude Code, Cursor, and GitHub Copilot. Install [Laravel Boost](https://laravel.com/docs/ai) to supercharge your AI workflow:

```bash
composer require laravel/boost --dev

php artisan boost:install
```

Boost provides your agent 15+ tools and skills that help agents build Laravel applications while following best practices.

## Contributing

Thank you for considering contributing to the Laravel framework! The contribution guide can be found in the [Laravel documentation](https://laravel.com/docs/contributions).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
