<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContentItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Collection;

class PublicContentController extends Controller
{
    public function index(): JsonResponse
    {
        $items = $this->publishedItems();
        $itemsBySection = $items->groupBy('section');
        $siteContentImported = ContentItem::query()
            ->where('section', 'site')
            ->where('slug', 'collection-state')
            ->exists();
        $managedSections = $siteContentImported
            ? array_keys(config('content.sections', []))
            : ContentItem::query()
                ->whereIn('slug', ['settings', 'main', 'collection-state'])
                ->distinct()
                ->orderBy('section')
                ->pluck('section')
                ->all();
        $sections = collect(array_keys(config('content.sections', [])))
            ->mapWithKeys(fn (string $section): array => [
                $section => $this->formatItems($itemsBySection->get($section, collect())),
            ]);

        return response()->json([
            'data' => $sections->all(),
            'meta' => ['managed_sections' => $managedSections],
        ]);
    }

    public function section(string $section): JsonResponse
    {
        abort_unless(array_key_exists($section, config('content.sections', [])), 404);

        return response()->json([
            'data' => $this->formatItems($this->publishedItems($section)),
        ]);
    }

    private function publishedItems(?string $section = null): Collection
    {
        return ContentItem::query()
            ->where('is_published', true)
            ->where('slug', '!=', 'collection-state')
            ->when($section, fn ($query) => $query->where('section', $section))
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get();
    }

    private function formatItems(Collection $items): array
    {
        return $items->map(function (ContentItem $item): array {
            $content = $item->data ?? [];

            if (! in_array($item->slug, ['settings', 'main', 'collection-state'], true)) {
                if (array_key_exists('id', $content) && (! is_string($content['id']) || trim($content['id']) === '')) {
                    $content['id'] = $item->slug;
                }

                $displayField = match ($item->section) {
                    'faculty', 'programs', 'accreditations', 'admissions', 'location' => 'name',
                    'hero', 'about_principles', 'clinical_pathway', 'events', 'news', 'eligibility' => 'title',
                    'hero_statistics', 'about_badges', 'navigation' => 'label',
                    default => null,
                };

                if ($displayField !== null) {
                    $content[$displayField] = $item->title;
                }
            }

            return [
                'slug' => $item->slug,
                'title' => $item->title,
                'content' => $content,
                'sort_order' => $item->sort_order,
            ];
        })->values()->all();
    }
}