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
                        <label for="slug">Page address (Direct URL)</label>
                        <div style="display:flex;align-items:center;gap:8px">
                            <span class="muted" style="font-size:12px;white-space:nowrap">{{ $frontendUrl }}/pages/</span>
                            <input id="slug" class="input" name="slug" value="{{ old('slug', $item?->slug) }}" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" maxlength="120" placeholder="auto-generated" required>
                        </div>
                        <p class="muted" style="font-size:11.5px;margin-top:5px">Direct link: <a id="page-url-preview" href="{{ $frontendUrl }}/pages/{{ $item?->slug ?: 'your-page' }}" target="_blank" rel="noreferrer">{{ $frontendUrl }}/pages/{{ $item?->slug ?: 'your-page' }}</a></p>
                    </div>
                </div>

                <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
                    <div style="padding:12px 14px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--border)">
                        <label class="toggle-row" style="margin:0;justify-content:space-between;gap:10px">
                            <span class="toggle-copy">
                                <strong style="font-size:13px;display:block">Show under “All Pages”</strong>
                                <span class="muted" style="font-size:11.5px;display:block;margin-top:2px">Turn off for direct-URL pages (such as courses linked from the Courses menu) so they don’t appear on <code>/pages</code>.</span>
                            </span>
                            <span class="switch" style="flex-shrink:0">
                                <input id="page-show-in-directory" type="checkbox">
                                <span class="switch-track"></span>
                            </span>
                        </label>
                    </div>

                    <div style="padding:12px 14px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--border)">
                        <label class="toggle-row" style="margin:0;justify-content:space-between;gap:10px">
                            <span class="toggle-copy">
                                <strong style="font-size:13px;display:block">Show in “More → Custom Pages” menu</strong>
                                <span class="muted" style="font-size:11.5px;display:block;margin-top:2px">Turn off so this page isn’t auto-added to the More dropdown. Direct links in the Courses dropdown will still work.</span>
                            </span>
                            <span class="switch" style="flex-shrink:0">
                                <input id="page-show-in-navigation" type="checkbox">
                                <span class="switch-track"></span>
                            </span>
                        </label>
                        <div id="page-nav-label-wrap" style="margin-top:10px" hidden>
                            <label for="page-navigation-label" style="font-size:11.5px;font-weight:600;color:var(--ink-secondary);display:block;margin-bottom:4px">Optional short menu label</label>
                            <input id="page-navigation-label" class="input" type="text" placeholder="Defaults to page title">
                        </div>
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

            @if ($section === 'news' && !$isSystemSettings)
                <div style="margin-bottom:18px;padding:14px 16px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border)">
                    <label for="news-external-url-input" style="font-size:13px;font-weight:700;color:var(--ink);display:block;margin-bottom:5px">
                        External Link (Optional — Opens in New Tab)
                    </label>
                    <input
                        id="news-external-url-input"
                        class="input"
                        type="url"
                        placeholder="https://example.com/article (leave empty to open normal on-site news page)"
                    >
                    <p class="muted" style="font-size:11.5px;margin-top:5px">
                        When a URL is added here, clicking this news item or “Open Link” on the Homepage and News page opens that link directly in a new browser tab.
                    </p>
                </div>
            @endif

            <div id="json-tree" class="fields-grid"></div>
            <p id="editor-error" style="color:var(--danger);font-size:12.5px;margin-top:10px" role="alert" hidden></p>
        </section>

        @if ($isCustomPage)
            <!-- Dedicated Course Formatting & Layout Studio (shown when Page type = Course page) -->
            <section id="course-layout-card" class="card" style="padding:20px;margin-top:16px" hidden>
                <div style="margin-bottom:16px">
                    <strong style="font-size:15.5px;display:block;color:var(--ink)">Course Header, “At a Glance” Bar &amp; Key Advantages</strong>
                    <p class="muted" style="font-size:12.5px;margin-top:4px">
                        Configure the course badge, duration pill, 3-column <em>Program at a Glance</em> summary strip, hero buttons, 2-column <em>Why Choose This Program</em> cards, and admissions callout box.
                    </p>
                </div>

                <div class="fields-grid">
                    <div class="field">
                        <label for="course-code-input">Course Code Badge</label>
                        <input id="course-code-input" class="input" type="text" placeholder="e.g. LAB · 1-YR or MLT · 2-YR">
                    </div>
                    <div class="field">
                        <label for="course-duration-input">Program Duration</label>
                        <input id="course-duration-input" class="input" type="text" list="course-duration-presets" placeholder="e.g. 1-Year Certification">
                        <datalist id="course-duration-presets">
                            <option value="6-Month Certificate"></option>
                            <option value="1-Year Certification"></option>
                            <option value="1-Year Diploma"></option>
                            <option value="18-Month Diploma"></option>
                            <option value="2-Year Diploma"></option>
                            <option value="4-Year Degree"></option>
                        </datalist>
                    </div>
                    <div class="field">
                        <label for="course-track-input">Qualification Track</label>
                        <input id="course-track-input" class="input" type="text" list="course-track-presets" placeholder="e.g. One Year Technician Certification">
                        <datalist id="course-track-presets">
                            <option value="One Year Technician Certification"></option>
                            <option value="2 Years Technician Certification"></option>
                            <option value="Ultrasound Courses"></option>
                            <option value="Diploma"></option>
                            <option value="Degree"></option>
                        </datalist>
                    </div>
                    <div class="field">
                        <label for="course-focus-input">Clinical Focus (3rd At-a-Glance Column)</label>
                        <input id="course-focus-input" class="input" type="text" placeholder="e.g. Diagnostic Pathology & Specimen Analysis">
                    </div>
                    <div class="field">
                        <label for="course-apply-btn-input">Primary Apply Button Text</label>
                        <input id="course-apply-btn-input" class="input" type="text" placeholder="Defaults to: Apply for This Course">
                    </div>
                    <div class="field">
                        <label for="course-sec-btn-input">Secondary Button Text &amp; Link</label>
                        <div style="display:flex;gap:8px">
                            <input id="course-sec-btn-input" class="input" type="text" placeholder="Compare Degree & Diploma Tracks" style="flex:1">
                            <input id="course-sec-url-input" class="input" type="text" placeholder="/#courses" style="width:130px">
                        </div>
                    </div>
                </div>

                <!-- 2-Column Key Advantages Cards Builder -->
                <div style="margin-top:20px;padding-top:18px;border-top:1px solid var(--border)">
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px">
                        <div>
                            <strong style="font-size:14px;display:block;color:var(--ink)">“Why Choose This Program” — 2-Column Advantage Cards</strong>
                            <span class="muted" style="font-size:12px">Wrap words in <code>*asterisks*</code> in the heading to style them in royal purple italic.</span>
                        </div>
                        <button id="add-course-highlight-btn" type="button" class="btn btn-secondary btn-sm">+ Add Advantage Card</button>
                    </div>

                    <div class="fields-grid" style="margin-bottom:12px">
                        <div class="field">
                            <label for="course-hl-eyebrow">Section Eyebrow</label>
                            <input id="course-hl-eyebrow" class="input" type="text" placeholder="Defaults to: Key Advantages">
                        </div>
                        <div class="field">
                            <label for="course-hl-heading">Section Heading</label>
                            <input id="course-hl-heading" class="input" type="text" placeholder="Defaults to: Why choose *this program*">
                        </div>
                    </div>

                    <div id="course-highlights-list" style="display:flex;flex-direction:column;gap:10px"></div>
                </div>

                <!-- Bottom Admissions Counseling Callout -->
                <div style="margin-top:20px;padding-top:18px;border-top:1px solid var(--border)">
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px">
                        <div>
                            <strong style="font-size:14px;display:block;color:var(--ink)">Bottom Admissions &amp; Intake Counseling Callout</strong>
                            <span class="muted" style="font-size:12px">Lavender callout box displayed below the course content sections.</span>
                        </div>
                        <label class="toggle-row" style="margin:0;gap:10px">
                            <span class="toggle-copy"><strong style="font-size:12.5px">Show Callout Box</strong></span>
                            <span class="switch">
                                <input id="course-admissions-toggle" type="checkbox" checked>
                                <span class="switch-track"></span>
                            </span>
                        </label>
                    </div>
                    <div id="course-admissions-fields" class="fields-grid">
                        <div class="field">
                            <label for="course-adm-heading">Callout Heading</label>
                            <input id="course-adm-heading" class="input" type="text" placeholder="Defaults to: Admissions & intake counseling">
                        </div>
                        <div class="field">
                            <label for="course-adm-btn">Callout Button Text</label>
                            <input id="course-adm-btn" class="input" type="text" placeholder="Defaults to: Request Syllabus & Apply">
                        </div>
                        <div class="field field-full">
                            <label for="course-adm-text">Callout Description</label>
                            <textarea id="course-adm-text" class="textarea" rows="2" placeholder="Leave blank for automatic course-specific admissions message..."></textarea>
                        </div>
                    </div>
                </div>
            </section>
        @endif

        @if (in_array($section, ['custom_pages', 'news', 'events'], true) && !$isSystemSettings)
            <!-- Visual Content Sections & Formatting Studio -->
            <section id="visual-blocks-studio" class="card" style="padding:20px;margin-top:16px">
                <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:14px">
                    <div style="max-width:640px">
                        <strong style="font-size:15.5px;display:block;color:var(--ink)">Formatted Content Sections &amp; Visual Blocks</strong>
                        <p class="muted" style="font-size:12.5px;margin-top:4px">
                            Build rich, structured layouts manually—no AI required. Click any style below to insert checklists, numbered cards, 2-column feature cards, pull quotes, callout boxes, timelines, photo galleries, videos, or downloads.
                        </p>
                    </div>
                    @if ($isCustomPage)
                        <button id="insert-course-preset-btn" type="button" class="btn btn-secondary btn-sm" hidden>
                            + Insert Standard Course Sections
                        </button>
                    @endif
                </div>

                <div id="block-style-palette" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:8px;padding:12px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border);margin-bottom:16px"></div>

                <div id="visual-blocks-list" style="display:flex;flex-direction:column;gap:12px"></div>
                <p id="visual-blocks-empty" class="muted" style="text-align:center;padding:18px 14px;border-radius:10px;border:1px dashed var(--border);font-size:13px" hidden>
                    No extra content blocks added yet. Click any formatting style button above to add sections to this page.
                </p>
            </section>
        @endif

        @if ($isCustomPage)
            <section id="related-courses-card" class="card" style="padding:18px 20px;margin-top:16px" hidden>
                <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:14px">
                    <div style="max-width:560px">
                        <strong style="font-size:15px;display:block">Related Courses</strong>
                        <p class="muted" style="font-size:12.5px;margin-top:4px">
                            Control which courses appear in the <em>Related courses</em> section at the bottom of this course page and the exact order they display in.
                        </p>
                    </div>
                    <label class="toggle-row" style="margin:0;gap:10px">
                        <span class="toggle-copy"><strong style="font-size:13px">Show Related Courses section</strong></span>
                        <span class="switch">
                            <input id="show-related-courses-toggle" type="checkbox" checked>
                            <span class="switch-track"></span>
                        </span>
                    </label>
                </div>

                <div id="related-courses-controls">
                    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:12px">
                        <select id="related-course-picker" class="input" style="flex:1;min-width:240px">
                            <option value="">+ Choose a course to add...</option>
                        </select>
                        <button id="add-related-course-btn" class="btn btn-secondary btn-sm" type="button" style="height:38px">
                            Add Course
                        </button>
                        <button id="reset-related-courses-btn" class="btn btn-ghost btn-sm" type="button" style="height:38px" title="Clear manual picks so courses from the same track are shown automatically">
                            Automatic (Same Track)
                        </button>
                    </div>

                    <div id="related-courses-list" style="display:flex;flex-direction:column;gap:8px"></div>
                    <p id="related-courses-empty" class="muted" style="font-size:12.5px;padding:10px 12px;border-radius:10px;background:var(--surface-soft);border:1px dashed var(--border)" hidden>
                        Automatic mode: up to 3 other courses from the same track will be shown automatically. Pick specific courses above to override with your own custom selection.
                    </p>
                </div>
            </section>
        @endif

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
        const availableCourses = @json($availableCourses ?? []);
        let mediaLibrary = @json($mediaLibrary);

        // Hide internal technical, unused, & duplicate keys from normal view (preserved/synced in JSON on save)
        const hiddenKeys = new Set([
            'id', 'slug', 'key', 'accent', 'archiveGroup', 'photoCount',
            'coordinates', 'mapTitle', 'applyProgram', 'exploreHref',
            'categories', 'filters', 'eligibilityLinkLabel',
            'availablePlacesLabel', 'openPlacesLabel', 'enrollmentLabel', 'deadlinePrefix',
            'homeInteractionHint', 'emptyMessage', 'leadStoryLabel', 'leadReadAction', 'secondaryReadAction',
        ]);
        if (sectionName !== 'news') hiddenKeys.add('authorImage');
        if (sectionName !== 'events') hiddenKeys.add('status');
        if (sectionName === 'news' && !isSystemSettings) {
            hiddenKeys.add('externalUrl');
        }
        if (['custom_pages', 'news', 'events'].includes(sectionName) && !isSystemSettings) {
            hiddenKeys.add('blocks');
        }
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
        if (isCustomPage) {
            hiddenKeys.add('pageType');
            hiddenKeys.add('showInDirectory');
            hiddenKeys.add('showInNavigation');
            hiddenKeys.add('navigationLabel');
            hiddenKeys.add('relatedCourses');
            hiddenKeys.add('showRelatedCourses');
            [
                'code', 'duration', 'track', 'clinicalFocus',
                'applyButtonLabel', 'secondaryButtonLabel', 'secondaryButtonUrl',
                'highlightsEyebrow', 'highlightsHeading', 'highlights',
                'showAdmissionsCallout', 'admissionsHeading', 'admissionsText', 'admissionsButtonLabel',
            ].forEach((k) => hiddenKeys.add(k));
        }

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
        const relatedCoursesCard = document.getElementById('related-courses-card');
        const showRelatedToggle = document.getElementById('show-related-courses-toggle');
        const relatedControlsWrap = document.getElementById('related-courses-controls');
        const relatedCoursePicker = document.getElementById('related-course-picker');
        const addRelatedCourseBtn = document.getElementById('add-related-course-btn');
        const resetRelatedCoursesBtn = document.getElementById('reset-related-courses-btn');
        const relatedCoursesList = document.getElementById('related-courses-list');
        const relatedCoursesEmpty = document.getElementById('related-courses-empty');
        const courseBySlug = new Map(availableCourses.map((c) => [c.slug, c]));

        const syncRelatedCoursesUI = () => {
            if (!isCustomPage || !relatedCoursesCard) return;
            const isCourse = (pageTypeSelect ? pageTypeSelect.value : content.pageType) === 'course';
            relatedCoursesCard.hidden = !isCourse;
            if (!isCourse) return;

            if (typeof content.showRelatedCourses !== 'boolean') {
                content.showRelatedCourses = true;
            }
            if (!Array.isArray(content.relatedCourses)) {
                content.relatedCourses = [];
            }

            showRelatedToggle.checked = content.showRelatedCourses;
            relatedControlsWrap.style.opacity = content.showRelatedCourses ? '1' : '0.45';
            relatedControlsWrap.style.pointerEvents = content.showRelatedCourses ? 'auto' : 'none';

            const selectedSlugs = content.relatedCourses.filter((s) => typeof s === 'string' && s.trim() !== '');
            content.relatedCourses = selectedSlugs;
            const selectedSet = new Set(selectedSlugs);

            // Rebuild dropdown options excluding already-picked courses
            relatedCoursePicker.replaceChildren();
            const placeholder = document.createElement('option');
            placeholder.value = '';
            placeholder.textContent = '+ Choose a course to add...';
            relatedCoursePicker.append(placeholder);

            availableCourses.forEach((course) => {
                if (selectedSet.has(course.slug)) return;
                const opt = document.createElement('option');
                opt.value = course.slug;
                const suffix = [course.duration, course.track].filter(Boolean).join(' · ');
                opt.textContent = suffix ? `${course.title} (${suffix})` : course.title;
                relatedCoursePicker.append(opt);
            });

            // Rebuild selected list
            relatedCoursesList.replaceChildren();
            relatedCoursesEmpty.hidden = selectedSlugs.length > 0;

            selectedSlugs.forEach((slug, idx) => {
                const info = courseBySlug.get(slug);
                const row = document.createElement('div');
                row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface-soft)';

                const textWrap = document.createElement('div');
                textWrap.style.minWidth = '0';
                const titleEl = document.createElement('strong');
                titleEl.style.cssText = 'font-size:13px;display:block;color:var(--ink)';
                titleEl.textContent = `${idx + 1}. ${info ? info.title : slug}`;
                const metaEl = document.createElement('span');
                metaEl.className = 'muted';
                metaEl.style.fontSize = '11.5px';
                metaEl.textContent = info
                    ? [info.duration, info.track, info.isPublished ? '' : 'Draft'].filter(Boolean).join(' · ')
                    : `/pages/${slug}`;
                textWrap.append(titleEl, metaEl);

                const btnGroup = document.createElement('div');
                btnGroup.style.cssText = 'display:flex;align-items:center;gap:4px;flex-shrink:0';

                const moveUp = document.createElement('button');
                moveUp.type = 'button';
                moveUp.className = 'btn btn-secondary btn-sm';
                moveUp.style.cssText = 'height:28px;padding:0 8px;font-size:12px';
                moveUp.title = 'Move up';
                moveUp.disabled = idx === 0;
                moveUp.textContent = '↑';
                moveUp.addEventListener('click', () => {
                    if (idx === 0) return;
                    const arr = content.relatedCourses;
                    [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                    syncRelatedCoursesUI();
                });

                const moveDown = document.createElement('button');
                moveDown.type = 'button';
                moveDown.className = 'btn btn-secondary btn-sm';
                moveDown.style.cssText = 'height:28px;padding:0 8px;font-size:12px';
                moveDown.title = 'Move down';
                moveDown.disabled = idx === selectedSlugs.length - 1;
                moveDown.textContent = '↓';
                moveDown.addEventListener('click', () => {
                    if (idx >= selectedSlugs.length - 1) return;
                    const arr = content.relatedCourses;
                    [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
                    syncRelatedCoursesUI();
                });

                const removeBtn = document.createElement('button');
                removeBtn.type = 'button';
                removeBtn.className = 'row-del-btn';
                removeBtn.title = 'Remove from Related Courses';
                removeBtn.textContent = '×';
                removeBtn.addEventListener('click', () => {
                    content.relatedCourses.splice(idx, 1);
                    syncRelatedCoursesUI();
                });

                btnGroup.append(moveUp, moveDown, removeBtn);
                row.append(textWrap, btnGroup);
                relatedCoursesList.append(row);
            });

            if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
        };

        if (isCustomPage && relatedCoursesCard) {
            showRelatedToggle.addEventListener('change', () => {
                content.showRelatedCourses = showRelatedToggle.checked;
                syncRelatedCoursesUI();
            });
            addRelatedCourseBtn.addEventListener('click', () => {
                const chosen = relatedCoursePicker.value;
                if (!chosen) return;
                if (!Array.isArray(content.relatedCourses)) content.relatedCourses = [];
                if (!content.relatedCourses.includes(chosen)) {
                    content.relatedCourses.push(chosen);
                }
                syncRelatedCoursesUI();
            });
            relatedCoursePicker.addEventListener('change', () => {
                if (relatedCoursePicker.value) {
                    addRelatedCourseBtn.click();
                }
            });
            resetRelatedCoursesBtn.addEventListener('click', () => {
                content.relatedCourses = [];
                syncRelatedCoursesUI();
            });
        }

        const showInDirectoryToggle = document.getElementById('page-show-in-directory');
        const showInNavigationToggle = document.getElementById('page-show-in-navigation');
        const navLabelWrap = document.getElementById('page-nav-label-wrap');
        const navLabelInput = document.getElementById('page-navigation-label');
        let visibilityTouched = !isNewItem;

        const syncPageVisibilityUI = () => {
            if (!isCustomPage || !showInDirectoryToggle || !showInNavigationToggle) return;
            if (typeof content.showInDirectory !== 'boolean') {
                content.showInDirectory = (pageTypeSelect?.value !== 'course');
            }
            if (typeof content.showInNavigation !== 'boolean') {
                content.showInNavigation = false;
            }
            if (typeof content.navigationLabel !== 'string') {
                content.navigationLabel = '';
            }
            showInDirectoryToggle.checked = content.showInDirectory;
            showInNavigationToggle.checked = content.showInNavigation;
            if (navLabelWrap && navLabelInput) {
                navLabelWrap.hidden = !content.showInNavigation;
                navLabelInput.value = content.navigationLabel;
            }
            if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
        };

        if (isCustomPage && showInDirectoryToggle && showInNavigationToggle) {
            showInDirectoryToggle.addEventListener('change', () => {
                visibilityTouched = true;
                content.showInDirectory = showInDirectoryToggle.checked;
                syncPageVisibilityUI();
            });
            showInNavigationToggle.addEventListener('change', () => {
                visibilityTouched = true;
                content.showInNavigation = showInNavigationToggle.checked;
                syncPageVisibilityUI();
            });
            navLabelInput?.addEventListener('input', () => {
                content.navigationLabel = navLabelInput.value;
                if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
            });
        }

        if (isCustomPage && pageTypeSelect) {
            content.pageType = pageTypeSelect.value;
            pageTypeSelect.addEventListener('change', () => {
                content.pageType = pageTypeSelect.value;
                if (isNewItem && !visibilityTouched) {
                    if (pageTypeSelect.value === 'course') {
                        content.showInDirectory = false;
                        content.showInNavigation = false;
                    } else {
                        content.showInDirectory = true;
                    }
                }
                syncPageVisibilityUI();
                syncCourseLayoutUI();
                syncVisualBlocksStudio();
                syncRelatedCoursesUI();
                if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
            });
        }

        const labelFor = (key) => String(key)
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .replace(/[_-]+/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());

        const isImageKey = (key) => /^(image|heroimage|mainimage|secondaryimage|authorimage|crest|logo|photo|thumbnail|avatar|banner|cover|poster)$/i.test(String(key));
        const isLongKey = (key, val) => typeof val === 'string' && (
            val.length > 75 ||
            /description|summary|excerpt|quote|pullquote|detail|caption|body|notes|address|overview/i.test(String(key))
        );

        // Lightweight Rich Formatting Toolbar & Live Preview for all multi-line textareas
        const escapeHtml = (str) => String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');

        const renderFormattedPreviewHtml = (raw) => {
            const text = String(raw || '').trim();
            if (!text) return '<span class="muted">Nothing to preview yet...</span>';
            const inline = (s) => escapeHtml(s)
                .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<span style="color:var(--accent);text-decoration:underline;font-weight:600">$1</span>')
                .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
                .replace(/\*([^*]+)\*/g, '<em style="color:var(--accent)">$1</em>');

            return text.split(/\r?\n/).map((line) => {
                const t = line.trim();
                if (!t) return '<div style="height:6px"></div>';
                if (/^###\s+/.test(t)) return `<div style="font-weight:700;font-size:14.5px;margin-top:6px;color:var(--ink)">${inline(t.replace(/^###\s+/, ''))}</div>`;
                if (/^##\s+/.test(t)) return `<div style="font-weight:750;font-size:16px;margin-top:8px;color:var(--ink)">${inline(t.replace(/^##\s+/, ''))}</div>`;
                if (/^>\s?/.test(t)) return `<div style="border-left:3px solid var(--accent);background:var(--accent-soft);padding:6px 10px;border-radius:6px;font-style:italic;margin:4px 0">${inline(t.replace(/^>\s?/, ''))}</div>`;
                if (/^[-*•]\s+/.test(t)) return `<div style="display:flex;gap:7px;align-items:flex-start;margin:2px 0"><span style="color:#B4233B;font-weight:800">•</span><span>${inline(t.replace(/^[-*•]\s+/, ''))}</span></div>`;
                if (/^\d+\.\s+/.test(t)) {
                    const num = t.match(/^(\d+)\./)[1];
                    return `<div style="display:flex;gap:7px;align-items:flex-start;margin:2px 0"><span style="color:var(--accent);font-weight:700;font-size:11.5px">${num}.</span><span>${inline(t.replace(/^\d+\.\s+/, ''))}</span></div>`;
                }
                return `<div style="margin:2px 0">${inline(t)}</div>`;
            }).join('');
        };

        const createFormattingToolbar = (textarea, onValueChange) => {
            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex;flex-direction:column;gap:6px';

            const bar = document.createElement('div');
            bar.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:4px 6px;border-radius:8px;background:var(--surface-soft);border:1px solid var(--border)';

            const previewBox = document.createElement('div');
            previewBox.hidden = true;
            previewBox.style.cssText = 'padding:10px 12px;border-radius:8px;border:1px dashed var(--border-strong);background:#fff;font-size:13px;line-height:1.55;color:var(--ink)';

            const updateValue = (nextVal, selStart, selEnd) => {
                textarea.value = nextVal;
                textarea.focus();
                if (typeof selStart === 'number' && typeof selEnd === 'number') {
                    textarea.setSelectionRange(selStart, selEnd);
                }
                if (!previewBox.hidden) {
                    previewBox.innerHTML = renderFormattedPreviewHtml(textarea.value);
                }
                onValueChange(textarea.value);
                if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
            };

            const wrapSelection = (prefix, suffix, placeholder) => {
                const start = textarea.selectionStart ?? 0;
                const end = textarea.selectionEnd ?? 0;
                const val = textarea.value;
                const selected = val.slice(start, end) || placeholder;
                const next = val.slice(0, start) + prefix + selected + suffix + val.slice(end);
                updateValue(next, start + prefix.length, start + prefix.length + selected.length);
            };

            const prefixLines = (linePrefix, numbered = false) => {
                const start = textarea.selectionStart ?? 0;
                const end = textarea.selectionEnd ?? 0;
                const val = textarea.value;
                const rawSel = val.slice(start, end) || 'List item';
                const lines = rawSel.split('\n').map((l, idx) => {
                    const clean = l.replace(/^([-*•]|\d+\.|>|#{1,4})\s+/, '');
                    return numbered ? `${idx + 1}. ${clean}` : `${linePrefix}${clean}`;
                });
                const joined = lines.join('\n');
                const before = start > 0 && val[start - 1] !== '\n' ? '\n' : '';
                const next = val.slice(0, start) + before + joined + val.slice(end);
                updateValue(next, start + before.length, start + before.length + joined.length);
            };

            const makeBtn = (label, title, onClick, styleExtra = '') => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'btn btn-ghost btn-sm';
                b.title = title;
                b.style.cssText = 'height:24px;padding:0 7px;font-size:11.5px;border-radius:6px;' + styleExtra;
                b.textContent = label;
                b.addEventListener('click', onClick);
                return b;
            };

            bar.append(
                makeBtn('B', 'Bold (**text**)', () => wrapSelection('**', '**', 'bold text'), 'font-weight:800'),
                makeBtn('I', 'Purple Italic (*text*)', () => wrapSelection('*', '*', 'italic text'), 'font-style:italic;color:var(--accent);font-weight:700'),
                makeBtn('H3', 'Subheading (### Heading)', () => prefixLines('### ')),
                makeBtn('• List', 'Bullet list (- item)', () => prefixLines('- ')),
                makeBtn('1. List', 'Numbered list (1. item)', () => prefixLines('', true)),
                makeBtn('❝ Quote', 'Highlighted quote (> text)', () => prefixLines('> ')),
                makeBtn('Link', 'Insert clickable link', () => {
                    const start = textarea.selectionStart ?? 0;
                    const end = textarea.selectionEnd ?? 0;
                    const val = textarea.value;
                    const label = val.slice(start, end) || window.prompt('Link text:', 'Learn more');
                    if (!label) return;
                    const url = window.prompt('Link URL (e.g. /#courses or https://example.com):', '/#courses');
                    if (!url) return;
                    const token = `[${label.trim()}](${url.trim()})`;
                    const next = val.slice(0, start) + token + val.slice(end);
                    updateValue(next, start, start + token.length);
                })
            );

            const spacer = document.createElement('span');
            spacer.style.flex = '1';
            const previewBtn = makeBtn('Preview', 'Preview formatted output', () => {
                previewBox.hidden = !previewBox.hidden;
                previewBtn.style.background = previewBox.hidden ? '' : 'var(--accent-soft)';
                previewBtn.style.color = previewBox.hidden ? '' : 'var(--accent)';
                if (!previewBox.hidden) {
                    previewBox.innerHTML = renderFormattedPreviewHtml(textarea.value);
                }
            });
            bar.append(spacer, previewBtn);

            textarea.addEventListener('input', () => {
                if (!previewBox.hidden) {
                    previewBox.innerHTML = renderFormattedPreviewHtml(textarea.value);
                }
            });

            wrap.append(bar, textarea, previewBox);
            return wrap;
        };

        const createImagePickerControl = (initialVal, onSelectVal, labelText = 'Photo') => {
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
                    img.alt = labelText;
                    img.onerror = () => { preview.textContent = 'IMG'; };
                    preview.append(img);
                    nameLabel.textContent = val.split('/').pop() || 'Photo selected';
                } else {
                    preview.textContent = 'None';
                    nameLabel.textContent = 'No photo selected';
                }
            };
            updatePreview(initialVal || '');
            left.append(preview, nameLabel);

            const actions = document.createElement('div');
            actions.className = 'image-field-actions';
            const chooseBtn = document.createElement('button');
            chooseBtn.type = 'button';
            chooseBtn.className = 'btn btn-secondary btn-sm';
            chooseBtn.textContent = initialVal ? 'Change Photo' : 'Choose Photo';
            chooseBtn.addEventListener('click', () => {
                openPhotoModal((selectedPath) => {
                    onSelectVal(selectedPath);
                    updatePreview(selectedPath);
                    chooseBtn.textContent = 'Change Photo';
                    if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                });
            });
            const clearBtn = document.createElement('button');
            clearBtn.type = 'button';
            clearBtn.className = 'row-del-btn';
            clearBtn.title = 'Remove photo';
            clearBtn.textContent = '×';
            clearBtn.addEventListener('click', () => {
                onSelectVal('');
                updatePreview('');
                chooseBtn.textContent = 'Choose Photo';
                if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
            });
            actions.append(chooseBtn, clearBtn);
            imgBox.append(left, actions);
            return imgBox;
        };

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
            else parent[key] = null;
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
                if (Object.prototype.hasOwnProperty.call(target, key) && target[key] !== null) {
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
                    // Simple string/number list item -> multi-line rich paragraph for News body / Event overview, or compact row
                    if (entry === null || typeof entry !== 'object') {
                        const isParagraphList = ['body', 'overview'].includes(String(key).toLowerCase());
                        if (isParagraphList) {
                            const paraCard = document.createElement('div');
                            paraCard.style.cssText = 'padding:10px 12px;border-radius:10px;border:1px solid var(--border);background:#fff;display:flex;flex-direction:column;gap:6px';
                            const topRow = document.createElement('div');
                            topRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px';
                            const pLabel = document.createElement('span');
                            pLabel.className = 'muted';
                            pLabel.style.cssText = 'font-size:11.5px;font-weight:700';
                            pLabel.textContent = `Paragraph ${idx + 1}`;
                            const pBtns = document.createElement('div');
                            pBtns.style.cssText = 'display:flex;gap:4px;align-items:center';
                            const upB = document.createElement('button');
                            upB.type = 'button';
                            upB.className = 'btn btn-secondary btn-sm';
                            upB.style.cssText = 'height:24px;padding:0 7px;font-size:11px';
                            upB.disabled = idx === 0;
                            upB.textContent = '↑';
                            upB.addEventListener('click', () => { [value[idx - 1], value[idx]] = [value[idx], value[idx - 1]]; renderTree(); });
                            const dnB = document.createElement('button');
                            dnB.type = 'button';
                            dnB.className = 'btn btn-secondary btn-sm';
                            dnB.style.cssText = 'height:24px;padding:0 7px;font-size:11px';
                            dnB.disabled = idx === value.length - 1;
                            dnB.textContent = '↓';
                            dnB.addEventListener('click', () => { [value[idx + 1], value[idx]] = [value[idx], value[idx + 1]]; renderTree(); });
                            const del = document.createElement('button');
                            del.type = 'button';
                            del.className = 'row-del-btn';
                            del.title = 'Remove paragraph';
                            del.textContent = '×';
                            del.addEventListener('click', () => { value.splice(idx, 1); renderTree(); });
                            pBtns.append(upB, dnB, del);
                            topRow.append(pLabel, pBtns);

                            const ta = document.createElement('textarea');
                            ta.className = 'textarea';
                            ta.rows = 3;
                            ta.value = entry ?? '';
                            ta.addEventListener('input', () => {
                                value[idx] = ta.value;
                                if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                            });
                            paraCard.append(topRow, createFormattingToolbar(ta, (v) => { value[idx] = v; }));
                            list.append(paraCard);
                            return;
                        }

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
                        if (cv === null || hiddenKeys.has(ck) || (isShortCourseItem && ['label', 'href'].includes(ck))) return;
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
                    if (cv === null || hiddenKeys.has(ck)) return;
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

            if (sectionName === 'events' && key === 'status' && path.length === 1) {
                const labelRow = document.createElement('div');
                labelRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between';
                const label = document.createElement('label');
                label.textContent = 'Event Timing Status';
                const select = document.createElement('select');
                select.className = 'input';
                [
                    ['upcoming', 'Upcoming Event'],
                    ['present', 'Ongoing / Present'],
                    ['past', 'Past Event'],
                ].forEach(([v, n]) => {
                    const opt = document.createElement('option');
                    opt.value = v;
                    opt.textContent = n;
                    select.append(opt);
                });
                select.value = value || 'upcoming';
                select.addEventListener('change', () => setAtPath(path, select.value));
                labelRow.append(label);
                wrapper.append(labelRow, select);
                return wrapper;
            }

            if (sectionName === 'programs' && key === 'tuitionUnit' && path.length === 1) {
                const labelRow = document.createElement('div');
                labelRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between';
                const label = document.createElement('label');
                label.textContent = 'Fee Type';
                const select = document.createElement('select');
                select.className = 'input';
                ['Admission Fee', 'Semester Fee', 'Monthly Fee'].forEach((feeType) => {
                    const option = document.createElement('option');
                    option.value = feeType;
                    option.textContent = feeType;
                    select.append(option);
                });
                const feeType = ['Admission Fee', 'Semester Fee', 'Monthly Fee'].includes(value)
                    ? value
                    : 'Admission Fee';
                if (value !== feeType) setAtPath(path, feeType);
                select.value = feeType;
                select.addEventListener('change', () => setAtPath(path, select.value));
                labelRow.append(label, createDeleteButton(path, 'Fee Type'));
                wrapper.append(labelRow, select);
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

            // Long text -> full-width compact textarea with rich formatting toolbar; short text/number -> half-width grid input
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
                if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
            });

            if (isLong) {
                wrapper.append(labelRow, createFormattingToolbar(control, (nextVal) => setAtPath(path, nextVal)));
            } else {
                wrapper.append(labelRow, control);
            }
            return wrapper;
        };

        // Dedicated Course Layout & Key Advantages Studio
        const courseLayoutCard = document.getElementById('course-layout-card');
        const courseCodeInput = document.getElementById('course-code-input');
        const courseDurationInput = document.getElementById('course-duration-input');
        const courseTrackInput = document.getElementById('course-track-input');
        const courseFocusInput = document.getElementById('course-focus-input');
        const courseApplyBtnInput = document.getElementById('course-apply-btn-input');
        const courseSecBtnInput = document.getElementById('course-sec-btn-input');
        const courseSecUrlInput = document.getElementById('course-sec-url-input');
        const courseHlEyebrow = document.getElementById('course-hl-eyebrow');
        const courseHlHeading = document.getElementById('course-hl-heading');
        const addCourseHighlightBtn = document.getElementById('add-course-highlight-btn');
        const courseHighlightsList = document.getElementById('course-highlights-list');
        const courseAdmissionsToggle = document.getElementById('course-admissions-toggle');
        const courseAdmissionsFields = document.getElementById('course-admissions-fields');
        const courseAdmHeading = document.getElementById('course-adm-heading');
        const courseAdmBtn = document.getElementById('course-adm-btn');
        const courseAdmText = document.getElementById('course-adm-text');
        let courseAdmToolbarMounted = false;

        const renderCourseHighlights = () => {
            if (!courseHighlightsList) return;
            if (!Array.isArray(content.highlights)) content.highlights = [];
            courseHighlightsList.replaceChildren();

            if (content.highlights.length === 0) {
                const empty = document.createElement('p');
                empty.className = 'muted';
                empty.style.cssText = 'font-size:12.5px;padding:10px 12px;border-radius:10px;background:var(--surface-soft);border:1px dashed var(--border)';
                empty.textContent = 'No advantage cards added yet. Click "+ Add Advantage Card" above to add 2-column feature cards.';
                courseHighlightsList.append(empty);
                return;
            }

            content.highlights.forEach((hl, idx) => {
                if (typeof hl === 'string') {
                    hl = { title: hl, description: '' };
                    content.highlights[idx] = hl;
                }
                if (!hl || typeof hl !== 'object') {
                    hl = { title: '', description: '' };
                    content.highlights[idx] = hl;
                }

                const card = document.createElement('div');
                card.style.cssText = 'padding:12px 14px;border-radius:10px;border:1px solid var(--border);background:var(--surface-soft);display:flex;flex-direction:column;gap:8px';

                const top = document.createElement('div');
                top.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px';
                const tag = document.createElement('strong');
                tag.style.cssText = 'font-size:12.5px;color:var(--accent)';
                tag.textContent = `Advantage Card ${idx + 1}`;

                const btns = document.createElement('div');
                btns.style.cssText = 'display:flex;gap:4px;align-items:center';
                const up = document.createElement('button');
                up.type = 'button';
                up.className = 'btn btn-secondary btn-sm';
                up.style.cssText = 'height:26px;padding:0 8px;font-size:11.5px';
                up.disabled = idx === 0;
                up.textContent = '↑';
                up.addEventListener('click', () => {
                    [content.highlights[idx - 1], content.highlights[idx]] = [content.highlights[idx], content.highlights[idx - 1]];
                    renderCourseHighlights();
                    if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                });
                const dn = document.createElement('button');
                dn.type = 'button';
                dn.className = 'btn btn-secondary btn-sm';
                dn.style.cssText = 'height:26px;padding:0 8px;font-size:11.5px';
                dn.disabled = idx === content.highlights.length - 1;
                dn.textContent = '↓';
                dn.addEventListener('click', () => {
                    [content.highlights[idx + 1], content.highlights[idx]] = [content.highlights[idx], content.highlights[idx + 1]];
                    renderCourseHighlights();
                    if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                });
                const rm = document.createElement('button');
                rm.type = 'button';
                rm.className = 'row-del-btn';
                rm.title = 'Remove card';
                rm.textContent = '×';
                rm.addEventListener('click', () => {
                    content.highlights.splice(idx, 1);
                    renderCourseHighlights();
                    if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                });
                btns.append(up, dn, rm);
                top.append(tag, btns);

                const tIn = document.createElement('input');
                tIn.className = 'input';
                tIn.type = 'text';
                tIn.placeholder = 'Card heading (e.g. Fast Entry into the Workforce)';
                tIn.value = hl.title || '';
                tIn.addEventListener('input', () => {
                    hl.title = tIn.value;
                    if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                });

                const dIn = document.createElement('textarea');
                dIn.className = 'textarea';
                dIn.rows = 2;
                dIn.placeholder = 'Short 1–2 sentence explanation shown inside the card...';
                dIn.value = hl.description || '';
                dIn.addEventListener('input', () => {
                    hl.description = dIn.value;
                    if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                });

                card.append(top, tIn, createFormattingToolbar(dIn, (v) => { hl.description = v; }));
                courseHighlightsList.append(card);
            });
        };

        const syncCourseLayoutUI = () => {
            if (!isCustomPage || !courseLayoutCard) return;
            const isCourse = (pageTypeSelect ? pageTypeSelect.value : content.pageType) === 'course';
            courseLayoutCard.hidden = !isCourse;
            const presetBtn = document.getElementById('insert-course-preset-btn');
            if (presetBtn) presetBtn.hidden = !isCourse;
            if (!isCourse) return;

            courseCodeInput.value = content.code || '';
            courseDurationInput.value = content.duration || '';
            courseTrackInput.value = content.track || '';
            courseFocusInput.value = content.clinicalFocus || '';
            courseApplyBtnInput.value = content.applyButtonLabel || '';
            courseSecBtnInput.value = content.secondaryButtonLabel || '';
            courseSecUrlInput.value = content.secondaryButtonUrl || '';
            courseHlEyebrow.value = content.highlightsEyebrow || '';
            courseHlHeading.value = content.highlightsHeading || '';

            if (typeof content.showAdmissionsCallout !== 'boolean') content.showAdmissionsCallout = true;
            courseAdmissionsToggle.checked = content.showAdmissionsCallout;
            courseAdmissionsFields.style.opacity = content.showAdmissionsCallout ? '1' : '0.45';
            courseAdmissionsFields.style.pointerEvents = content.showAdmissionsCallout ? 'auto' : 'none';
            courseAdmHeading.value = content.admissionsHeading || '';
            courseAdmBtn.value = content.admissionsButtonLabel || '';
            courseAdmText.value = content.admissionsText || '';

            if (!courseAdmToolbarMounted && courseAdmText && courseAdmText.parentElement) {
                courseAdmToolbarMounted = true;
                const parent = courseAdmText.parentElement;
                parent.append(createFormattingToolbar(courseAdmText, (v) => { content.admissionsText = v; }));
            }

            renderCourseHighlights();
        };

        if (isCustomPage && courseLayoutCard) {
            const bindCourseField = (el, prop) => {
                el?.addEventListener('input', () => {
                    content[prop] = el.value;
                    if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                });
            };
            bindCourseField(courseCodeInput, 'code');
            bindCourseField(courseDurationInput, 'duration');
            bindCourseField(courseTrackInput, 'track');
            bindCourseField(courseFocusInput, 'clinicalFocus');
            bindCourseField(courseApplyBtnInput, 'applyButtonLabel');
            bindCourseField(courseSecBtnInput, 'secondaryButtonLabel');
            bindCourseField(courseSecUrlInput, 'secondaryButtonUrl');
            bindCourseField(courseHlEyebrow, 'highlightsEyebrow');
            bindCourseField(courseHlHeading, 'highlightsHeading');
            bindCourseField(courseAdmHeading, 'admissionsHeading');
            bindCourseField(courseAdmBtn, 'admissionsButtonLabel');
            bindCourseField(courseAdmText, 'admissionsText');

            courseAdmissionsToggle?.addEventListener('change', () => {
                content.showAdmissionsCallout = courseAdmissionsToggle.checked;
                syncCourseLayoutUI();
                if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
            });

            addCourseHighlightBtn?.addEventListener('click', () => {
                if (!Array.isArray(content.highlights)) content.highlights = [];
                content.highlights.push({ title: '', description: '' });
                renderCourseHighlights();
                if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
            });
        }

        // Visual Content Blocks Studio (12 Styles across Custom Pages, Courses, News & Events)
        const visualBlocksStudio = document.getElementById('visual-blocks-studio');
        const blockStylePalette = document.getElementById('block-style-palette');
        const visualBlocksList = document.getElementById('visual-blocks-list');
        const visualBlocksEmpty = document.getElementById('visual-blocks-empty');
        const insertCoursePresetBtn = document.getElementById('insert-course-preset-btn');

        const BLOCK_STYLES = [
            { type: 'text', label: 'Paragraph & Photo', hint: 'Rich text card + optional image', make: () => ({ type: 'text', eyebrow: '', heading: '', body: '', image: '', imageAlt: '' }) },
            { type: 'heading', label: 'Section Heading', hint: 'Display title + *purple italic*', make: () => ({ type: 'heading', eyebrow: '', heading: '', body: '' }) },
            { type: 'checklist', label: 'Skills / Rules Checklist', hint: 'Course & eligibility bullet card', make: () => ({ type: 'checklist', heading: 'Core Practical Training & Skills', body: '', items: [''] }) },
            { type: 'numbered_cards', label: 'Numbered Cards (01–03)', hint: '3-col career & pathway cards', make: () => ({ type: 'numbered_cards', heading: 'Clinical Settings & Career Pathways', items: ['', '', ''] }) },
            { type: 'committee', label: 'Committee / Members', hint: '3-col member icon cards & roles', make: () => ({ type: 'committee', eyebrow: 'Standing Committee', icon: 'academic', heading: 'Academic Committee', body: '', members: [{ designation: 'Principal', role: 'Member' }, { designation: 'Vice Principal', role: 'Member' }, { designation: 'Nursing Faculty', role: 'Member' }] }) },
            { type: 'feature_cards', label: '2-Col Feature Cards', hint: 'Checkmark cards with title & text', make: () => ({ type: 'feature_cards', eyebrow: '', heading: '', cards: [{ title: '', description: '' }, { title: '', description: '' }] }) },
            { type: 'stats_strip', label: '3-Col Key Facts Bar', hint: 'At-a-Glance label & value strip', make: () => ({ type: 'stats_strip', heading: '', stats: [{ label: 'Duration', value: '' }, { label: 'Format', value: '' }, { label: 'Location', value: '' }] }) },
            { type: 'quote', label: 'Pull Quote', hint: 'News-style italic quote box', make: () => ({ type: 'quote', quote: '', attribution: '' }) },
            { type: 'callout', label: 'Callout / Notice Box', hint: 'Purple, Crimson or Dark highlight', make: () => ({ type: 'callout', variant: 'purple', heading: '', body: '', items: [], linkLabel: '', linkUrl: '' }) },
            { type: 'schedule', label: 'Schedule / Timeline', hint: 'Event / semester rows with badge', make: () => ({ type: 'schedule', heading: 'Schedule & Modules', rows: [{ badge: 'Module 01', title: '', detail: '' }] }) },
            { type: 'gallery', label: 'Tabbed Photo Gallery', hint: 'Interactive multi-photo switcher', make: () => ({ type: 'gallery', heading: '', photos: [{ image: '', label: '1. Main View', caption: '' }] }) },
            { type: 'image', label: 'Single Photo', hint: 'Full-width captioned photo', make: () => ({ type: 'image', heading: '', image: '', caption: '', imageAlt: '' }) },
            { type: 'video', label: 'Video Embed', hint: 'YouTube or Vimeo player', make: () => ({ type: 'video', heading: '', videoUrl: '', body: '' }) },
            { type: 'download', label: 'Button / Download', hint: 'Call-to-action or PDF link card', make: () => ({ type: 'download', heading: '', body: '', linkLabel: 'Download PDF', linkUrl: '' }) },
        ];

        const normalizeBlockTypeForUI = (blk) => {
            const t = blk?.type || 'text';
            if (t === 'list') {
                if (isCustomPage && (pageTypeSelect?.value === 'course' || content.pageType === 'course') && /career|setting|pathway|opportunity/i.test(blk.heading || '')) {
                    return 'numbered_cards';
                }
                return 'checklist';
            }
            if (t === 'link') return 'download';
            return t;
        };

        const makeSubField = (lbl, inputEl, full = false) => {
            const d = document.createElement('div');
            d.className = 'field' + (full ? ' field-full' : '');
            const l = document.createElement('label');
            l.textContent = lbl;
            d.append(l, inputEl);
            return d;
        };

        const makeTextInput = (val, placeholder, onInput) => {
            const inp = document.createElement('input');
            inp.className = 'input';
            inp.type = 'text';
            inp.value = val || '';
            inp.placeholder = placeholder || '';
            inp.addEventListener('input', () => {
                onInput(inp.value);
                if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
            });
            return inp;
        };

        const makeRichTextarea = (val, placeholder, rows, onInput) => {
            const ta = document.createElement('textarea');
            ta.className = 'textarea';
            ta.rows = rows || 3;
            ta.value = val || '';
            ta.placeholder = placeholder || '';
            ta.addEventListener('input', () => {
                onInput(ta.value);
                if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
            });
            return createFormattingToolbar(ta, onInput);
        };

        const makeStringItemsEditor = (arr, itemPlaceholder, addButtonLabel, onChange) => {
            const wrap = document.createElement('div');
            wrap.className = 'field field-full';
            const head = document.createElement('div');
            head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:6px';
            const lbl = document.createElement('label');
            lbl.style.margin = '0';
            lbl.textContent = `Items (${arr.length})`;
            const addB = document.createElement('button');
            addB.type = 'button';
            addB.className = 'btn btn-secondary btn-sm';
            addB.style.cssText = 'height:26px;font-size:11.5px';
            addB.textContent = addButtonLabel || '+ Add Item';
            addB.addEventListener('click', () => {
                arr.push('');
                onChange();
            });
            head.append(lbl, addB);
            wrap.append(head);

            const list = document.createElement('div');
            list.style.cssText = 'display:flex;flex-direction:column;gap:6px';
            arr.forEach((item, idx) => {
                const row = document.createElement('div');
                row.style.cssText = 'display:flex;gap:6px;align-items:center';
                const badge = document.createElement('span');
                badge.className = 'muted';
                badge.style.cssText = 'font-size:11.5px;font-family:monospace;width:22px;text-align:right;flex-shrink:0';
                badge.textContent = `${idx + 1}.`;
                const inp = makeTextInput(item, itemPlaceholder, (v) => { arr[idx] = v; });
                inp.style.flex = '1';
                const rm = document.createElement('button');
                rm.type = 'button';
                rm.className = 'row-del-btn';
                rm.textContent = '×';
                rm.addEventListener('click', () => { arr.splice(idx, 1); onChange(); });
                row.append(badge, inp, rm);
                list.append(row);
            });
            wrap.append(list);
            return wrap;
        };

        const syncVisualBlocksStudio = () => {
            if (!visualBlocksStudio || !visualBlocksList || !blockStylePalette) return;
            if (!Array.isArray(content.blocks)) content.blocks = [];

            // Filter out completely blank legacy placeholder block if untouched
            if (isNewItem && content.blocks.length === 1) {
                const b0 = content.blocks[0];
                if (b0 && b0.type === 'text' && !b0.heading && !b0.body && !b0.image && !b0.videoUrl && !b0.linkUrl) {
                    content.blocks = [];
                }
            }

            if (blockStylePalette.childElementCount === 0) {
                BLOCK_STYLES.forEach((styleDef) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.style.cssText = 'text-align:left;padding:8px 10px;border-radius:9px;border:1px solid var(--border);background:#fff;cursor:pointer;transition:border-color .15s,background .15s';
                    btn.innerHTML = `<strong style="display:block;font-size:12.5px;color:var(--accent)">+ ${escapeHtml(styleDef.label)}</strong><span class="muted" style="display:block;font-size:11px;margin-top:2px">${escapeHtml(styleDef.hint)}</span>`;
                    btn.addEventListener('mouseenter', () => { btn.style.borderColor = 'var(--accent)'; btn.style.background = 'var(--accent-soft)'; });
                    btn.addEventListener('mouseleave', () => { btn.style.borderColor = 'var(--border)'; btn.style.background = '#fff'; });
                    btn.addEventListener('click', () => {
                        content.blocks.push(styleDef.make());
                        syncVisualBlocksStudio();
                        if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                    });
                    blockStylePalette.append(btn);
                });
            }

            visualBlocksList.replaceChildren();
            visualBlocksEmpty.hidden = content.blocks.length > 0;

            content.blocks.forEach((blk, idx) => {
                if (!blk || typeof blk !== 'object') return;
                const uiType = normalizeBlockTypeForUI(blk);
                const styleMeta = BLOCK_STYLES.find((s) => s.type === uiType) || BLOCK_STYLES[0];

                const card = document.createElement('div');
                card.style.cssText = 'border:1px solid var(--border);border-radius:12px;background:#fff;overflow:hidden';

                const header = document.createElement('div');
                header.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;background:var(--surface-soft);border-bottom:1px solid var(--border)';

                const leftInfo = document.createElement('div');
                leftInfo.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap';
                const numPill = document.createElement('span');
                numPill.style.cssText = 'padding:2px 8px;border-radius:999px;background:var(--accent-soft);color:var(--accent);font-size:11px;font-weight:750';
                numPill.textContent = `Block ${idx + 1} · ${styleMeta.label}`;

                const typeSwitcher = document.createElement('select');
                typeSwitcher.className = 'input';
                typeSwitcher.style.cssText = 'height:28px;padding:0 8px;font-size:12px;width:auto';
                BLOCK_STYLES.forEach((s) => {
                    const o = document.createElement('option');
                    o.value = s.type;
                    o.textContent = `Style: ${s.label}`;
                    typeSwitcher.append(o);
                });
                typeSwitcher.value = uiType;
                typeSwitcher.addEventListener('change', () => {
                    const targetType = typeSwitcher.value;
                    blk.type = targetType;
                    if (['checklist', 'numbered_cards', 'callout'].includes(targetType) && !Array.isArray(blk.items)) {
                        blk.items = targetType === 'callout' ? [] : [''];
                    }
                    if (targetType === 'committee' && !Array.isArray(blk.members)) {
                        blk.members = [{ designation: 'Principal', role: 'Member' }];
                    }
                    if (targetType === 'feature_cards' && !Array.isArray(blk.cards)) {
                        blk.cards = [{ title: '', description: '' }];
                    }
                    if (targetType === 'stats_strip' && !Array.isArray(blk.stats)) {
                        blk.stats = [{ label: 'Label', value: '' }];
                    }
                    if (targetType === 'schedule' && !Array.isArray(blk.rows)) {
                        blk.rows = [{ badge: 'Step 01', title: '', detail: '' }];
                    }
                    if (targetType === 'gallery' && !Array.isArray(blk.photos)) {
                        blk.photos = [{ image: blk.image || '', label: '1. Featured', caption: blk.caption || '' }];
                    }
                    syncVisualBlocksStudio();
                    if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                });
                leftInfo.append(numPill, typeSwitcher);

                const rightBtns = document.createElement('div');
                rightBtns.style.cssText = 'display:flex;align-items:center;gap:4px';
                const mkAction = (txt, title, fn, disabled = false) => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'btn btn-secondary btn-sm';
                    b.style.cssText = 'height:26px;padding:0 8px;font-size:11.5px';
                    b.title = title;
                    b.disabled = disabled;
                    b.textContent = txt;
                    b.addEventListener('click', fn);
                    return b;
                };
                rightBtns.append(
                    mkAction('↑', 'Move block up', () => {
                        [content.blocks[idx - 1], content.blocks[idx]] = [content.blocks[idx], content.blocks[idx - 1]];
                        syncVisualBlocksStudio();
                        if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                    }, idx === 0),
                    mkAction('↓', 'Move block down', () => {
                        [content.blocks[idx + 1], content.blocks[idx]] = [content.blocks[idx], content.blocks[idx + 1]];
                        syncVisualBlocksStudio();
                        if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                    }, idx === content.blocks.length - 1),
                    mkAction('Duplicate', 'Duplicate block', () => {
                        content.blocks.splice(idx + 1, 0, JSON.parse(JSON.stringify(blk)));
                        syncVisualBlocksStudio();
                        if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                    })
                );
                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.className = 'row-del-btn';
                delBtn.title = 'Delete block';
                delBtn.textContent = '×';
                delBtn.addEventListener('click', () => {
                    content.blocks.splice(idx, 1);
                    syncVisualBlocksStudio();
                    if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                });
                rightBtns.append(delBtn);
                header.append(leftInfo, rightBtns);

                const bodyGrid = document.createElement('div');
                bodyGrid.className = 'fields-grid';
                bodyGrid.style.padding = '14px';

                if (uiType === 'heading') {
                    bodyGrid.append(
                        makeSubField('Small Eyebrow Label (optional)', makeTextInput(blk.eyebrow, 'e.g. Curriculum Overview', (v) => { blk.eyebrow = v; })),
                        makeSubField('Section Heading (use *asterisks* for purple italic)', makeTextInput(blk.heading, 'e.g. Practical *clinical training*', (v) => { blk.heading = v; })),
                        makeSubField('Subtitle / Lead Text (optional)', makeTextInput(blk.body, 'Optional short subtitle under the heading...', (v) => { blk.body = v; }), true)
                    );
                } else if (uiType === 'checklist' || uiType === 'numbered_cards') {
                    if (!Array.isArray(blk.items)) blk.items = [''];
                    blk.type = uiType;
                    bodyGrid.append(
                        makeSubField('Section Heading', makeTextInput(blk.heading, uiType === 'numbered_cards' ? 'Clinical Settings & Career Pathways' : 'Core Practical Training & Skills', (v) => { blk.heading = v; }), true),
                        makeSubField('Intro Note (optional)', makeTextInput(blk.body, 'Optional short intro sentence above the items...', (v) => { blk.body = v; }), true),
                        makeStringItemsEditor(
                            blk.items,
                            uiType === 'numbered_cards' ? 'e.g. Hospital pathology departments and inpatient diagnostic labs.' : 'e.g. Safe specimen collection, labeling, and sample preparation.',
                            uiType === 'numbered_cards' ? '+ Add Numbered Card' : '+ Add Bullet Point',
                            () => { syncVisualBlocksStudio(); if (!rawMode) rawInput.value = JSON.stringify(content, null, 2); }
                        )
                    );
                } else if (uiType === 'committee') {
                    if (!Array.isArray(blk.members)) blk.members = [{ designation: '', role: 'Member' }];
                    const icSel = document.createElement('select');
                    icSel.className = 'input';
                    [
                        ['academic', 'Academic / Graduation Cap'],
                        ['shield', 'Shield / Safety & Harassment'],
                        ['sports', 'Trophy / Sports'],
                        ['dining', 'Dining / Mess Committee'],
                        ['exams', 'Clipboard / Examinations'],
                        ['recruitment', 'Briefcase / Recruitment'],
                        ['social', 'Community / Recreational & Social'],
                        ['selection', 'Verified User / Selection'],
                        ['users', 'General Committee Group'],
                    ].forEach(([val, txt]) => {
                        const o = document.createElement('option');
                        o.value = val;
                        o.textContent = txt;
                        icSel.append(o);
                    });
                    icSel.value = blk.icon || 'academic';
                    icSel.addEventListener('change', () => { blk.icon = icSel.value; if (!rawMode) rawInput.value = JSON.stringify(content, null, 2); });

                    bodyGrid.append(
                        makeSubField('Small Badge / Number (optional)', makeTextInput(blk.eyebrow, 'e.g. Committee 01 · Academic Affairs', (v) => { blk.eyebrow = v; })),
                        makeSubField('Committee Header Icon', icSel),
                        makeSubField('Committee Name', makeTextInput(blk.heading, 'e.g. Academic Committee', (v) => { blk.heading = v; }), true),
                        makeSubField('Short Mandate / Description (optional)', makeTextInput(blk.body, 'Short 1-line description of what this committee oversees...', (v) => { blk.body = v; }), true)
                    );

                    const mWrap = document.createElement('div');
                    mWrap.className = 'field field-full';
                    const mHead = document.createElement('div');
                    mHead.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px';
                    mHead.innerHTML = `<label style="margin:0">Committee Members (${blk.members.length})</label>`;
                    const addM = document.createElement('button');
                    addM.type = 'button';
                    addM.className = 'btn btn-secondary btn-sm';
                    addM.textContent = '+ Add Member Card';
                    addM.addEventListener('click', () => { blk.members.push({ designation: '', role: 'Member' }); syncVisualBlocksStudio(); });
                    mHead.append(addM);
                    mWrap.append(mHead);

                    blk.members.forEach((mem, mIdx) => {
                        const r = document.createElement('div');
                        r.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:6px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface-soft)';
                        const di = makeTextInput(mem.designation, 'Title / Designation (e.g. Principal)', (v) => { mem.designation = v; });
                        di.style.flex = '2';
                        di.style.minWidth = '180px';
                        const ri = makeTextInput(mem.role, 'Role (e.g. Member or Chairperson)', (v) => { mem.role = v; });
                        ri.style.flex = '1';
                        ri.style.minWidth = '120px';
                        const rm = document.createElement('button');
                        rm.type = 'button';
                        rm.className = 'row-del-btn';
                        rm.textContent = '×';
                        rm.addEventListener('click', () => { blk.members.splice(mIdx, 1); syncVisualBlocksStudio(); });
                        r.append(di, ri, rm);
                        mWrap.append(r);
                    });
                    bodyGrid.append(mWrap);
                } else if (uiType === 'feature_cards') {
                    if (!Array.isArray(blk.cards)) blk.cards = [{ title: '', description: '' }];
                    bodyGrid.append(
                        makeSubField('Eyebrow (optional)', makeTextInput(blk.eyebrow, 'e.g. Key Highlights', (v) => { blk.eyebrow = v; })),
                        makeSubField('Section Heading (optional)', makeTextInput(blk.heading, 'e.g. Program *benefits*', (v) => { blk.heading = v; }))
                    );
                    const cardsWrap = document.createElement('div');
                    cardsWrap.className = 'field field-full';
                    const cHead = document.createElement('div');
                    cHead.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px';
                    cHead.innerHTML = `<label style="margin:0">Feature Cards (${blk.cards.length})</label>`;
                    const addC = document.createElement('button');
                    addC.type = 'button';
                    addC.className = 'btn btn-secondary btn-sm';
                    addC.textContent = '+ Add Feature Card';
                    addC.addEventListener('click', () => { blk.cards.push({ title: '', description: '' }); syncVisualBlocksStudio(); });
                    cHead.append(addC);
                    cardsWrap.append(cHead);
                    blk.cards.forEach((c, cIdx) => {
                        const row = document.createElement('div');
                        row.style.cssText = 'padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--surface-soft);margin-bottom:8px;display:flex;flex-direction:column;gap:6px';
                        const rTop = document.createElement('div');
                        rTop.style.cssText = 'display:flex;gap:6px;align-items:center';
                        const ti = makeTextInput(c.title, `Card ${cIdx + 1} title`, (v) => { c.title = v; });
                        ti.style.flex = '1';
                        const rm = document.createElement('button');
                        rm.type = 'button';
                        rm.className = 'row-del-btn';
                        rm.textContent = '×';
                        rm.addEventListener('click', () => { blk.cards.splice(cIdx, 1); syncVisualBlocksStudio(); });
                        rTop.append(ti, rm);
                        row.append(rTop, makeRichTextarea(c.description, 'Card description...', 2, (v) => { c.description = v; }));
                        cardsWrap.append(row);
                    });
                    bodyGrid.append(cardsWrap);
                } else if (uiType === 'stats_strip') {
                    if (!Array.isArray(blk.stats)) blk.stats = [{ label: '', value: '' }];
                    bodyGrid.append(makeSubField('Strip Heading (optional)', makeTextInput(blk.heading, 'Optional heading above key facts...', (v) => { blk.heading = v; }), true));
                    const sWrap = document.createElement('div');
                    sWrap.className = 'field field-full';
                    const sHead = document.createElement('div');
                    sHead.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px';
                    sHead.innerHTML = `<label style="margin:0">Facts / Stats (${blk.stats.length})</label>`;
                    const addS = document.createElement('button');
                    addS.type = 'button';
                    addS.className = 'btn btn-secondary btn-sm';
                    addS.textContent = '+ Add Fact';
                    addS.addEventListener('click', () => { blk.stats.push({ label: '', value: '' }); syncVisualBlocksStudio(); });
                    sHead.append(addS);
                    sWrap.append(sHead);
                    blk.stats.forEach((st, sIdx) => {
                        const r = document.createElement('div');
                        r.style.cssText = 'display:flex;gap:8px;align-items:center;margin-bottom:6px';
                        const li = makeTextInput(st.label, 'Label (e.g. Duration)', (v) => { st.label = v; });
                        const vi = makeTextInput(st.value, 'Value (e.g. 1 Year)', (v) => { st.value = v; });
                        li.style.flex = '1';
                        vi.style.flex = '1';
                        const rm = document.createElement('button');
                        rm.type = 'button';
                        rm.className = 'row-del-btn';
                        rm.textContent = '×';
                        rm.addEventListener('click', () => { blk.stats.splice(sIdx, 1); syncVisualBlocksStudio(); });
                        r.append(li, vi, rm);
                        sWrap.append(r);
                    });
                    bodyGrid.append(sWrap);
                } else if (uiType === 'quote') {
                    const qVal = blk.quote || blk.body || '';
                    bodyGrid.append(
                        makeSubField('Pull Quote Text', makeRichTextarea(qVal, 'Enter highlighted quote...', 2, (v) => { blk.quote = v; blk.body = v; }), true),
                        makeSubField('Speaker / Attribution (optional)', makeTextInput(blk.attribution, 'e.g. Dr. Hannah Sterling, Dean of Clinical Studies', (v) => { blk.attribution = v; }), true)
                    );
                } else if (uiType === 'callout') {
                    if (!Array.isArray(blk.items)) blk.items = [];
                    const vSel = document.createElement('select');
                    vSel.className = 'input';
                    [
                        ['purple', 'Lavender Info Box (Admissions / General Note)'],
                        ['crimson', 'Crimson Important Notice (Eligibility / Warning)'],
                        ['dark', 'Dark Navy Highlight Box (News Dispatch Style)'],
                    ].forEach(([val, txt]) => {
                        const o = document.createElement('option');
                        o.value = val;
                        o.textContent = txt;
                        vSel.append(o);
                    });
                    vSel.value = blk.variant || 'purple';
                    vSel.addEventListener('change', () => { blk.variant = vSel.value; if (!rawMode) rawInput.value = JSON.stringify(content, null, 2); });
                    bodyGrid.append(
                        makeSubField('Callout Color Theme', vSel),
                        makeSubField('Callout Heading', makeTextInput(blk.heading, 'e.g. Please note / Admissions Office', (v) => { blk.heading = v; })),
                        makeSubField('Callout Body Text', makeRichTextarea(blk.body, 'Write callout details...', 2, (v) => { blk.body = v; }), true),
                        makeStringItemsEditor(blk.items, 'Optional checklist item inside callout...', '+ Add Checklist Bullet', () => { syncVisualBlocksStudio(); }),
                        makeSubField('Optional Button Label', makeTextInput(blk.linkLabel, 'e.g. Apply Now (leave blank for no button)', (v) => { blk.linkLabel = v; })),
                        makeSubField('Button Link (use #apply to open Apply Modal)', makeTextInput(blk.linkUrl, '#apply or /admissions/eligibility', (v) => { blk.linkUrl = v; }))
                    );
                } else if (uiType === 'schedule') {
                    if (!Array.isArray(blk.rows)) blk.rows = [{ badge: '', title: '', detail: '' }];
                    bodyGrid.append(makeSubField('Timeline / Schedule Heading', makeTextInput(blk.heading, 'e.g. Event Schedule & Program / Semester Breakdown', (v) => { blk.heading = v; }), true));
                    const rWrap = document.createElement('div');
                    rWrap.className = 'field field-full';
                    const rHead = document.createElement('div');
                    rHead.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px';
                    rHead.innerHTML = `<label style="margin:0">Timeline Rows (${blk.rows.length})</label>`;
                    const addR = document.createElement('button');
                    addR.type = 'button';
                    addR.className = 'btn btn-secondary btn-sm';
                    addR.textContent = '+ Add Timeline Row';
                    addR.addEventListener('click', () => { blk.rows.push({ badge: '', title: '', detail: '' }); syncVisualBlocksStudio(); });
                    rHead.append(addR);
                    rWrap.append(rHead);
                    blk.rows.forEach((rw, rIdx) => {
                        const box = document.createElement('div');
                        box.style.cssText = 'padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--surface-soft);margin-bottom:8px;display:flex;flex-direction:column;gap:6px';
                        const topR = document.createElement('div');
                        topR.style.cssText = 'display:flex;gap:8px;align-items:center';
                        const bi = makeTextInput(rw.badge || rw.time, 'Badge (e.g. 09:00 AM or Term 1)', (v) => { rw.badge = v; });
                        bi.style.width = '180px';
                        const ti = makeTextInput(rw.title, 'Row title', (v) => { rw.title = v; });
                        ti.style.flex = '1';
                        const rm = document.createElement('button');
                        rm.type = 'button';
                        rm.className = 'row-del-btn';
                        rm.textContent = '×';
                        rm.addEventListener('click', () => { blk.rows.splice(rIdx, 1); syncVisualBlocksStudio(); });
                        topR.append(bi, ti, rm);
                        box.append(topR, makeTextInput(rw.detail, 'Short description...', (v) => { rw.detail = v; }));
                        rWrap.append(box);
                    });
                    bodyGrid.append(rWrap);
                } else if (uiType === 'gallery') {
                    if (!Array.isArray(blk.photos)) blk.photos = [{ image: '', label: '', caption: '' }];
                    bodyGrid.append(makeSubField('Gallery Heading (optional)', makeTextInput(blk.heading, 'e.g. Clinical Lab Tour', (v) => { blk.heading = v; }), true));
                    const gWrap = document.createElement('div');
                    gWrap.className = 'field field-full';
                    const gHead = document.createElement('div');
                    gHead.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px';
                    gHead.innerHTML = `<label style="margin:0">Gallery Photos (${blk.photos.length})</label>`;
                    const addP = document.createElement('button');
                    addP.type = 'button';
                    addP.className = 'btn btn-secondary btn-sm';
                    addP.textContent = '+ Add Gallery Photo';
                    addP.addEventListener('click', () => { blk.photos.push({ image: '', label: `${blk.photos.length + 1}. Photo`, caption: '' }); syncVisualBlocksStudio(); });
                    gHead.append(addP);
                    gWrap.append(gHead);
                    blk.photos.forEach((ph, pIdx) => {
                        const box = document.createElement('div');
                        box.style.cssText = 'padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--surface-soft);margin-bottom:8px;display:flex;flex-direction:column;gap:8px';
                        const topP = document.createElement('div');
                        topP.style.cssText = 'display:flex;gap:8px;align-items:center';
                        const li = makeTextInput(ph.label, `Tab label (e.g. ${pIdx + 1}. Simulation Bay)`, (v) => { ph.label = v; });
                        li.style.width = '210px';
                        const ci = makeTextInput(ph.caption, 'Photo caption shown below image...', (v) => { ph.caption = v; });
                        ci.style.flex = '1';
                        const rm = document.createElement('button');
                        rm.type = 'button';
                        rm.className = 'row-del-btn';
                        rm.textContent = '×';
                        rm.addEventListener('click', () => { blk.photos.splice(pIdx, 1); syncVisualBlocksStudio(); });
                        topP.append(li, ci, rm);
                        box.append(createImagePickerControl(ph.image, (v) => { ph.image = v; }, ph.label || 'Gallery photo'), topP);
                        gWrap.append(box);
                    });
                    bodyGrid.append(gWrap);
                } else if (uiType === 'image') {
                    bodyGrid.append(
                        makeSubField('Photo', createImagePickerControl(blk.image, (v) => { blk.image = v; }, 'Block photo'), true),
                        makeSubField('Caption Title (optional)', makeTextInput(blk.heading, 'Bold lead-in before caption...', (v) => { blk.heading = v; })),
                        makeSubField('Caption / Alt Description', makeTextInput(blk.caption || blk.body, 'Describe what is shown in the photo...', (v) => { blk.caption = v; blk.imageAlt = v; }))
                    );
                } else if (uiType === 'video') {
                    bodyGrid.append(
                        makeSubField('Video Heading (optional)', makeTextInput(blk.heading, 'e.g. Inside Our Clinical Simulation Wing', (v) => { blk.heading = v; })),
                        makeSubField('YouTube or Vimeo URL', makeTextInput(blk.videoUrl || blk.linkUrl, 'https://www.youtube.com/watch?v=...', (v) => { blk.videoUrl = v; })),
                        makeSubField('Caption / Notes Below Video (optional)', makeRichTextarea(blk.body, 'Optional description below the video player...', 2, (v) => { blk.body = v; }), true)
                    );
                } else if (uiType === 'download') {
                    bodyGrid.append(
                        makeSubField('Card Heading', makeTextInput(blk.heading, 'e.g. Program Prospectus & Syllabus PDF', (v) => { blk.heading = v; }), true),
                        makeSubField('Description (optional)', makeRichTextarea(blk.body, 'Short description of the link or downloadable resource...', 2, (v) => { blk.body = v; }), true),
                        makeSubField('Button Text', makeTextInput(blk.linkLabel || blk.fileLabel, 'e.g. Download Syllabus PDF', (v) => { blk.linkLabel = v; })),
                        makeSubField('Destination URL (or #apply for Apply Modal)', makeTextInput(blk.linkUrl || blk.fileUrl, 'https://... or /admissions/eligibility or #apply', (v) => { blk.linkUrl = v; }))
                    );
                } else {
                    // Default: 'text' (Paragraph & Optional Photo)
                    bodyGrid.append(
                        makeSubField('Small Eyebrow (optional)', makeTextInput(blk.eyebrow, 'Optional small label above heading...', (v) => { blk.eyebrow = v; })),
                        makeSubField('Section Heading (optional)', makeTextInput(blk.heading, 'Optional heading...', (v) => { blk.heading = v; })),
                        makeSubField('Formatted Text', makeRichTextarea(blk.body, 'Write paragraphs, bullet lists, bold/italic text, quotes, or links...', 4, (v) => { blk.body = v; }), true),
                        makeSubField('Optional Inline Photo', createImagePickerControl(blk.image, (v) => { blk.image = v; }, 'Section photo'), true)
                    );
                }

                card.append(header, bodyGrid);
                visualBlocksList.append(card);
            });
        };

        insertCoursePresetBtn?.addEventListener('click', () => {
            if (!Array.isArray(content.blocks)) content.blocks = [];
            content.blocks.push(
                {
                    type: 'checklist',
                    heading: 'Core Practical Training & Clinical Skills',
                    body: '',
                    items: [
                        'Hands-on equipment preparation, safety checks, and clinical workflow support.',
                        'Patient vital monitoring, aseptic infection control, and accurate documentation.',
                    ],
                },
                {
                    type: 'numbered_cards',
                    heading: 'Clinical Settings & Career Pathways',
                    items: [
                        'Tertiary hospital departments and specialized clinical wards.',
                        'Diagnostic centers, outpatient polyclinics, and private specialty practices.',
                        'Community healthcare programs and progression to advanced qualifications.',
                    ],
                }
            );
            syncVisualBlocksStudio();
            if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
        });

        const newsExternalUrlInput = document.getElementById('news-external-url-input');
        if (sectionName === 'news' && !isSystemSettings) {
            // Ensure minimal news items created when section was empty still expose standard News fields unless explicitly removed (null)
            const defaultNewsFields = {
                category: '',
                date: '',
                author: '',
                authorRole: '',
                authorImage: '',
                readTime: '',
                excerpt: content.description || '',
                externalUrl: '',
                image: '',
                gallery: [],
                body: [],
                pullQuote: '',
                highlights: [],
            };
            Object.entries(defaultNewsFields).forEach(([k, defVal]) => {
                if (!Object.prototype.hasOwnProperty.call(content, k)) {
                    content[k] = defVal;
                }
            });
            if (newsExternalUrlInput) {
                newsExternalUrlInput.value = typeof content.externalUrl === 'string' ? content.externalUrl : '';
                newsExternalUrlInput.addEventListener('input', () => {
                    content.externalUrl = newsExternalUrlInput.value.trim();
                    if (!rawMode) rawInput.value = JSON.stringify(content, null, 2);
                });
            }
        }

        const renderTree = () => {
            tree.replaceChildren();
            Object.entries(content).forEach(([key, val]) => {
                if (val === null || hiddenKeys.has(key)) return;
                tree.append(renderNode(val, key, [key]));
            });
            const addFieldButton = createAddFieldButton(content);
            addFieldButton.style.gridColumn = '1 / -1';
            tree.append(addFieldButton);
            if (newsExternalUrlInput) {
                newsExternalUrlInput.value = typeof content.externalUrl === 'string' ? content.externalUrl : '';
            }
            syncPageVisibilityUI();
            syncCourseLayoutUI();
            syncVisualBlocksStudio();
            syncRelatedCoursesUI();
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
