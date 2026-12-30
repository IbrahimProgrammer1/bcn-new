<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('content_items')
            ->where('section', 'faculty')
            ->where('slug', 'faculty-placeholder')
            ->delete();
    }

    public function down(): void
    {
    }
};