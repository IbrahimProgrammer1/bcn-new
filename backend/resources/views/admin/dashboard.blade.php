@extends('admin.layout')

@section('title', 'Home')

@section('content')
<div class="page-head">
    <div>
        <h1>Website Structure</h1>
        <p>Open any dropdown below to edit the Navbar, each Homepage section, or the Footer.</p>
    </div>
    <div class="page-actions">
        <a class="btn" href="{{ route('admin.preview') }}">
            @include('admin.partials.icon', ['name' => 'eye', 'size' => 16])
            <span>Live Preview</span>
        </a>
        <a class="btn btn-secondary" href="{{ route('admin.media.index') }}">
            @include('admin.partials.icon', ['name' => 'image', 'size' => 16])
            <span>Photos</span>
        </a>
    </div>
</div>

<div class="stats-row" aria-label="Website summary">
    <div class="stat-card">
        <span class="stat-icon green">@include('admin.partials.icon', ['name' => 'check', 'size' => 22])</span>
        <div>
            <strong class="stat-val">{{ $publishedCount }}</strong>
            <span class="stat-label">Live on website</span>
        </div>
    </div>
    <div class="stat-card">
        <span class="stat-icon amber">@include('admin.partials.icon', ['name' => 'document', 'size' => 22])</span>
        <div>
            <strong class="stat-val">{{ $draftCount }}</strong>
            <span class="stat-label">Saved as drafts</span>
        </div>
    </div>
    <a class="stat-card" href="{{ route('admin.media.index') }}" style="transition:border-color .15s ease">
        <span class="stat-icon">@include('admin.partials.icon', ['name' => 'image', 'size' => 22])</span>
        <div>
            <strong class="stat-val">{{ $mediaCount }}</strong>
            <span class="stat-label">Uploaded photos</span>
        </div>
    </a>
</div>

<div class="structure-bar">
    <h2 class="section-title">Website Sections</h2>
    <button id="toggle-all-dropdowns" class="btn btn-ghost btn-sm" type="button">Expand all</button>
</div>

<div class="dropdown-stack">
    @foreach ($sectionGroups as $groupKey => $group)
        @php($items = $group['items'] ?? [])
        <details class="dropdown-section" data-dashboard-dropdown @if (!empty($group['default_open'])) open @endif>
            <summary class="dropdown-section-head">
                <div class="dropdown-section-info">
                    <span class="section-card-icon">
                        @include('admin.partials.icon', ['name' => $group['icon'] ?? 'document', 'size' => 20])
                    </span>
                    <div>
                        <h2>{{ $group['label'] }}</h2>
                        <p>{{ $group['description'] ?? '' }}</p>
                    </div>
                </div>
                <div class="dropdown-section-right">
                    <span class="pill-count">{{ count($items) }} {{ count($items) === 1 ? 'section' : 'sections' }}</span>
                    <span class="dropdown-chevron-circle">
                        @include('admin.partials.icon', ['name' => 'chevron-down', 'size' => 16])
                    </span>
                </div>
            </summary>

            <div class="dropdown-section-body">
                <div class="section-grid" style="margin-top:16px">
                    @foreach ($items as $idx => $entry)
                        @php($slug = $entry['section'])
                        @if (isset($sections[$slug]))
                            <a class="section-card" href="{{ route('admin.content.index', $slug) }}">
                                <span class="section-card-icon">
                                    @include('admin.partials.icon', ['name' => $entry['icon'] ?? 'document', 'size' => 19])
                                </span>
                                <div class="section-card-body">
                                    <div class="section-card-top">
                                        <strong>
                                            @if (!empty($group['numbered']))
                                                <span class="step-badge">{{ str_pad((string) ($idx + 1), 2, '0', STR_PAD_LEFT) }}</span>
                                            @endif
                                            {{ $entry['label'] }}
                                        </strong>
                                        <span class="pill-count">{{ $counts[$slug] ?? 0 }}</span>
                                    </div>
                                    <p>{{ $entry['description'] ?? '' }}</p>
                                </div>
                            </a>
                        @endif
                    @endforeach
                </div>
            </div>
        </details>
    @endforeach
</div>

<section class="card card-pad" style="margin-top:32px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px">
    <div>
        <h2 class="section-title">Missing any default website sections?</h2>
        <p class="muted" style="margin-top:4px;font-size:13.5px">Restore any missing default content without touching your existing edits.</p>
    </div>
    <form method="POST" action="{{ route('admin.content.import') }}" onsubmit="return confirm('Load any missing default website content? Your existing edits will not be changed.')" style="margin:0">
        @csrf
        <button class="btn btn-secondary" type="submit">Load missing site content</button>
    </form>
</section>

<script>
    (() => {
        const btn = document.getElementById('toggle-all-dropdowns');
        const panels = [...document.querySelectorAll('[data-dashboard-dropdown]')];
        const syncLabel = () => {
            const allOpen = panels.every((p) => p.open);
            if (btn) btn.textContent = allOpen ? 'Collapse all' : 'Expand all';
        };
        btn?.addEventListener('click', () => {
            const shouldOpen = !panels.every((p) => p.open);
            panels.forEach((p) => { p.open = shouldOpen; });
            syncLabel();
        });
        panels.forEach((p) => p.addEventListener('toggle', syncLabel));
        syncLabel();
    })();
</script>
@endsection
