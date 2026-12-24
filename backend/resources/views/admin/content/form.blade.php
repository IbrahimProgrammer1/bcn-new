@extends('admin.layout')

@section('title', $item ? 'Edit ' . $item->title : 'New ' . $sectionTitle)

@section('content')
@php($isSystemSettings = $item && in_array($item->slug, ['settings', 'main'], true))
@php($isCustomPage = $section === 'custom_pages')
@php($isCoursesNavigationItem = $section === 'navigation' && $item?->slug === 'courses')
@php($openAdvanced = $errors->has('slug') || $errors->has('content_json'))
@php($embedMode = !empty($isEmbedded))

@if ($embedMode && session('preview_saved'))
    <script>
        if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: 'bcn-preview-refresh' }, window.location.origin);
        }
    </script>
@endif

@php($backSection = match($section) { 'about_principles', 'about_badges' => 'about', 'hero_statistics' => 'hero', default => $section })
<div class="editor-wrap">
    <div class="page-head" style="margin-bottom:18px">
        <div>
            <h1 style="font-size:{{ $embedMode ? '20px' : '24px' }}">{{ $item ? $item->title : 'New ' . $sectionTitle }}</h1>
            <p style="font-size:13.5px">Update the fields below and click Save.</p>
        </div>
        <div class="page-actions">
            @if (!$embedMode)
                <a class="btn btn-secondary btn-sm" href="{{ route('admin.content.index', $backSection) }}">
                    @include('admin.partials.icon', ['name' => 'arrow-left', 'size' => 14])
                    <span>Back</span>
                </a>
            @endif
            <button class="btn btn-sm" type="submit" form="content-form">
                @include('admin.partials.icon', ['name' => 'check', 'size' => 15])
                <span>{{ $item ? 'Save' : 'Create' }}</span>
            </button>
        </div>
    </div>

    <form id="content-form" method="POST" action="{{ $item ? route('admin.content.update', [$section, $item->id]) : route('admin.content.store', $section) }}">
        @csrf
        @if ($item) @method('PUT') @endif
        @if ($embedMode) <input type="hidden" name="_embed" value="1"> @endif

        <!-- Compact Visibility & Order Bar (only for regular list items; settings are always live & unordered) -->
        @if ($isSystemSettings)
            <input type="hidden" name="is_published" value="1">
            <input type="hidden" name="sort_order" value="{{ old('sort_order', $item?->sort_order ?? 0) }}">
            <input type="hidden" id="title" name="title" value="{{ old('title', $item?->title) }}">
        @else
            <div class="editor-meta-bar">
                <input type="hidden" name="is_published" value="0">
                <label class="meta-inline" style="cursor:pointer">
                    <span class="switch">
                        <input type="checkbox" name="is_published" value="1" @checked((string) old('is_published', $item ? ($item->is_published ? '1' : '0') : ($isCustomPage ? '0' : '1')) === '1')>
                        <span class="switch-track"></span>
                    </span>
                    <span>Show on website</span>
                </label>

                <label class="meta-inline" for="sort_order" style="font-size:12.5px;color:var(--ink-secondary)">
                    <span>Order</span>
                    <input id="sort_order" class="meta-order-input" name="sort_order" type="number" min="0" max="1000000" value="{{ old('sort_order', $item?->sort_order ?? 1) }}" required>
                </label>
            </div>
        @endif

        @if ($isCustomPage)
            <section class="card" style="padding:18px 20px;margin-bottom:16px">
                <div style="margin-bottom:16px">
                    <strong style="font-size:15px;display:block">Page builder</strong>
                    <p class="muted" style="font-size:13px;margin-top:4px">Create articles, course pages, galleries, e-library resources, or video pages. Pages start as drafts until you publish them.</p>
                    <p class="muted" style="font-size:12px;margin-top:5px">Use content blocks for headings, text, photos, videos, links, quotes, lists, and downloads. Add or remove fields and blocks as needed.</p>
                </div>
                <div class="fields-grid">
                    <div class="field">
                        <label for="page-type">Page type</label>
                        <select id="page-type" class="input" name="page_type">
                            @foreach (['standard' => 'Standard page', 'article' => 'Article', 'course' => 'Course page', 'gallery' => 'Gallery', 'library' => 'E-library', 'video' => 'Video page'] as $value => $label)
                                <option value="{{ $value }}" @selected(old('page_type', data_get($item?->data ?? [], 'pageType', 'standard')) === $value)>{{ $label }}</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="field">
                        <label for="slug">Page address</label>
                        <div style="display:flex;align-items:center;gap:8px">
                            <span class="muted" style="font-size:12px;white-space:nowrap">{{ $frontendUrl }}/pages/</span>
                            <input id="slug" class="input" name="slug" value="{{ old('slug', $item?->slug) }}" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" maxlength="120" placeholder="auto-generated" required>
                        </div>
                        <p class="muted" style="font-size:11.5px;margin-top:5px">Public link: <a id="page-url-preview" href="{{ $frontendUrl }}/pages/{{ $item?->slug ?: 'your-page' }}" target="_blank" rel="noreferrer">{{ $frontendUrl }}/pages/{{ $item?->slug ?: 'your-page' }}</a></p>
                    </div>
                </div>
            </section>
        @endif

        <!-- Main Compact Form Card -->
        <section class="card" style="padding:20px">
            @if (!$isSystemSettings)
                <div class="field" style="margin-bottom:16px">
                    <label for="title">{{ $section === 'faculty' ? 'Full Name' : ($section === 'news' ? 'Headline' : 'Title') }}</label>
                    <input id="title" class="input input-lg" name="title" value="{{ old('title', $item?->title) }}" maxlength="255" placeholder="Enter a clear title..." required>
                </div>
            @endif

            <div id="json-tree" class="fields-grid"></div>
            <p id="editor-error" style="color:var(--danger);font-size:12.5px;margin-top:10px" role="alert" hidden></p>
        </section>

        <!-- Minimal Advanced Drawer (Closed by default) -->
        <details class="advanced-box" @if ($openAdvanced) open @endif>
            <summary>
                <span>Advanced (URL key &amp; JSON)</span>
                @include('admin.partials.icon', ['name' => 'chevron-down', 'size' => 14])
            </summary>
            <div class="advanced-body">
                @unless ($isCustomPage)
                    <div class="field">
                        <label for="slug">URL Key</label>
                        <input id="slug" class="input" name="slug" value="{{ old('slug', $item?->slug) }}" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" maxlength="120" placeholder="auto-generated" @readonly($isSystemSettings) required>
                    </div>
                @endunless
                <div class="field">
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
                        <label for="content-json" style="margin:0">Raw JSON</label>
                        <button id="toggle-raw-btn" class="btn btn-ghost btn-sm" type="button">Edit JSON</button>
                    </div>
                    <div id="raw-editor" hidden>
                        <textarea id="content-json" name="content_json" class="textarea raw-json" spellcheck="false" required>{{ old('content_json', $contentJson) }}</textarea>
                    </div>
                </div>
            </div>
        </details>

        <div class="save-bar">
            <button class="btn" type="submit">
                @include('admin.partials.icon', ['name' => 'check', 'size' => 15])
                <span>{{ $item ? 'Save Changes' : 'Create Item' }}</span>
            </button>
            @if (!$embedMode)
                <a class="btn btn-secondary" href="{{ route('admin.content.index', $backSection) }}">Cancel</a>
            @endif
        </div>
    </form>
