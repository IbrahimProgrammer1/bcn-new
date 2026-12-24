<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;

class MediaController extends Controller
{
    public static function maxUploadBytes(): int
    {
        $toBytes = static function (string $val): int {
            $val = trim($val);
            if ($val === '') {
                return 2 * 1024 * 1024;
            }
            $unit = strtolower(substr($val, -1));
            $num = (float) $val;

            return (int) match ($unit) {
                'g' => $num * 1024 * 1024 * 1024,
                'm' => $num * 1024 * 1024,
                'k' => $num * 1024,
                default => $num,
            };
        };

        $uploadMax = $toBytes((string) ini_get('upload_max_filesize'));
        $postMax = $toBytes((string) ini_get('post_max_size'));

        return max(256 * 1024, min($uploadMax, $postMax, 5 * 1024 * 1024));
    }

    public function index(Request $request): View|JsonResponse
    {
        $disk = Storage::disk('public');
        $media = collect($disk->allFiles('media'))
            ->map(fn (string $path): array => [
                'path' => $path,
                'name' => basename($path),
                'url' => '/storage/' . ltrim($path, '/'),
                'size' => $disk->size($path),
            ])
            ->sortByDesc('path')
            ->values();

        if ($request->wantsJson()) {
            return response()->json(['media' => $media]);
        }

        return view('admin.media.index', [
            'media' => $media,
            'maxUploadBytes' => self::maxUploadBytes(),
        ]);
    }

    public function store(Request $request): RedirectResponse|JsonResponse
    {
        $fileError = $_FILES['image']['error'] ?? UPLOAD_ERR_OK;
        if ($fileError === UPLOAD_ERR_INI_SIZE || $fileError === UPLOAD_ERR_FORM_SIZE) {
            $limitMb = round(self::maxUploadBytes() / (1024 * 1024), 1);
            $msg = "This photo is larger than the server's {$limitMb} MB upload limit. Please use a smaller image.";

            return $request->wantsJson()
                ? response()->json(['message' => $msg], 422)
                : back()->withErrors(['image' => $msg]);
        }

        $request->validate([
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp,gif', 'max:5120'],
        ]);

        $path = $request->file('image')->store('media', 'public');
        $disk = Storage::disk('public');

        if ($request->wantsJson()) {
            return response()->json([
                'path' => $path,
                'name' => basename($path),
                'url' => '/storage/' . ltrim($path, '/'),
                'size' => $disk->size($path),
            ], 201);
        }

        return redirect()
            ->route('admin.media.index')
            ->with('status', 'Photo uploaded and ready to use.');
    }

    public function destroy(Request $request): RedirectResponse
    {
        $values = $request->validate([
            'path' => ['required', 'string', 'max:500', 'regex:/\Amedia\/[A-Za-z0-9._\/-]+\z/', 'not_regex:/\.\./'],
        ]);

        $disk = Storage::disk('public');
        abort_unless($disk->exists($values['path']), 404);
        $disk->delete($values['path']);

        return redirect()->route('admin.media.index')->with('status', 'Image deleted.');
    }
}