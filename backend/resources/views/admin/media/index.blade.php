@extends('admin.layout')

@section('title', 'Photos')

@section('content')
<div class="page-head">
    <div>
        <h1>Photos</h1>
        <p>Upload photos here or pick them directly whenever you edit any page on the website.</p>
    </div>
    <div class="page-actions">
        <a class="btn btn-secondary" href="{{ route('admin.dashboard') }}">
            @include('admin.partials.icon', ['name' => 'arrow-left', 'size' => 15])
            <span>Back to Home</span>
        </a>
    </div>
</div>

<form id="upload-form" method="POST" action="{{ route('admin.media.store') }}" enctype="multipart/form-data">
    @csrf
    <label id="dropzone" class="dropzone" for="image">
        <input id="image" type="file" name="image" accept="image/jpeg,image/png,image/webp,image/gif" required>
        <span class="empty-icon" style="margin-bottom:12px">
            @include('admin.partials.icon', ['name' => 'upload', 'size' => 24])
        </span>
        <strong id="dropzone-title" style="font-size:16px;color:var(--ink)">Click to upload a photo, or drag and drop</strong>
        <span class="muted" style="margin-top:4px;font-size:13.5px">JPG, PNG, WebP, or GIF · up to 5 MB</span>
    </label>
</form>

@if ($media->isEmpty())
    <section class="card empty-state">
        <span class="empty-icon">@include('admin.partials.icon', ['name' => 'image', 'size' => 26])</span>
        <h2>No photos uploaded yet</h2>
        <p>Drop a photo in the box above. Once uploaded, you can pick it with one click inside any page editor.</p>
    </section>
@else
    <div class="media-grid">
        @foreach ($media as $file)
            <article class="media-card">
                <a class="media-thumb" href="{{ $file['url'] }}" target="_blank" rel="noreferrer" title="Open full size">
                    <img src="{{ $file['url'] }}" alt="{{ $file['name'] }}" loading="lazy">
                </a>
                <div class="media-body">
                    <span class="media-name" title="{{ $file['name'] }}">{{ $file['name'] }}</span>
                    <span class="media-size">{{ number_format($file['size'] / 1024, 1) }} KB</span>
                    <div class="item-actions">
                        <button class="btn btn-secondary btn-sm" type="button" data-copy-path="{{ $file['path'] }}" style="flex:1">
                            @include('admin.partials.icon', ['name' => 'copy', 'size' => 14])
                            <span>Copy Path</span>
                        </button>
                        <form method="POST" action="{{ route('admin.media.destroy') }}" onsubmit="return confirm('Delete this photo? Pages using it will need a new photo.')">
                            @csrf
                            @method('DELETE')
                            <input type="hidden" name="path" value="{{ $file['path'] }}">
                            <button class="btn btn-danger btn-sm" type="submit" aria-label="Delete {{ $file['name'] }}">
                                @include('admin.partials.icon', ['name' => 'trash', 'size' => 14])
                            </button>
                        </form>
                    </div>
                </div>
            </article>
        @endforeach
    </div>
@endif

<script>
    (() => {
        const form = document.getElementById('upload-form');
        const input = document.getElementById('image');
        const dropzone = document.getElementById('dropzone');
        const title = document.getElementById('dropzone-title');
        const maxUploadBytes = @json($maxUploadBytes ?? (2 * 1024 * 1024));
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';

        const optimizeImageForUpload = async (file) => {
            const safeLimit = Math.floor(maxUploadBytes * 0.88);
            if (file.size <= safeLimit || file.type === 'image/gif') return file;

            const bitmap = await createImageBitmap(file);
            let width = bitmap.width;
            let height = bitmap.height;
            const maxDim = 2000;
            if (width > maxDim || height > maxDim) {
                const ratio = Math.min(maxDim / width, maxDim / height);
                width = Math.round(width * ratio);
                height = Math.round(height * ratio);
            }

            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            let blob = null;
            for (const scale of [1, 0.8, 0.65]) {
                canvas.width = Math.max(1, Math.round(width * scale));
                canvas.height = Math.max(1, Math.round(height * scale));
                ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
                for (const quality of [0.88, 0.78, 0.65]) {
                    blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
                    if (blob && blob.size <= safeLimit) {
                        const baseName = file.name.replace(/\.[^.]+$/, '') || 'photo';
                        return new File([blob], `${baseName}.jpg`, { type: 'image/jpeg' });
                    }
                }
            }
            if (blob) {
                const baseName = file.name.replace(/\.[^.]+$/, '') || 'photo';
                return new File([blob], `${baseName}.jpg`, { type: 'image/jpeg' });
            }
            return file;
        };

        input?.addEventListener('change', async () => {
            const rawFile = input.files?.[0];
            if (!rawFile) return;
            if (rawFile.size > 5 * 1024 * 1024) {
                title.textContent = 'This photo is larger than 5 MB. Please choose an image under 5 MB.';
                input.value = '';
                return;
            }
            title.textContent = 'Uploading photo...';
            try {
                const file = await optimizeImageForUpload(rawFile);
                const fd = new FormData();
                fd.append('image', file);
                const res = await fetch(form.action, {
                    method: 'POST',
                    headers: { 'X-CSRF-TOKEN': csrfToken, 'Accept': 'application/json' },
                    body: fd,
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.message || 'Upload failed.');
                window.location.reload();
            } catch (err) {
                title.textContent = err.message || 'Could not upload photo. Click to try again.';
                input.value = '';
            }
        });

        ['dragenter', 'dragover'].forEach((evt) => {
            dropzone?.addEventListener(evt, (e) => {
                e.preventDefault();
                dropzone.classList.add('dragover');
            });
        });

        ['dragleave', 'drop'].forEach((evt) => {
            dropzone?.addEventListener(evt, () => {
                dropzone.classList.remove('dragover');
            });
        });

        document.querySelectorAll('[data-copy-path]').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const path = btn.dataset.copyPath;
                try {
                    await navigator.clipboard.writeText(path);
                    const label = btn.querySelector('span');
                    if (label) {
                        const prev = label.textContent;
                        label.textContent = 'Copied!';
                        setTimeout(() => { label.textContent = prev; }, 1600);
                    }
                } catch {
                    prompt('Copy this image path:', path);
                }
            });
        });
    })();
</script>
@endsection