</div>

<!-- Photo Picker Modal -->
<div id="photo-modal" class="modal-backdrop" hidden role="dialog" aria-modal="true" aria-labelledby="photo-modal-title">
    <div class="modal">
        <div class="modal-head">
            <h2 id="photo-modal-title">Choose a Photo</h2>
            <button id="photo-modal-close" class="icon-btn" type="button" aria-label="Close">
                @include('admin.partials.icon', ['name' => 'x', 'size' => 18])
            </button>
        </div>
        <div class="modal-body">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--border)">
                <div>
                    <strong style="font-size:13.5px;display:block">Upload a new photo</strong>
                    <span class="muted" style="font-size:12px">JPG, PNG, WebP, or GIF (max 5 MB)</span>
                </div>
                <label class="btn btn-sm" style="cursor:pointer">
                    @include('admin.partials.icon', ['name' => 'upload', 'size' => 14])
                    <span id="modal-upload-label">Upload</span>
                    <input id="modal-upload-input" type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden>
                </label>
            </div>
            <p id="modal-upload-error" style="color:var(--danger);font-size:12.5px;margin-top:8px" hidden></p>

            <div id="picker-grid" class="picker-grid"></div>
            <p id="picker-empty" class="muted" style="text-align:center;padding:28px 0;font-size:13.5px" hidden>No photos uploaded yet. Upload one above.</p>
        </div>
    </div>
