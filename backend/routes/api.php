<?php

use App\Http\Controllers\Api\PublicContentController;
use Illuminate\Support\Facades\Route;

Route::middleware('throttle:120,1')->prefix('v1')->group(function () {
    Route::get('/content', [PublicContentController::class, 'index'])->name('api.content.index');
    Route::get('/content/{section}', [PublicContentController::class, 'section'])
        ->whereIn('section', array_keys(config('content.sections', [])))
        ->name('api.content.section');
});