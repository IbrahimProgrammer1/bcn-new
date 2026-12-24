<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContentItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class ContentItemController extends Controller
{
    public function index(string $section): View
    {
        $this->ensureSectionExists($section);

        $items = ContentItem::query()
            ->where('section', $section)
            ->where('slug', '!=', 'collection-state')
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get()
            ->each(function (ContentItem $item): void {
                $data = $item->data ?? [];
                $imagePath = $this->findContentValue($data, ['image', 'mainimage', 'secondaryimage', 'logo', 'crest']);
                $heading = trim(
                    (is_string($data['heading'] ?? null) ? $data['heading'] : '')
                    . ' '
                    . (is_string($data['highlightedHeading'] ?? null) ? $data['highlightedHeading'] : '')
                );
                if ($heading === '') {
                    $heading = trim(
                        (is_string($data['homeHeading'] ?? null) ? $data['homeHeading'] : '')
                        . ' '
                        . (is_string($data['homeHighlightedHeading'] ?? null) ? $data['homeHighlightedHeading'] : '')
                    );
                }
                if ($heading === '') {
                    $heading = $this->findContentValue($data, ['headline', 'name', 'title']) ?? $item->title;
                }

                $buttons = array_values(array_filter([
                    is_string($data['applyLabel'] ?? null) ? $data['applyLabel'] : null,
                    is_string($data['exploreLabel'] ?? null) ? $data['exploreLabel'] : null,
                    is_string($data['primaryButton'] ?? null) ? $data['primaryButton'] : null,
                    is_string($data['secondaryButton'] ?? null) ? $data['secondaryButton'] : null,
                    is_string($data['primaryAction'] ?? null) ? $data['primaryAction'] : null,
                    is_string($data['secondaryAction'] ?? null) ? $data['secondaryAction'] : null,
                    is_string($data['tourButtonLabel'] ?? null) ? $data['tourButtonLabel'] : null,
                ]));

                $item->setAttribute('preview_heading', $heading);
                $item->setAttribute('preview_buttons', $buttons);
                $item->setAttribute('preview_summary', $this->findContentValue($data, ['description', 'homedescription', 'summary', 'excerpt', 'role', 'detail', 'address']));
                $item->setAttribute('preview_image', $this->resolvePreviewImage($imagePath));
            });

        $relatedMap = [
            'about' => [
                ['section' => 'about_principles', 'title' => 'Core Principles', 'description' => 'The 3 guiding values shown inside the About section.', 'addLabel' => 'Add Principle'],
                ['section' => 'about_badges', 'title' => 'Highlights & Statistics', 'description' => 'Key numbers and badges displayed at the bottom of the About section.', 'addLabel' => 'Add Highlight'],
            ],
            'hero' => [
                ['section' => 'hero_statistics', 'title' => 'Hero Numbers', 'description' => 'Key statistics shown right under the hero banner.', 'addLabel' => 'Add Number'],
            ],
        ];

        $relatedGroups = collect($relatedMap[$section] ?? [])->map(function (array $group): array {
            $groupItems = ContentItem::query()
                ->where('section', $group['section'])
                ->where('slug', '!=', 'collection-state')
                ->whereNotIn('slug', ['settings', 'main'])
                ->orderBy('sort_order')
                ->orderBy('title')
                ->get()
                ->each(function (ContentItem $item): void {
                    $data = $item->data ?? [];
                    $item->setAttribute('preview_badge', is_string($data['value'] ?? null) ? $data['value'] : (is_string($data['number'] ?? null) ? $data['number'] : null));
                    $item->setAttribute('preview_summary', $this->findContentValue($data, ['description', 'detail', 'summary']));
                });

            return $group + ['items' => $groupItems];
        })->all();

        return view('admin.content.index', [
            'section' => $section,
            'sectionTitle' => config("content.sections.{$section}"),
            'sectionDescription' => config("content.section_descriptions.{$section}"),
            'settingsItems' => $items->filter(fn (ContentItem $i) => in_array($i->slug, ['settings', 'main'], true))->values(),
            'contentItems' => $items->reject(fn (ContentItem $i) => in_array($i->slug, ['settings', 'main'], true))->values(),
            'relatedGroups' => $relatedGroups,
            'items' => $items,
        ]);
    }

    public function create(string $section): View
    {
        $this->ensureSectionExists($section);

        $template = $this->templateForSection($section);

        return view('admin.content.form', [
            'section' => $section,
            'sectionTitle' => config("content.sections.{$section}"),
            'item' => null,
            'contentJson' => json_encode(
                $template,
                JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE
            ),
            'mediaLibrary' => $this->mediaLibraryItems(),
            'maxUploadBytes' => MediaController::maxUploadBytes(),
            'frontendUrl' => rtrim(config('content.frontend_url'), '/'),
        ]);
    }

    public function store(Request $request, string $section): RedirectResponse
    {
        $this->ensureSectionExists($section);
        $values = $this->validatedContent($request, $section);

        ContentItem::query()->create($values + [
            'section' => $section,
            'created_by' => $request->user()->id,
        ]);

        return redirect()
            ->route('admin.content.index', $this->parentSection($section))
            ->with('status', 'Content item created.');
    }

    public function edit(Request $request, string $section, string $item): View
    {
        $this->ensureSectionExists($section);
        $contentItem = $this->findSectionItem($section, $item);
        $this->ensureEditableItem($contentItem);

        return view('admin.content.form', [
            'section' => $section,
            'sectionTitle' => config("content.sections.{$section}"),
            'item' => $contentItem,
            'contentJson' => json_encode(
                $contentItem->data,
                JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE
            ),
            'mediaLibrary' => $this->mediaLibraryItems(),
            'maxUploadBytes' => MediaController::maxUploadBytes(),
            'frontendUrl' => rtrim(config('content.frontend_url'), '/'),
            'isEmbedded' => $request->boolean('embed'),
        ]);
    }

    public function update(Request $request, string $section, string $item): RedirectResponse
    {
        $this->ensureSectionExists($section);
        $contentItem = $this->findSectionItem($section, $item);
        $this->ensureEditableItem($contentItem);
        if (in_array($contentItem->slug, ['settings', 'main'], true)) {
            $request->merge(['slug' => $contentItem->slug, 'is_published' => true]);
        }
        $contentItem->update($this->validatedContent($request, $section, $contentItem));

        if ($request->boolean('_embed')) {
            return redirect()
                ->route('admin.content.edit', [$section, $contentItem->id, 'embed' => 1])
                ->with('status', 'Saved! The live preview has been updated.')
                ->with('preview_saved', true);
        }

        return redirect()
            ->route('admin.content.index', $this->parentSection($section))
            ->with('status', 'Content item updated.');
    }

    public function destroy(string $section, string $item): RedirectResponse
    {
        $this->ensureSectionExists($section);
        $contentItem = $this->findSectionItem($section, $item);
        abort_if(in_array($contentItem->slug, ['settings', 'main', 'collection-state'], true), 403, 'Edit section content instead of deleting its system settings.');
        $contentItem->delete();

        return redirect()
            ->route('admin.content.index', $this->parentSection($section))
            ->with('status', 'Content item deleted.');
    }

    private function validatedContent(Request $request, string $section, ?ContentItem $item = null): array
    {
        $uniqueSlug = Rule::unique('content_items', 'slug')->where('section', $section);

        if ($item) {
            $uniqueSlug->ignore($item->id);
        }

        $values = $request->validate([
            'slug' => ['required', 'string', 'max:120', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $uniqueSlug],
            'title' => ['required', 'string', 'max:255'],
            'content_json' => ['required', 'string', 'json', 'max:500000'],
            'is_published' => ['required', 'boolean'],
            'sort_order' => ['required', 'integer', 'min:0', 'max:1000000'],
        ]);

        $decoded = json_decode($values['content_json']);

        if (! is_array($decoded) && ! is_object($decoded)) {
            throw ValidationException::withMessages([
                'content_json' => 'Content must be a JSON object or array.',
            ]);
        }

        $content = json_decode($values['content_json'], true, 512, JSON_THROW_ON_ERROR);
        $displayField = match ($section) {
            'faculty', 'programs', 'accreditations', 'admissions', 'location' => 'name',
            'hero', 'about_principles', 'clinical_pathway', 'events', 'news', 'eligibility' => 'title',
            'hero_statistics', 'about_badges', 'navigation' => 'label',
            default => null,
        };

        if (! in_array($values['slug'], ['settings', 'main'], true)) {
            if (array_key_exists('id', $content) && (! is_string($content['id']) || trim($content['id']) === '')) {
                $content['id'] = $values['slug'];
            }
            if (array_key_exists('slug', $content) && (! is_string($content['slug']) || trim($content['slug']) === '')) {
                $content['slug'] = $values['slug'];
            }
        }

        if ($displayField !== null && ! in_array($values['slug'], ['settings', 'main'], true)) {
            $currentContent = $item?->data ?? [];
            $contentValue = $content[$displayField] ?? null;
            $displayTitleChanged = $item === null || $values['title'] !== $item->title;
            $contentValueChanged = $item === null || $contentValue !== ($currentContent[$displayField] ?? null);

            if (
                $item !== null &&
                ! $displayTitleChanged &&
                $contentValueChanged &&
                is_string($contentValue) &&
                trim($contentValue) !== ''
            ) {
                $values['title'] = $contentValue;
            } else {
                $content[$displayField] = $values['title'];
            }
        }

        return [
            'slug' => $values['slug'],
            'title' => $values['title'],
            'data' => $content,
            'is_published' => $values['is_published'],
            'sort_order' => $values['sort_order'],
        ];
    }

    private function ensureSectionExists(string $section): void
    {
        abort_unless(array_key_exists($section, config('content.sections', [])), 404);
    }

    private function ensureEditableItem(ContentItem $item): void
    {
        abort_if($item->slug === 'collection-state', 403, 'Collection state is managed by the system.');
    }

    private function findContentValue(array $data, array $keys): ?string
    {
        foreach ($data as $key => $value) {
            if (in_array(strtolower((string) $key), $keys, true) && is_string($value) && $value !== '') {
                return $value;
            }

            if (is_array($value)) {
                $nestedValue = $this->findContentValue($value, $keys);

                if ($nestedValue !== null) {
                    return $nestedValue;
                }
            }
        }

        return null;
    }

    private function resolvePreviewImage(?string $path): ?string
    {
        if ($path === null) {
            return null;
        }

        if (str_starts_with($path, 'media/')) {
            return '/storage/' . ltrim($path, '/');
        }

        if (str_starts_with($path, '/')) {
            return rtrim(config('content.frontend_url'), '/') . $path;
        }

        return filter_var($path, FILTER_VALIDATE_URL) ? $path : null;
    }

    private function parentSection(string $section): string
    {
        return match ($section) {
            'about_principles', 'about_badges' => 'about',
            'hero_statistics' => 'hero',
            default => $section,
        };
    }

    private function findSectionItem(string $section, string $item): ContentItem
    {
        return ContentItem::query()
            ->where('section', $section)
            ->findOrFail($item);
    }

    private function mediaLibraryItems(): array
    {
        $disk = Storage::disk('public');

        return collect($disk->allFiles('media'))
            ->map(fn (string $path): array => [
                'path' => $path,
                'name' => basename($path),
                'url' => '/storage/' . ltrim($path, '/'),
            ])
            ->sortByDesc('path')
            ->values()
            ->all();
    }

    private function templateForSection(string $section): array
    {
        if ($section === 'custom_pages') {
            return [
                'pageType' => 'standard',
                'summary' => '',
                'showInDirectory' => true,
                'showInNavigation' => true,
                'navigationLabel' => '',
                'heroImage' => '',
                'videoUrl' => '',
                'blocks' => [
                    [
                        'type' => 'text',
                        'heading' => '',
                        'body' => '',
                        'image' => '',
                        'videoUrl' => '',
                        'linkLabel' => '',
                        'linkUrl' => '',
                    ],
                ],
            ];
        }

        $sample = ContentItem::query()
            ->where('section', $section)
            ->whereNotIn('slug', ['settings', 'main', 'collection-state'])
            ->orderBy('sort_order')
            ->first();

        if ($sample && is_array($sample->data) && $sample->data !== []) {
            return $this->blankTemplate($sample->data);
        }

        return [
            'title' => '',
            'description' => '',
        ];
    }

    private function blankTemplate(array $data): array
    {
        $blank = [];

        foreach ($data as $key => $value) {
            if (is_bool($value)) {
                $blank[$key] = false;
            } elseif (is_int($value) || is_float($value)) {
                $blank[$key] = 0;
            } elseif (is_array($value)) {
                if (array_is_list($value)) {
                    $blank[$key] = isset($value[0]) && is_array($value[0])
                        ? [$this->blankTemplate($value[0])]
                        : [''];
                } else {
                    $blank[$key] = $this->blankTemplate($value);
                }
            } else {
                $blank[$key] = '';
            }
        }

        return $blank;
    }
}