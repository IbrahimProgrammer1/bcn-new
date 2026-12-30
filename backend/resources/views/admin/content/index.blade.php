@extends('admin.layout')

@section('title', $sectionTitle)

@section('content')
<div class="page-head">
    <div>
        <h1>{{ $sectionTitle }}</h1>
        <p>{{ $sectionDescription ?: 'Manage the items shown in this section of the website.' }}</p>
    </div>
    @if (!in_array($section, ['site', 'about', 'footer'], true))
        <div class="page-actions">
            <a class="btn" href="{{ route('admin.content.create', $section) }}">
                @include('admin.partials.icon', ['name' => 'plus', 'size' => 16])
                <span>Add New</span>
            </a>
        </div>
    @endif
</div>

@if (in_array($section, ['custom_pages', 'navigation'], true))
    <section class="card" style="padding:16px 20px;margin-bottom:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px">
        <div style="min-width:240px;flex:1">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <strong style="font-size:14.5px;color:var(--ink)">“All Pages” Link in Top Navbar</strong>
                <span class="badge {{ !empty($showAllPagesInNavbar) ? 'badge-live' : 'badge-draft' }}">
                    {{ !empty($showAllPagesInNavbar) ? 'Visible in Navbar' : 'Hidden from Navbar' }}
                </span>
            </div>
            <p class="muted" style="font-size:12.5px;margin-top:4px">
                Choose whether the <strong>All Pages</strong> link (<a href="{{ ($frontendUrl ?? 'http://localhost:3000') . '/pages' }}" target="_blank" rel="noreferrer">{{ ($frontendUrl ?? 'http://localhost:3000') . '/pages' }}</a>) appears in the website’s top navigation bar.
            </p>
        </div>
        <form method="POST" action="{{ route('admin.custom-pages.toggle-nav') }}" style="flex-shrink:0">
            @csrf
            <button type="submit" class="btn {{ !empty($showAllPagesInNavbar) ? 'btn-secondary' : '' }} btn-sm">
                <span>{{ !empty($showAllPagesInNavbar) ? 'Hide "All Pages" from Navbar' : 'Show "All Pages" in Navbar' }}</span>
            </button>
        </form>
    </section>
@endif

@foreach ($settingsItems as $settingsItem)
    <a class="settings-banner" href="{{ route('admin.content.edit', [$section, $settingsItem->id]) }}" aria-label="Edit section heading and text" style="text-decoration:none;transition:border-color .15s ease, box-shadow .15s ease">
        <div class="settings-banner-info" style="align-items:flex-start;flex:1">
            @if ($settingsItem->preview_image)
                <span class="item-thumb" style="width:56px;height:56px;border-radius:12px">
                    <img src="{{ $settingsItem->preview_image }}" alt="" loading="lazy" onerror="this.style.display='none'">
                </span>
            @else
                <span class="section-card-icon" style="margin-top:2px">
                    @include('admin.partials.icon', ['name' => 'sliders', 'size' => 20])
                </span>
            @endif
            <div style="min-width:0;flex:1">
                <span style="display:inline-block;font-size:11px;font-weight:750;letter-spacing:0.06em;text-transform:uppercase;color:var(--accent);margin-bottom:4px">
                    Section Heading &amp; Text · Click to edit
                </span>
                <h2 style="font-size:18px;line-height:1.25;color:var(--ink)">{{ $settingsItem->preview_heading ?: $settingsItem->title }}</h2>
                @if ($settingsItem->preview_summary)
                    <p style="margin-top:5px;font-size:13.5px;color:var(--ink-secondary);line-height:1.5;max-width:68ch">{{ \Illuminate\Support\Str::limit($settingsItem->preview_summary, 180) }}</p>
                @endif
                @if (!empty($settingsItem->preview_buttons))
                    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
                        @foreach ($settingsItem->preview_buttons as $btnLabel)
                            <span class="pill-count" style="background:var(--surface);border:1px solid var(--border);font-weight:600">Button: {{ $btnLabel }}</span>
                        @endforeach
                    </div>
                @endif
            </div>
        </div>
        <span class="btn" style="flex-shrink:0">
            @include('admin.partials.icon', ['name' => 'edit', 'size' => 15])
            <span>Edit Heading &amp; Text</span>
        </span>
    </a>
