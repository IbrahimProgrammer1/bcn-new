<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContentItem;
use App\Services\WebsiteContentImporter;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;

class AdminDashboardController extends Controller
{
    public function __invoke(WebsiteContentImporter $importer): View
    {
        if (! ContentItem::query()->where('section', 'site')->where('slug', 'collection-state')->exists()) {
            $importer->importMissing();
        }

        $counts = ContentItem::query()
            ->where('slug', '!=', 'collection-state')
            ->selectRaw('section, COUNT(*) as item_count')
            ->groupBy('section')
            ->pluck('item_count', 'section');
        $publishedCount = ContentItem::query()->where('slug', '!=', 'collection-state')->where('is_published', true)->count();
        $draftCount = ContentItem::query()->where('slug', '!=', 'collection-state')->where('is_published', false)->count();
        $mediaCount = count(Storage::disk('public')->allFiles('media'));

        return view('admin.dashboard', [
            'sections' => config('content.sections'),
            'sectionGroups' => config('content.section_groups', []),
            'sectionDescriptions' => config('content.section_descriptions', []),
            'counts' => $counts,
            'totalItems' => $counts->sum(),
            'publishedCount' => $publishedCount,
            'draftCount' => $draftCount,
            'mediaCount' => $mediaCount,
        ]);
    }
}