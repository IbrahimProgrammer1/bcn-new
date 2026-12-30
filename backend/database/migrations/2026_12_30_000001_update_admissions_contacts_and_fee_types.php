<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $this->mergeRecord('site', 'settings', [
            'email' => 'britishcon3@gmail.com',
            'phone' => '+92-333-2112575',
            'whatsappNumber2' => '+92-342-1436177',
            'whatsappNumber3' => '+92-336-9338888',
        ]);
        $this->mergeRecord('programs', 'settings', [
            'applyButtonPrefix' => 'Inquire about',
        ]);
        $this->mergeRecord('footer', 'settings', [
            'primaryAction' => 'WhatsApp Admissions',
        ]);
        $this->mergeRecord('hero', 'settings', [
            'applyLabel' => 'Ask About Courses',
            'applyProgram' => '',
        ]);
        $this->mergeRecord('clinical_pathway', 'settings', [
            'actionLabel' => 'Ask About Clinical Training',
        ]);
        $this->mergeRecord('location', 'settings', [
            'tourButtonLabel' => 'Ask About a Campus Tour',
        ]);
        $this->mergeRecord('admissions', 'settings', [
            'applyButtonLabel' => 'Ask About This Program',
        ]);

        foreach (DB::table('content_items')->where('section', 'programs')->get(['id', 'data']) as $item) {
            $data = $this->decodeData($item->data);
            if (! array_key_exists('tuitionUnit', $data)) {
                continue;
            }

            $data['tuitionUnit'] = 'Admission Fee';
            $this->saveData($item->id, $data);
        }

        foreach (DB::table('content_items')->where('section', 'custom_pages')->get(['id', 'data']) as $item) {
            $data = $this->decodeData($item->data);
            if (($data['pageType'] ?? null) !== 'course') {
                continue;
            }

            $data['applyButtonLabel'] = 'Inquire About This Course';
            $data['admissionsButtonLabel'] = 'Contact Admissions on WhatsApp';
            $this->saveData($item->id, $data);
        }
    }

    public function down(): void
    {
    }

    private function mergeRecord(string $section, string $slug, array $updates): void
    {
        $item = DB::table('content_items')
            ->where('section', $section)
            ->where('slug', $slug)
            ->first(['id', 'data']);

        if (! $item) {
            return;
        }

        $this->saveData($item->id, array_replace($this->decodeData($item->data), $updates));
    }

    private function decodeData(mixed $data): array
    {
        if (is_array($data)) {
            return $data;
        }

        $decoded = json_decode((string) $data, true, 512, JSON_THROW_ON_ERROR);
        return is_array($decoded) ? $decoded : [];
    }

    private function saveData(int $id, array $data): void
    {
        DB::table('content_items')->where('id', $id)->update([
            'data' => json_encode($data, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
            'updated_at' => now(),
        ]);
    }
};