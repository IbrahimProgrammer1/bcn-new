<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\WebsiteContentImporter;
use Illuminate\Http\RedirectResponse;

class ImportWebsiteContentController extends Controller
{
    public function __invoke(WebsiteContentImporter $importer): RedirectResponse
    {
        $imported = $importer->importMissing();

        return redirect()
            ->route('admin.dashboard')
            ->with('status', $imported > 0
                ? "Added {$imported} missing website content items. Existing admin edits were kept."
                : 'All original website content is already available. No existing records were changed.');
    }
}