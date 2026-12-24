<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContentItem;
use App\Services\WebsiteContentImporter;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;
use Throwable;

class AdminPreviewController extends Controller
{
    private const ALLOWED_PAGES = [
        '/' => 'Homepage',
        '/events' => 'Campus Events',
        '/news' => 'BCN Chronicle News',
        '/admissions/eligibility' => 'Course Eligibility',
    ];

    public function show(Request $request, WebsiteContentImporter $importer): View
    {
        if (! ContentItem::query()->where('section', 'site')->where('slug', 'collection-state')->exists()) {
            $importer->importMissing();
        }

        $page = $this->sanitizePage($request->query('page', '/'));

        return view('admin.preview.index', [
            'currentPage' => $page,
            'pages' => self::ALLOWED_PAGES,
        ]);
    }

    public function canvas(Request $request, WebsiteContentImporter $importer): Response|View
    {
        if (! ContentItem::query()->where('section', 'site')->where('slug', 'collection-state')->exists()) {
            $importer->importMissing();
        }

        $page = $this->sanitizePage($request->query('page', '/'));
        $allItems = ContentItem::query()
            ->where('slug', '!=', 'collection-state')
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get();

        $frontendUrl = rtrim((string) config('content.frontend_url', 'http://localhost:3000'), '/');

        // Fetch the REAL live website HTML from the Next.js server so every element,
        // font, CSS rule, image, and layout is 100% identical to the real website.
        $liveHtml = $this->fetchLiveWebsiteHtml($frontendUrl, $page);

        if ($liveHtml !== null) {
            $catalog = $this->buildInspectorCatalog($allItems);
            $inspector = view('admin.preview.inspector', ['catalog' => $catalog])->render();
            $rewritten = $this->prepareProxiedHtml($liveHtml, $frontendUrl, $inspector);

            return response($rewritten, 200, [
                'Content-Type' => 'text/html; charset=UTF-8',
                'Cache-Control' => 'no-store, no-cache, must-revalidate',
            ]);
        }

        // Fallback built-in preview when the Next.js server is offline
        return $this->renderFallbackCanvas($allItems, $frontendUrl);
    }

    private function sanitizePage(mixed $page): string
    {
        $path = is_string($page) ? trim($page) : '/';

        return array_key_exists($path, self::ALLOWED_PAGES) ? $path : '/';
    }

    private function fetchLiveWebsiteHtml(string $frontendUrl, string $page): ?string
    {
        if ($frontendUrl === '' || ! filter_var($frontendUrl, FILTER_VALIDATE_URL)) {
            return null;
        }

        try {
            $response = Http::timeout(4)
                ->withHeaders(['Accept' => 'text/html'])
                ->get($frontendUrl . $page);

            if ($response->successful() && str_contains((string) $response->header('Content-Type'), 'text/html')) {
                return $response->body();
            }
        } catch (Throwable) {
            return null;
        }

        return null;
    }

    private function prepareProxiedHtml(string $html, string $frontendUrl, string $inspector): string
    {
        // Strip Next.js runtime scripts so client hydration doesn't conflict with the admin origin or hijack clicks
        $html = preg_replace('/<script\b[^>]*>.*?<\/script>/is', '', $html) ?? $html;

        // Rewrite root-relative asset paths (/_next, /stitch, /brand, etc.) to the real website origin
        $html = preg_replace(
            '/\b(href|src)=([\'"])\/(?!\/)/i',
            '$1=$2' . $frontendUrl . '/',
            $html
        ) ?? $html;

        // Rewrite root-relative srcset entries (used by Next.js <Image>)
        $html = preg_replace_callback(
            '/\bsrcset=([\'"])([^\'"]+)\1/i',
            static function (array $matches) use ($frontendUrl): string {
                $rewritten = preg_replace(
                    '/(^|,\s*)\/(?!\/)/',
                    '$1' . $frontendUrl . '/',
                    $matches[2]
                ) ?? $matches[2];

                return 'srcset=' . $matches[1] . $rewritten . $matches[1];
            },
            $html
        ) ?? $html;

        // Inject <base> in <head> for any remaining relative URLs
        $baseTag = '<base href="' . e($frontendUrl) . '/">';
        if (stripos($html, '<head>') !== false) {
            $html = preg_replace('/<head>/i', '<head>' . $baseTag, $html, 1) ?? $html;
        } else {
            $html = $baseTag . $html;
        }

        // Inject admin-only visual inspector right before </body>
        if (stripos($html, '</body>') !== false) {
            $html = preg_replace('/<\/body>/i', $inspector . '</body>', $html, 1) ?? ($html . $inspector);
        } else {
            $html .= $inspector;
        }

        return $html;
    }

