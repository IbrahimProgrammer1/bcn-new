@extends('admin.layout')

@section('title', 'Live Preview')

@section('content')
<style>
    .page-wrap { width: 100%; max-width: none; padding: 18px 24px 24px; }
    .preview-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 16px;
        margin-bottom: 16px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-xs);
    }
    .preview-tip {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 13.5px;
        color: var(--ink-secondary);
    }
    .preview-tip strong { color: var(--ink); }
    .preview-controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
    }
    .seg-group {
        display: inline-flex;
        padding: 3px;
        border-radius: 9px;
        background: var(--bg);
        border: 1px solid var(--border);
    }
    .seg-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 30px;
        padding: 0 11px;
        border: 0;
        border-radius: 7px;
        background: transparent;
        color: var(--ink-secondary);
        font-size: 12.5px;
        font-weight: 600;
    }
    .seg-btn.active {
        background: var(--surface);
        color: var(--accent);
        box-shadow: var(--shadow-xs);
    }
    .preview-stage {
        position: relative;
        display: flex;
        justify-content: center;
        height: calc(100vh - 178px);
        min-height: 540px;
        background: #ebe7f5;
        border: 1px solid var(--border);
        border-radius: var(--radius-lg);
        overflow: hidden;
        padding: 0;
    }
    .preview-stage.mobile-mode { padding: 16px; }
    .preview-frame {
        width: 100%;
        height: 100%;
        border: 0;
        background: #fff;
        transition: width 0.22s ease, border-radius 0.22s ease, box-shadow 0.22s ease;
    }
    .preview-stage.mobile-mode .preview-frame {
        width: 410px;
        max-width: 100%;
        border-radius: 22px;
        box-shadow: var(--shadow-lg);
        border: 1px solid var(--border-strong);
    }

    /* Slide-over Editor Drawer */
    .drawer-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(22, 17, 38, 0.35);
        backdrop-filter: blur(2px);
        z-index: 80;
        display: flex;
        justify-content: flex-end;
    }
    .drawer-backdrop[hidden] { display: none; }
    .drawer-panel {
        width: min(560px, 100%);
        height: 100vh;
        background: var(--bg);
        box-shadow: var(--shadow-lg);
        display: flex;
        flex-direction: column;
        border-left: 1px solid var(--border);
    }
    .drawer-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 14px 18px;
        background: var(--surface);
        border-bottom: 1px solid var(--border);
    }
    .drawer-title-wrap { min-width: 0; }
    .drawer-group {
        display: block;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--accent);
    }
    .drawer-title {
        display: block;
        font-size: 15px;
        font-weight: 700;
        color: var(--ink);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .drawer-frame {
        flex: 1;
        width: 100%;
        border: 0;
        background: var(--bg);
    }
    .preview-toast {
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 120;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 10px 18px;
        border-radius: 999px;
        background: var(--success);
        color: #fff;
        font-size: 13.5px;
        font-weight: 650;
        box-shadow: var(--shadow-md);
    }
    .preview-toast[hidden] { display: none; }
</style>

<div class="preview-bar">
    <div class="preview-tip">
        <span class="section-card-icon" style="width:34px;height:34px;border-radius:9px">
            @include('admin.partials.icon', ['name' => 'eye', 'size' => 17])
        </span>
        <div>
            <strong>Interactive Live Preview</strong>
            <span class="muted"> · Click any element on the page to open its settings.</span>
        </div>
    </div>

    <div class="preview-controls">
        <select id="preview-page-select" class="select" style="width:auto;height:34px;padding:0 12px;font-size:13px;font-weight:600" aria-label="Choose page to preview">
            @foreach ($pages as $path => $label)
                <option value="{{ $path }}" @selected($currentPage === $path)>{{ $label }}</option>
            @endforeach
        </select>

        <div class="seg-group" role="group" aria-label="Screen size">
            <button id="vp-desktop" class="seg-btn active" type="button">
                @include('admin.partials.icon', ['name' => 'monitor', 'size' => 14])
                <span>Desktop</span>
            </button>
            <button id="vp-mobile" class="seg-btn" type="button">
                @include('admin.partials.icon', ['name' => 'smartphone', 'size' => 14])
                <span>Mobile</span>
            </button>
        </div>

        <label class="btn btn-secondary btn-sm" style="cursor:pointer;gap:7px">
            <input id="toggle-outlines" type="checkbox" checked style="accent-color:var(--accent);width:15px;height:15px">
            <span>Highlight clickable areas</span>
        </label>

        <button id="refresh-preview" class="btn btn-secondary btn-sm" type="button" title="Reload preview">
            @include('admin.partials.icon', ['name' => 'refresh', 'size' => 14])
            <span>Refresh</span>
        </button>
    </div>
</div>

<div id="preview-stage" class="preview-stage">
    <iframe id="preview-frame" class="preview-frame" src="{{ route('admin.preview.canvas', ['page' => $currentPage]) }}" title="Interactive website preview"></iframe>
</div>

<!-- Slide-over Editor Drawer -->
<div id="editor-drawer" class="drawer-backdrop" hidden role="dialog" aria-modal="true" aria-labelledby="drawer-title">
    <div class="drawer-panel">
        <div class="drawer-head">
            <div class="drawer-title-wrap">
                <span id="drawer-group" class="drawer-group">Section</span>
                <strong id="drawer-title" class="drawer-title">Edit Element</strong>
            </div>
            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
                <a id="drawer-full-link" class="btn btn-secondary btn-sm" href="#">Full Editor</a>
                <button id="drawer-close" class="icon-btn" type="button" aria-label="Close editor">
                    @include('admin.partials.icon', ['name' => 'x', 'size' => 18])
                </button>
            </div>
        </div>
        <iframe id="drawer-frame" class="drawer-frame" src="about:blank" title="Element settings editor"></iframe>
    </div>
</div>

<div id="preview-toast" class="preview-toast" hidden role="status">
    @include('admin.partials.icon', ['name' => 'check', 'size' => 16])
    <span>Live preview updated!</span>
</div>

<script>
    (() => {
        const stage = document.getElementById('preview-stage');
        const previewFrame = document.getElementById('preview-frame');
        const pageSelect = document.getElementById('preview-page-select');
        const canvasBaseUrl = @json(route('admin.preview.canvas'));
        const vpDesktop = document.getElementById('vp-desktop');
        const vpMobile = document.getElementById('vp-mobile');
        const toggleOutlines = document.getElementById('toggle-outlines');
        const refreshBtn = document.getElementById('refresh-preview');

        const drawer = document.getElementById('editor-drawer');
        const drawerGroup = document.getElementById('drawer-group');
        const drawerTitle = document.getElementById('drawer-title');
        const drawerFullLink = document.getElementById('drawer-full-link');
        const drawerFrame = document.getElementById('drawer-frame');
        const drawerClose = document.getElementById('drawer-close');
        const toast = document.getElementById('preview-toast');

        let savedScrollY = 0;

        const showToast = () => {
            toast.hidden = false;
            clearTimeout(window.__toastTimer);
            window.__toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
        };

        const syncOutlines = () => {
            previewFrame.contentWindow?.postMessage(
                { type: 'bcn-preview-outlines', enabled: toggleOutlines.checked },
                window.location.origin
            );
        };

        const reloadPreview = () => {
            try {
                savedScrollY = previewFrame.contentWindow?.scrollY || 0;
            } catch {
                savedScrollY = 0;
            }
            previewFrame.contentWindow?.location.reload();
        };

        previewFrame.addEventListener('load', () => {
            syncOutlines();
            if (savedScrollY > 0) {
                try {
                    previewFrame.contentWindow?.scrollTo(0, savedScrollY);
                } catch {}
                savedScrollY = 0;
            }
        });

        vpDesktop.addEventListener('click', () => {
            stage.classList.remove('mobile-mode');
            vpDesktop.classList.add('active');
            vpMobile.classList.remove('active');
        });

        vpMobile.addEventListener('click', () => {
            stage.classList.add('mobile-mode');
            vpMobile.classList.add('active');
            vpDesktop.classList.remove('active');
        });

        toggleOutlines.addEventListener('change', syncOutlines);
        refreshBtn.addEventListener('click', reloadPreview);
        pageSelect?.addEventListener('change', () => {
            const nextPage = pageSelect.value || '/';
            previewFrame.src = `${canvasBaseUrl}?page=${encodeURIComponent(nextPage)}`;
        });

        const closeDrawer = () => {
            drawer.hidden = true;
            drawerFrame.src = 'about:blank';
        };

        drawerClose.addEventListener('click', closeDrawer);
        drawer.addEventListener('click', (e) => {
            if (e.target === drawer) closeDrawer();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
        });

        window.addEventListener('message', (e) => {
            if (e.origin !== window.location.origin || !e.data) return;

            if (e.data.type === 'bcn-preview-select') {
                drawerGroup.textContent = e.data.group || 'Website Element';
                drawerTitle.textContent = e.data.label || 'Edit Settings';
                drawerFullLink.href = e.data.fullUrl || e.data.url;
                drawerFrame.src = e.data.url;
                drawer.hidden = false;
            }

            if (e.data.type === 'bcn-preview-refresh') {
                reloadPreview();
                showToast();
            }
        });
    })();
</script>
@endsection
