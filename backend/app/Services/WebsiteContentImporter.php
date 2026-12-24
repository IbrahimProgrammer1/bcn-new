<?php

namespace App\Services;

use App\Models\ContentItem;
use Illuminate\Support\Facades\DB;
use JsonException;
use RuntimeException;

class WebsiteContentImporter
{
    /**
     * Add the site's original content where a matching record does not exist.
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
}