</div>

<script>
    (() => {
        const form = document.getElementById('content-form');
        const titleInput = document.getElementById('title');
        const slugInput = document.getElementById('slug');
        const rawEditor = document.getElementById('raw-editor');
        const rawInput = document.getElementById('content-json');
        const tree = document.getElementById('json-tree');
        const errorBox = document.getElementById('editor-error');
        const toggleRawBtn = document.getElementById('toggle-raw-btn');
        const sectionName = @json($section);
        const isSystemSettings = @json($isSystemSettings);
        const isCustomPage = @json($isCustomPage);
        const isCoursesNavigationItem = @json($isCoursesNavigationItem);
        const frontendUrl = @json($frontendUrl);
        const pageTypeSelect = document.getElementById('page-type');
        const pageUrlPreview = document.getElementById('page-url-preview');
        const mediaUploadUrl = @json(route('admin.media.store'));
        const maxUploadBytes = @json($maxUploadBytes ?? (2 * 1024 * 1024));
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';
        const isNewItem = @json($item === null);
        let mediaLibrary = @json($mediaLibrary);

        // Hide internal technical, unused, & duplicate keys from normal view (preserved/synced in JSON on save)
        const hiddenKeys = new Set([
            'id', 'slug', 'key', 'accent', 'archiveGroup', 'photoCount', 'status', 'authorImage',
            'coordinates', 'mapTitle', 'applyProgram', 'exploreHref',
            'categories', 'filters', 'applyButtonPrefix', 'eligibilityLinkLabel',
            'availablePlacesLabel', 'openPlacesLabel', 'enrollmentLabel', 'deadlinePrefix',
            'homeInteractionHint', 'emptyMessage', 'leadStoryLabel', 'leadReadAction', 'secondaryReadAction',
        ]);
        if (!isSystemSettings) {
            if (['faculty', 'programs', 'accreditations', 'admissions', 'location'].includes(sectionName)) {
                hiddenKeys.add('name');
            }
            if (['hero', 'about_principles', 'clinical_pathway', 'events', 'news', 'eligibility'].includes(sectionName)) {
                hiddenKeys.add('title');
            }
            if (['hero_statistics', 'about_badges', 'navigation'].includes(sectionName)) {
                hiddenKeys.add('label');
            }
            if (sectionName === 'hero') {
                hiddenKeys.add('tag');
                hiddenKeys.add('metric');
            }
            if (sectionName === 'events') {
                hiddenKeys.add('number');
                hiddenKeys.add('shortTitle');
                hiddenKeys.add('shortDate');
            }
            if (sectionName === 'about_principles') {
                hiddenKeys.add('number');
            }
            if (sectionName === 'clinical_pathway') {
                hiddenKeys.add('step');
            }
        }
        if (isCustomPage) hiddenKeys.add('pageType');

        let slugTouched = !isNewItem || (slugInput.value.trim() !== '');
        const slugify = (str) => str.toLowerCase().trim()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .slice(0, 120);

        const updatePageUrlPreview = () => {
            if (!pageUrlPreview) return;
            const url = `${frontendUrl}/pages/${slugInput.value || 'your-page'}`;
            pageUrlPreview.href = url;
            pageUrlPreview.textContent = url;
        };

        slugInput.addEventListener('input', () => {
            slugTouched = true;
            updatePageUrlPreview();
        });
        titleInput.addEventListener('input', () => {
            if (!slugTouched && !slugInput.readOnly) {
                slugInput.value = slugify(titleInput.value) || 'item';
                updatePageUrlPreview();
            }
        });
        updatePageUrlPreview();

        let content;
        let rawMode = false;

        try {
            content = JSON.parse(rawInput.value || '{}');
            if (!content || Array.isArray(content) || typeof content !== 'object') content = {};
        } catch {
            content = {};
            rawMode = true;
        }
        const findShortCoursesGroup = () => Array.isArray(content.groups)
            ? content.groups.find((group) => group && typeof group === 'object' && (
                group.key === 'shortCourses' ||
                String(group.title || '').toLowerCase().includes('short course') ||
                (Array.isArray(group.sections) && group.sections.some((section) => /technician certification|ultrasound course/i.test(section?.title || '')))
            ))
            : null;
        const isShortCourseItemsArray = (path) => {
            if (!isCoursesNavigationItem || path[0] !== 'groups') return false;
            const group = content.groups?.[Number(path[1])];
            if (!group || (group.key !== 'shortCourses' && group !== findShortCoursesGroup())) return false;
            return (path.length === 3 && path[2] === 'items') ||
                (path.length === 5 && path[2] === 'sections' && path[4] === 'items');
        };
        if (isCoursesNavigationItem) {
            const shortCoursesGroup = findShortCoursesGroup();
            if (shortCoursesGroup) shortCoursesGroup.key = 'shortCourses';
        }
        if (isCustomPage && pageTypeSelect) {
            content.pageType = pageTypeSelect.value;
            pageTypeSelect.addEventListener('change', () => {
                content.pageType = pageTypeSelect.value;
                if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
            });
        }

        const labelFor = (key) => String(key)
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .replace(/[_-]+/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());

        const isImageKey = (key) => /^(image|heroimage|mainimage|secondaryimage|crest|logo|photo|thumbnail|avatar|banner|cover|poster)$/i.test(String(key));
        const isLongKey = (key, val) => typeof val === 'string' && (
            val.length > 75 ||
            /description|summary|excerpt|quote|detail|caption|body|notes|address|overview/i.test(String(key))
        );

        const resolveImageSrc = (val) => {
            if (!val || typeof val !== 'string') return '';
            if (val.startsWith('media/')) return '/storage/' + val;
            if (val.startsWith('/')) return frontendUrl + val;
            if (/^https?:\/\//i.test(val)) return val;
            return '';
        };

        const atPath = (path) => path.reduce((v, k) => v[k], content);
        const setAtPath = (path, val) => {
            if (path.length === 0) content = val;
            else {
                const parent = atPath(path.slice(0, -1));
                parent[path[path.length - 1]] = val;
            }
        };

        const deleteAtPath = (path) => {
            if (!path.length) return;
            const parent = atPath(path.slice(0, -1));
            const key = path[path.length - 1];
            if (Array.isArray(parent)) parent.splice(Number(key), 1);
            else delete parent[key];
            errorBox.hidden = true;
            renderTree();
        };

        const createDeleteButton = (path, label) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'row-del-btn';
            button.title = `Remove ${label}`;
            button.setAttribute('aria-label', `Remove ${label}`);
            button.textContent = '×';
            button.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                deleteAtPath(path);
            });
            return button;
        };

        const createAddFieldButton = (target) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'btn btn-secondary btn-sm';
            button.textContent = '+ Add field';
            button.addEventListener('click', () => {
                const fieldName = window.prompt('Enter a field name (letters, numbers, and underscores):');
                if (fieldName === null) return;
                const key = fieldName.trim();
                if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(key)) {
                    errorBox.textContent = 'Use a field name that starts with a letter and contains only letters, numbers, or underscores.';
                    errorBox.hidden = false;
                    return;
                }
                if (Object.prototype.hasOwnProperty.call(target, key)) {
                    errorBox.textContent = 'That field already exists.';
                    errorBox.hidden = false;
                    return;
                }
                target[key] = '';
                errorBox.hidden = true;
                renderTree();
            });
            return button;
        };

        // Photo Picker Modal
        const modal = document.getElementById('photo-modal');
        const pickerGrid = document.getElementById('picker-grid');
        const pickerEmpty = document.getElementById('picker-empty');
        const modalClose = document.getElementById('photo-modal-close');
        const modalUploadInput = document.getElementById('modal-upload-input');
        const modalUploadLabel = document.getElementById('modal-upload-label');
        const modalUploadError = document.getElementById('modal-upload-error');
        let activeImageCallback = null;

        const renderPickerGrid = () => {
            pickerGrid.replaceChildren();
            pickerEmpty.hidden = mediaLibrary.length > 0;
            mediaLibrary.forEach((file) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'picker-item';
                const img = document.createElement('img');
                img.src = file.url;
                img.alt = file.name;
                img.loading = 'lazy';
                const span = document.createElement('span');
                span.textContent = file.name;
                btn.append(img, span);
                btn.addEventListener('click', () => {
                    if (activeImageCallback) activeImageCallback(file.path);
                    modal.hidden = true;
                });
                pickerGrid.append(btn);
            });
        };

        const openPhotoModal = (onSelect) => {
            activeImageCallback = onSelect;
            modalUploadError.hidden = true;
            renderPickerGrid();
            modal.hidden = false;
        };

        modalClose.addEventListener('click', () => { modal.hidden = true; });
        modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });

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

        modalUploadInput.addEventListener('change', async () => {
            const rawFile = modalUploadInput.files?.[0];
            if (!rawFile) return;
            modalUploadError.hidden = true;
            if (rawFile.size > 5 * 1024 * 1024) {
                modalUploadError.textContent = 'This photo is larger than 5 MB. Please choose an image under 5 MB.';
                modalUploadError.hidden = false;
                modalUploadInput.value = '';
                return;
            }
            modalUploadLabel.textContent = 'Uploading...';
            try {
                const file = await optimizeImageForUpload(rawFile);
                const fd = new FormData();
                fd.append('image', file);
                const res = await fetch(mediaUploadUrl, {
                    method: 'POST',
                    headers: { 'X-CSRF-TOKEN': csrfToken, 'Accept': 'application/json' },
                    body: fd,
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.message || 'Upload failed.');
                mediaLibrary.unshift(data);
                if (activeImageCallback) activeImageCallback(data.path);
                modal.hidden = true;
            } catch (err) {
                modalUploadError.textContent = err.message || 'Could not upload photo.';
                modalUploadError.hidden = false;
            } finally {
                modalUploadLabel.textContent = 'Upload';
                modalUploadInput.value = '';
            }
        });

        const summaryLabelFor = (entry, idx) => {
            if (entry && typeof entry === 'object') {
                const found = entry.label || entry.title || entry.name || entry.heading || entry.caption;
                if (typeof found === 'string' && found.trim()) return found.trim();
            }
            return `Item ${idx + 1}`;
        };

        const createShortCourseField = (fieldLabel, value, path, placeholder, onInput = null) => {
            const field = document.createElement('div');
            field.className = 'field';
            const label = document.createElement('label');
            const fieldId = `short-course-${path.join('-')}-${fieldLabel.toLowerCase().replace(/\s+/g, '-')}`;
            label.htmlFor = fieldId;
            label.textContent = fieldLabel;
            const input = document.createElement('input');
            input.id = fieldId;
            input.className = 'input';
            input.type = 'text';
            input.value = typeof value === 'string' ? value : '';
            input.placeholder = placeholder;
            input.addEventListener('input', () => {
                setAtPath(path, input.value);
                if (onInput) onInput(input.value);
            });
            field.append(label, input);
            return { field, input };
        };

        const renderNode = (value, key, path, isNested = false) => {
            // Arrays / Lists
            if (Array.isArray(value)) {
                const box = document.createElement('div');
                box.className = 'list-block field-full';

                const head = document.createElement('div');
                head.className = 'list-head';
                const title = document.createElement('span');
                title.className = 'list-title';
                title.textContent = `${labelFor(key)} (${value.length})`;

                const addBtn = document.createElement('button');
                addBtn.type = 'button';
                addBtn.className = 'btn btn-secondary btn-sm';
                addBtn.style.height = '28px';
                addBtn.style.fontSize = '12px';
                addBtn.textContent = '+ Add';
                addBtn.addEventListener('click', () => {
                    const sample = value.length ? value[0] : '';
                    const blank = sample && typeof sample === 'object'
                        ? Object.fromEntries(Object.keys(sample).map((k) => [k, typeof sample[k] === 'boolean' ? false : (Array.isArray(sample[k]) ? [] : '')]))
                        : (sectionName === 'custom_pages' && key === 'blocks'
                            ? { type: 'text', heading: '', body: '', image: '', videoUrl: '', linkLabel: '', linkUrl: '' }
                            : '');
                    value.push(blank);
                    renderTree();
                });

                head.append(title, addBtn, createDeleteButton(path, labelFor(key)));
                box.append(head);

                const list = document.createElement('div');
                list.className = 'simple-list';

                value.forEach((entry, idx) => {
                    // Simple string/number list item -> compact single row
                    if (entry === null || typeof entry !== 'object') {
                        const row = document.createElement('div');
                        row.className = 'simple-list-row';
                        const inp = document.createElement('input');
                        inp.className = 'input';
                        inp.type = typeof entry === 'number' ? 'number' : 'text';
                        inp.value = entry ?? '';
                        inp.addEventListener('input', () => {
                            value[idx] = inp.type === 'number' ? Number(inp.value || 0) : inp.value;
                        });
                        const del = document.createElement('button');
                        del.type = 'button';
                        del.className = 'row-del-btn';
                        del.title = 'Remove';
                        del.textContent = '×';
                        del.addEventListener('click', () => { value.splice(idx, 1); renderTree(); });
                        row.append(inp, del);
                        list.append(row);
                        return;
                    }

                    // Object list item -> compact collapsible accordion row
                    const details = document.createElement('details');
                    details.className = 'compact-item';

                    const summary = document.createElement('summary');
                    const nameSpan = document.createElement('span');
                    nameSpan.textContent = summaryLabelFor(entry, idx);
                    const isShortCourseItem = isShortCourseItemsArray(path);
                    let courseNameInput = null;

                    const summaryLabel = document.createElement('span');
                    summaryLabel.className = 'item-summary-label';
                    summaryLabel.append(nameSpan);

                    if (isShortCourseItem) {
                        const editName = document.createElement('button');
                        editName.type = 'button';
                        editName.className = 'row-edit-btn';
                        editName.title = 'Edit course name';
                        editName.setAttribute('aria-label', `Edit ${nameSpan.textContent}`);
                        const editIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                        editIcon.setAttribute('viewBox', '0 0 24 24');
                        editIcon.setAttribute('width', '15');
                        editIcon.setAttribute('height', '15');
                        editIcon.setAttribute('fill', 'none');
                        editIcon.setAttribute('stroke', 'currentColor');
                        editIcon.setAttribute('stroke-width', '1.8');
                        editIcon.setAttribute('stroke-linecap', 'round');
                        editIcon.setAttribute('stroke-linejoin', 'round');
                        const editPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                        editPath.setAttribute('d', 'm14 5 5 5M4 20l4.2-.9L19 8.3 15.7 5 4.9 15.8 4 20Z');
                        editIcon.append(editPath);
                        editName.append(editIcon);
                        editName.addEventListener('click', (event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            details.open = true;
                            courseNameInput?.focus();
                        });
                        summaryLabel.append(editName);
                    }

                    const del = document.createElement('button');
                    del.type = 'button';
                    del.className = 'row-del-btn';
                    del.title = 'Remove';
                    del.textContent = '×';
                    del.addEventListener('click', (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        value.splice(idx, 1);
                        renderTree();
                    });

                    summary.append(summaryLabel, del);
                    details.append(summary);

                    const body = document.createElement('div');
                    body.className = 'compact-item-body fields-grid';
                    if (isShortCourseItem) {
                        const courseItemPath = [...path, idx];
                        const nameEditor = createShortCourseField('Course name', entry.label, [...courseItemPath, 'label'], 'Enter course name', (name) => {
                            nameSpan.textContent = name.trim() || `Course ${idx + 1}`;
                        });
                        courseNameInput = nameEditor.input;
                        const urlEditor = createShortCourseField('Page URL', entry.href, [...courseItemPath, 'href'], '/pages/course-page');
                        body.append(nameEditor.field, urlEditor.field);
                    }
                    Object.entries(entry).forEach(([ck, cv]) => {
                        if (hiddenKeys.has(ck) || (isShortCourseItem && ['label', 'href'].includes(ck))) return;
                        body.append(renderNode(cv, ck, [...path, idx, ck], true));
                    });
                    details.append(body);
                    list.append(details);
                });

                box.append(list);
                return box;
            }

            // Nested Objects
            if (value && typeof value === 'object') {
                const details = document.createElement('details');
                details.className = 'compact-item field-full';
                details.open = !isNested;

                const summary = document.createElement('summary');
                const summaryLabel = document.createElement('span');
                summaryLabel.textContent = labelFor(key);
                summary.append(summaryLabel, createDeleteButton(path, labelFor(key)));
                details.append(summary);

                const body = document.createElement('div');
                body.className = 'compact-item-body fields-grid';
                const addFieldButton = createAddFieldButton(value);
                addFieldButton.style.gridColumn = '1 / -1';
                body.append(addFieldButton);
                Object.entries(value).forEach(([ck, cv]) => {
                    if (hiddenKeys.has(ck)) return;
                    body.append(renderNode(cv, ck, [...path, ck], true));
                });
                details.append(body);
                return details;
            }

            const wrapper = document.createElement('div');
            wrapper.className = 'field';

            // Boolean toggle
            if (typeof value === 'boolean') {
                const label = document.createElement('label');
                label.className = 'toggle-row';
                label.style.marginBottom = '0';
                const copy = document.createElement('span');
                copy.className = 'toggle-copy';
                const strong = document.createElement('strong');
                strong.textContent = labelFor(key);
                copy.append(strong);

                const sw = document.createElement('span');
                sw.className = 'switch';
                const cb = document.createElement('input');
                cb.type = 'checkbox';
                cb.checked = value;
                cb.addEventListener('change', () => setAtPath(path, cb.checked));
                const track = document.createElement('span');
                track.className = 'switch-track';
                sw.append(cb, track);

                label.append(copy, sw);
                wrapper.style.display = 'flex';
                wrapper.style.alignItems = 'center';
                wrapper.style.justifyContent = 'space-between';
                wrapper.append(label, createDeleteButton(path, labelFor(key)));
                return wrapper;
            }

            if (sectionName === 'custom_pages' && key === 'type' && path.includes('blocks')) {
                const labelRow = document.createElement('div');
                labelRow.style.display = 'flex';
                labelRow.style.alignItems = 'center';
                labelRow.style.justifyContent = 'space-between';
                const label = document.createElement('label');
                label.textContent = labelFor(key);
                const select = document.createElement('select');
                select.className = 'input';
                [
                    ['heading', 'Heading'],
                    ['text', 'Text'],
                    ['image', 'Image'],
                    ['video', 'Video'],
                    ['link', 'Link'],
                    ['quote', 'Quote'],
                    ['list', 'List'],
                    ['download', 'Download'],
                ].forEach(([value, name]) => {
                    const option = document.createElement('option');
                    option.value = value;
                    option.textContent = name;
                    select.append(option);
                });
                select.value = value || 'text';
                select.addEventListener('change', () => setAtPath(path, select.value));
                labelRow.append(label, createDeleteButton(path, labelFor(key)));
                wrapper.append(labelRow, select);
                return wrapper;
            }

            const label = document.createElement('label');
            label.textContent = labelFor(key);

            // Compact Image Picker (no raw path clutter)
            if (isImageKey(key) && typeof value === 'string') {
                wrapper.classList.add('field-full');
                const labelRow = document.createElement('div');
                labelRow.style.display = 'flex';
                labelRow.style.alignItems = 'center';
                labelRow.style.justifyContent = 'space-between';
                labelRow.append(label, createDeleteButton(path, labelFor(key)));
                wrapper.append(labelRow);
                const imgBox = document.createElement('div');
                imgBox.className = 'image-field';

                const left = document.createElement('div');
                left.className = 'image-field-left';

                const preview = document.createElement('div');
                preview.className = 'image-field-preview';

                const nameLabel = document.createElement('span');
                nameLabel.className = 'image-field-name';

                const updatePreview = (val) => {
                    preview.replaceChildren();
                    const src = resolveImageSrc(val);
                    if (src) {
                        const img = document.createElement('img');
                        img.src = src;
                        img.alt = labelFor(key);
                        img.onerror = () => { preview.textContent = 'IMG'; };
                        preview.append(img);
                        nameLabel.textContent = val.split('/').pop() || 'Photo selected';
                    } else {
                        preview.textContent = 'None';
                        nameLabel.textContent = 'No photo selected';
                    }
                };
                updatePreview(value);

                left.append(preview, nameLabel);

                const actions = document.createElement('div');
                actions.className = 'image-field-actions';

                const chooseBtn = document.createElement('button');
                chooseBtn.type = 'button';
                chooseBtn.className = 'btn btn-secondary btn-sm';
                chooseBtn.textContent = value ? 'Change Photo' : 'Choose Photo';
                chooseBtn.addEventListener('click', () => {
                    openPhotoModal((selectedPath) => {
                        setAtPath(path, selectedPath);
                        updatePreview(selectedPath);
                        chooseBtn.textContent = 'Change Photo';
                    });
                });

                const clearBtn = document.createElement('button');
                clearBtn.type = 'button';
                clearBtn.className = 'row-del-btn';
                clearBtn.title = 'Remove photo';
                clearBtn.textContent = '×';
                clearBtn.addEventListener('click', () => {
                    setAtPath(path, '');
                    updatePreview('');
                    chooseBtn.textContent = 'Choose Photo';
                });

                actions.append(chooseBtn, clearBtn);
                imgBox.append(left, actions);
                wrapper.append(imgBox);
                return wrapper;
            }

            // Long text -> full-width compact textarea; short text/number -> half-width grid input
            const isLong = isLongKey(key, value);
            if (isLong) wrapper.classList.add('field-full');
            const labelRow = document.createElement('div');
            labelRow.style.display = 'flex';
            labelRow.style.alignItems = 'center';
            labelRow.style.justifyContent = 'space-between';
            labelRow.append(label, createDeleteButton(path, labelFor(key)));

            const control = document.createElement(isLong ? 'textarea' : 'input');
            control.className = isLong ? 'textarea' : 'input';
            if (!isLong) {
                control.type = typeof value === 'number' ? 'number' : 'text';
            }
            control.value = value ?? '';
            control.addEventListener('input', () => {
                const next = control.type === 'number'
                    ? (control.value === '' ? 0 : Number(control.value))
                    : control.value;
                setAtPath(path, next);
            });

            wrapper.append(labelRow, control);
            return wrapper;
        };

        const renderTree = () => {
            tree.replaceChildren();
            Object.entries(content).forEach(([key, val]) => {
                if (hiddenKeys.has(key)) return;
                tree.append(renderNode(val, key, [key]));
            });
            const addFieldButton = createAddFieldButton(content);
            addFieldButton.style.gridColumn = '1 / -1';
            tree.append(addFieldButton);
            rawInput.value = JSON.stringify(content, null, 2);
        };

        toggleRawBtn.addEventListener('click', () => {
            if (!rawMode) {
                rawInput.value = JSON.stringify(content, null, 2);
                rawEditor.hidden = false;
                toggleRawBtn.textContent = 'Apply JSON';
                rawMode = true;
            } else {
                try {
                    const parsed = JSON.parse(rawInput.value || '{}');
                    if (!parsed || Array.isArray(parsed) || typeof parsed !== 'object') {
                        throw new Error('JSON must be an object.');
                    }
                    content = parsed;
                    if (isCustomPage && pageTypeSelect) {
                        pageTypeSelect.value = content.pageType || 'standard';
                    }
                    errorBox.hidden = true;
                    rawEditor.hidden = true;
                    toggleRawBtn.textContent = 'Edit JSON';
                    rawMode = false;
                    renderTree();
                } catch {
                    errorBox.textContent = 'Invalid JSON syntax. Please fix it before applying.';
                    errorBox.hidden = false;
                }
            }
        });

        form.addEventListener('submit', () => {
            if (!slugInput.value.trim() && !slugInput.readOnly) {
                slugInput.value = slugify(titleInput.value) || 'item-' + Date.now();
            }
            if (!rawMode) {
                if (isCustomPage && pageTypeSelect) content.pageType = pageTypeSelect.value;
                if (sectionName === 'events' && !isSystemSettings) {
                    if (typeof content.shortTitle === 'string' && titleInput.value.trim()) {
                        content.shortTitle = titleInput.value.trim();
                    }
                    if (typeof content.shortDate === 'string' && typeof content.date === 'string' && content.date.trim()) {
                        content.shortDate = content.date.trim();
                    }
                }
                rawInput.value = JSON.stringify(content, null, 2);
            }
        });

        if (rawMode) {
            rawEditor.hidden = false;
            toggleRawBtn.textContent = 'Apply JSON';
        } else {
            renderTree();
        }
    })();
</script>
@endsection
