<?php

use App\Http\Controllers\Admin\AdminAuthController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminPreviewController;
use App\Http\Controllers\Admin\ContentItemController;
use App\Http\Controllers\Admin\ImportWebsiteContentController;
use App\Http\Controllers\Admin\MediaController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/brand/logo', static function () {
        return response()->file(base_path('../public/brand/bcn-crest.png'));
    })->name('brand.logo');

    Route::get('/login', [AdminAuthController::class, 'create'])->name('login');
    Route::post('/login', [AdminAuthController::class, 'store'])->middleware('throttle:6,1')->name('login.store');

    Route::middleware('admin')->group(function () {
        Route::get('/', AdminDashboardController::class)->name('dashboard');
        Route::get('/preview', [AdminPreviewController::class, 'show'])->name('preview');
        Route::get('/preview/canvas', [AdminPreviewController::class, 'canvas'])->name('preview.canvas');
        Route::post('/logout', [AdminAuthController::class, 'destroy'])->name('logout');
        Route::post('/import-website-content', ImportWebsiteContentController::class)->name('content.import');

        Route::get('/content/{section}', [ContentItemController::class, 'index'])->name('content.index');
        Route::post('/custom-pages/toggle-all-pages-nav', [ContentItemController::class, 'toggleAllPagesNavbar'])->name('custom-pages.toggle-nav');
        Route::post('/custom-pages/{item}/toggle-visibility', [ContentItemController::class, 'toggleCustomPageVisibility'])->name('custom-pages.toggle-visibility');
        Route::get('/content/{section}/create', [ContentItemController::class, 'create'])->name('content.create');
        Route::post('/content/{section}', [ContentItemController::class, 'store'])->name('content.store');
        Route::get('/content/{section}/{item}/edit', [ContentItemController::class, 'edit'])->name('content.edit');
        Route::put('/content/{section}/{item}', [ContentItemController::class, 'update'])->name('content.update');
        Route::delete('/content/{section}/{item}', [ContentItemController::class, 'destroy'])->name('content.destroy');

        Route::get('/media', [MediaController::class, 'index'])->name('media.index');
        Route::post('/media', [MediaController::class, 'store'])->name('media.store');
        Route::delete('/media', [MediaController::class, 'destroy'])->name('media.destroy');
    });
});