@endforeach

@if ($contentItems->isNotEmpty())
    <section class="card" aria-label="{{ $sectionTitle }} items">
        @if ($contentItems->count() >= 4)
            <div class="list-toolbar">
                <label class="search-box">
                    @include('admin.partials.icon', ['name' => 'search', 'size' => 15])
                    <input id="item-search" type="search" placeholder="Search {{ strtolower($sectionTitle) }}..." aria-label="Search items">
                </label>
                <span class="muted" style="font-size:13px">{{ $contentItems->count() }} {{ $contentItems->count() === 1 ? 'item' : 'items' }}</span>
            </div>
        @endif

        <div class="item-list">
            @foreach ($contentItems as $item)
                <div class="item-row" data-item-row data-search="{{ strtolower($item->title . ' ' . ($item->preview_summary ?? '')) }}">
                    <a class="item-main" href="{{ route('admin.content.edit', [$section, $item->id]) }}">
                        <span class="item-thumb">
                            @if ($item->preview_image)
                                <img src="{{ $item->preview_image }}" alt="" loading="lazy" onerror="this.style.display='none'">
                            @else
                                {{ strtoupper(substr($item->title, 0, 2)) }}
                            @endif
                        </span>
                        <span class="item-copy">
                            <span class="item-title">{{ $item->title }}</span>
                            @if ($section === 'custom_pages')
                                <span class="item-desc" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px">
                                    Direct URL: /pages/{{ $item->slug }}
                                </span>
                            @elseif ($item->preview_summary)
                                <span class="item-desc">{{ $item->preview_summary }}</span>
                            @endif
                        </span>
                    </a>

                    <div class="item-meta" style="flex-wrap:wrap;justify-content:flex-end">
                        @if ($section === 'custom_pages')
                            @php($inAllPages = (($item->data['showInDirectory'] ?? true) !== false))
                            @php($inMoreNav = (($item->data['showInNavigation'] ?? false) === true))
                            <form method="POST" action="{{ route('admin.custom-pages.toggle-visibility', $item->id) }}" style="display:inline">
                                @csrf
                                <input type="hidden" name="field" value="directory">
                                <button
                                    type="submit"
                                    class="btn btn-sm {{ $inAllPages ? 'btn-secondary' : 'btn-ghost' }}"
                                    style="height:28px;padding:0 10px;font-size:11.5px;{{ $inAllPages ? 'border-color:rgba(19,133,78,0.3);background:var(--success-soft);color:var(--success)' : 'border:1px dashed var(--border-strong);color:var(--ink-muted)' }}"
                                    title="Click to {{ $inAllPages ? 'hide this page from All Pages (direct URL only)' : 'show this page under All Pages' }}"
                                >
                                    {{ $inAllPages ? 'In All Pages: Yes' : 'All Pages: Hidden (Direct URL)' }}
                                </button>
                            </form>
                            <form method="POST" action="{{ route('admin.custom-pages.toggle-visibility', $item->id) }}" style="display:inline">
                                @csrf
                                <input type="hidden" name="field" value="navigation">
                                <button
                                    type="submit"
                                    class="btn btn-sm {{ $inMoreNav ? 'btn-secondary' : 'btn-ghost' }}"
                                    style="height:28px;padding:0 10px;font-size:11.5px;{{ $inMoreNav ? 'border-color:rgba(91,51,145,0.3);background:var(--accent-soft);color:var(--accent)' : 'border:1px dashed var(--border-strong);color:var(--ink-muted)' }}"
                                    title="Click to {{ $inMoreNav ? 'remove from More → Custom Pages menu' : 'add to More → Custom Pages menu' }}"
                                >
                                    {{ $inMoreNav ? 'More Menu: Yes' : 'More Menu: Hidden' }}
                                </button>
                            </form>
                            <a
                                class="btn btn-ghost btn-sm"
                                style="height:28px;padding:0 8px;font-size:11.5px"
                                href="{{ ($frontendUrl ?? 'http://localhost:3000') . '/pages/' . $item->slug }}"
                                target="_blank"
                                rel="noreferrer"
                                title="Open direct URL in new tab"
                            >
                                Open URL ↗
                            </a>
                        @endif
                        <span class="badge {{ $item->is_published ? 'badge-live' : 'badge-draft' }}">
                            {{ $item->is_published ? 'Live' : 'Draft' }}
                        </span>
                        <div class="item-actions">
                            <a class="btn btn-secondary btn-sm" href="{{ route('admin.content.edit', [$section, $item->id]) }}">
                                @include('admin.partials.icon', ['name' => 'edit', 'size' => 14])
                                <span>Edit</span>
                            </a>
                            <form method="POST" action="{{ route('admin.content.destroy', [$section, $item->id]) }}" onsubmit="return confirm('Delete &quot;{{ addslashes($item->title) }}&quot;? This cannot be undone.')">
                                @csrf
                                @method('DELETE')
                                <button class="btn btn-danger btn-sm" type="submit" aria-label="Delete {{ $item->title }}">
                                    @include('admin.partials.icon', ['name' => 'trash', 'size' => 14])
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </section>
@elseif ($settingsItems->isEmpty() && empty($relatedGroups))
    <section class="card empty-state">
        <span class="empty-icon">@include('admin.partials.icon', ['name' => 'document', 'size' => 26])</span>
        <h2>Nothing here yet</h2>
        <p>Add your first item to this section and it will appear right away once published.</p>
        <a class="btn" href="{{ route('admin.content.create', $section) }}">
            @include('admin.partials.icon', ['name' => 'plus', 'size' => 16])
            <span>Add First Item</span>
        </a>
    </section>
