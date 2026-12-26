<?php

namespace App\Services;

use App\Models\ContentItem;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;
use JsonException;
use RuntimeException;

class WebsiteContentImporter
{
    /**
     * Add the site's saved content and media where a matching record/file does not exist.
     * Existing records are intentionally left untouched so imports cannot undo admin edits.
     *
     * @throws JsonException
     */
    public function importMissing(): int
    {
        $path = database_path('seeders/data/website-content.json');

        if (! is_file($path)) {
            throw new RuntimeException('The website content defaults file is missing.');
        }

        $this->importMissingMedia();

        $records = json_decode(file_get_contents($path), true, 512, JSON_THROW_ON_ERROR);
        return DB::transaction(function () use ($records): int {
            $created = 0;

            foreach ($records as $record) {
                $item = ContentItem::query()->firstOrCreate(
                    [
                        'section' => $record['section'],
                        'slug' => $record['slug'],
                    ],
                    [
                        'title' => $record['title'],
                        'data' => $record['content'],
                        'is_published' => $record['is_published'],
                        'sort_order' => $record['sort_order'],
                    ]
                );

                if ($item->wasRecentlyCreated) {
                    $created++;
                }
            }

            return $created;
        });
    }

    public function importMissingMedia(): int
    {
        $seedMediaDir = database_path('seeders/media');
        if (! is_dir($seedMediaDir)) {
            return 0;
        }

        $disk = Storage::disk('public');
        $targetDir = $disk->path('media');
        File::ensureDirectoryExists($targetDir);

        $restored = 0;
        foreach (File::files($seedMediaDir) as $file) {
            $target = $targetDir . DIRECTORY_SEPARATOR . $file->getFilename();
            if (! is_file($target)) {
                File::copy($file->getPathname(), $target);
                $restored++;
            }
        }

        return $restored;
    }
}