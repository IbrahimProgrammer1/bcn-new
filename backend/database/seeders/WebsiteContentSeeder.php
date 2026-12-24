<?php

namespace Database\Seeders;

use App\Services\WebsiteContentImporter;
use Illuminate\Database\Seeder;

class WebsiteContentSeeder extends Seeder
{
    public function run(WebsiteContentImporter $importer): void
    {
        $importer->importMissing();
    }
}