    private function buildInspectorCatalog(Collection $allItems): array
    {
        $bySection = [];
        $settingsBySection = [];

        foreach ($allItems as $item) {
            /** @var ContentItem $item */
            $data = is_array($item->data) ? $item->data : [];
            $needles = array_values(array_unique(array_filter([
                $item->title,
                is_string($data['title'] ?? null) ? $data['title'] : null,
                is_string($data['name'] ?? null) ? $data['name'] : null,
                is_string($data['label'] ?? null) ? $data['label'] : null,
                is_string($data['code'] ?? null) ? $data['code'] : null,
                is_string($data['value'] ?? null) ? $data['value'] : null,
                is_string($data['badge'] ?? null) ? $data['badge'] : null,
            ], static fn ($v) => is_string($v) && trim($v) !== '')));

            $entry = [
                'id' => $item->id,
                'section' => $item->section,
                'slug' => $item->slug,
                'title' => $item->title,
                'needles' => $needles,
                'embedUrl' => route('admin.content.edit', [$item->section, $item->id, 'embed' => 1]),
                'fullUrl' => route('admin.content.edit', [$item->section, $item->id]),
            ];

            if (in_array($item->slug, ['settings', 'main'], true)) {
                $settingsBySection[$item->section] = $entry;
            } else {
                $bySection[$item->section][] = $entry;
            }
        }

        return [
            'bySection' => $bySection,
            'settingsBySection' => $settingsBySection,
            'sectionLabels' => config('content.sections', []),
        ];
    }

    private function renderFallbackCanvas(Collection $allItems, string $frontendUrl): View
    {
        $bySection = $allItems->groupBy('section');

        $resolveImage = static function (?string $path) use ($frontendUrl): ?string {
            if (! is_string($path) || trim($path) === '') {
                return null;
            }
            if (str_starts_with($path, 'media/')) {
                return '/storage/' . ltrim($path, '/');
            }
            if (str_starts_with($path, '/')) {
                return $frontendUrl . $path;
            }

            return filter_var($path, FILTER_VALIDATE_URL) ? $path : null;
        };

        $settingsOf = static function (string $section) use ($bySection): ?ContentItem {
            $group = $bySection->get($section, collect());

            return $group->first(fn (ContentItem $item) => in_array($item->slug, ['settings', 'main'], true));
        };

        $itemsOf = static function (string $section) use ($bySection): Collection {
            $group = $bySection->get($section, collect());

            return $group
                ->reject(fn (ContentItem $item) => in_array($item->slug, ['settings', 'main'], true))
                ->values();
        };

        return view('admin.preview.canvas', [
            'siteSettings' => $settingsOf('site'),
            'navSettings' => $settingsOf('navigation'),
            'navItems' => $itemsOf('navigation'),
            'heroSettings' => $settingsOf('hero'),
            'heroSlides' => $itemsOf('hero'),
            'heroStats' => $itemsOf('hero_statistics'),
            'accreditationSettings' => $settingsOf('accreditations'),
            'accreditations' => $itemsOf('accreditations'),
            'aboutSettings' => $settingsOf('about'),
            'aboutPrinciples' => $itemsOf('about_principles'),
            'aboutBadges' => $itemsOf('about_badges'),
            'programSettings' => $settingsOf('programs'),
            'programs' => $itemsOf('programs'),
            'clinicalSettings' => $settingsOf('clinical_pathway'),
            'clinicalSteps' => $itemsOf('clinical_pathway'),
            'admissionSettings' => $settingsOf('admissions'),
            'admissions' => $itemsOf('admissions'),
            'eventSettings' => $settingsOf('events'),
            'events' => $itemsOf('events'),
            'newsSettings' => $settingsOf('news'),
            'newsArticles' => $itemsOf('news'),
            'facultySettings' => $settingsOf('faculty'),
            'facultyMembers' => $itemsOf('faculty'),
            'locationSettings' => $settingsOf('location'),
            'landmarks' => $itemsOf('location'),
            'footerSettings' => $settingsOf('footer'),
            'resolveImage' => $resolveImage,
            'isFallback' => true,
        ]);
    }
}
