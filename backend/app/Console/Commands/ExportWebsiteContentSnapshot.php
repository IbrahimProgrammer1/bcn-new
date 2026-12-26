<?php

namespace App\Console\Commands;

use App\Models\ContentItem;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

class ExportWebsiteContentSnapshot extends Command
{
    protected $signature = 'content:snapshot';

    protected $description = 'Save all current admin content edits and uploaded photos into the seeder files for deployment';

    public function handle(): int
    {
        $items = ContentItem::query()
            ->orderBy('section')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        if ($items->isEmpty()) {
            $this->error('No content items found in the database to export.');

            return self::FAILURE;
        }

        $records = $items->map(static fn (ContentItem $item): array => [
            'section' => $item->section,
            'slug' => $item->slug,
            'title' => $item->title,
            'content' => $item->data ?? [],
            'is_published' => (bool) $item->is_published,
            'sort_order' => (int) $item->sort_order,
        ])->values()->all();

        $jsonPath = database_path('seeders/data/website-content.json');
        File::ensureDirectoryExists(dirname($jsonPath));
        File::put(
            $jsonPath,
            json_encode($records, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n"
        );

        // Sync uploaded media files into database/seeders/media so deployments include all images
        $seedMediaDir = database_path('seeders/media');
        File::ensureDirectoryExists($seedMediaDir);

        $disk = Storage::disk('public');
        $liveFiles = collect($disk->allFiles('media'));
        $copied = 0;
        $liveNames = [];

        foreach ($liveFiles as $relativePath) {
            $fileName = basename($relativePath);
            $liveNames[] = $fileName;
            $source = $disk->path($relativePath);
            $target = $seedMediaDir . DIRECTORY_SEPARATOR . $fileName;

            if (is_file($source)) {
                File::copy($source, $target);
                $copied++;
            }
        }

        // Remove stale files from seeders/media that were deleted from storage
        foreach (File::files($seedMediaDir) as $existing) {
            if (! in_array($existing->getFilename(), $liveNames, true)) {
                File::delete($existing->getPathname());
            }
        }

        $this->info("Saved {$items->count()} content items to database/seeders/data/website-content.json and {$copied} photos to database/seeders/media/.");

        return self::SUCCESS;
    }
}