@endif

@foreach ($relatedGroups ?? [] as $group)
    <section style="margin-top:28px" aria-label="{{ $group['title'] }}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px">
            <div>
                <h2 class="section-title">{{ $group['title'] }}</h2>
                <p class="muted" style="font-size:13px;margin-top:2px">{{ $group['description'] }}</p>
            </div>
            <a class="btn btn-secondary btn-sm" href="{{ route('admin.content.create', $group['section']) }}">
                @include('admin.partials.icon', ['name' => 'plus', 'size' => 14])
                <span>{{ $group['addLabel'] }}</span>
            </a>
        </div>

        <div class="card">
            @if ($group['items']->isEmpty())
                <div style="padding:24px;text-align:center" class="muted">No items yet.</div>
            @else
                <div class="item-list">
                    @foreach ($group['items'] as $subItem)
                        <div class="item-row">
                            <a class="item-main" href="{{ route('admin.content.edit', [$group['section'], $subItem->id]) }}">
                                <span class="item-thumb" style="font-size:13px;font-weight:800">
                                    {{ $subItem->preview_badge ?: strtoupper(substr($subItem->title, 0, 2)) }}
                                </span>
                                <span class="item-copy">
                                    <span class="item-title">{{ $subItem->title }}</span>
                                    @if ($subItem->preview_summary)
                                        <span class="item-desc">{{ $subItem->preview_summary }}</span>
                                    @endif
                                </span>
                            </a>
                            <div class="item-meta">
                                <span class="badge {{ $subItem->is_published ? 'badge-live' : 'badge-draft' }}">
                                    {{ $subItem->is_published ? 'Live' : 'Draft' }}
                                </span>
                                <div class="item-actions">
                                    <a class="btn btn-secondary btn-sm" href="{{ route('admin.content.edit', [$group['section'], $subItem->id]) }}">
                                        @include('admin.partials.icon', ['name' => 'edit', 'size' => 14])
                                        <span>Edit</span>
                                    </a>
                                    <form method="POST" action="{{ route('admin.content.destroy', [$group['section'], $subItem->id]) }}" onsubmit="return confirm('Delete &quot;{{ addslashes($subItem->title) }}&quot;? This cannot be undone.')">
                                        @csrf
                                        @method('DELETE')
                                        <button class="btn btn-danger btn-sm" type="submit" aria-label="Delete {{ $subItem->title }}">
                                            @include('admin.partials.icon', ['name' => 'trash', 'size' => 14])
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    @endforeach
                </div>
            @endif
        </div>
    </section>
@endforeach

<script>
    const itemSearch = document.getElementById('item-search');
    itemSearch?.addEventListener('input', () => {
        const q = itemSearch.value.trim().toLowerCase();
        document.querySelectorAll('[data-item-row]').forEach((row) => {
            row.hidden = q !== '' && !row.dataset.search.includes(q);
        });
    });
</script>
@endsection
