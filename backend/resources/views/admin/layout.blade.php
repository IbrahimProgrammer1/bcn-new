<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Admin') · British College of Nursing</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg: #f6f5fa;
            --surface: #ffffff;
            --surface-soft: #faf9fd;
            --border: #e8e4f0;
            --border-strong: #d5cde3;
            --ink: #161126;
            --ink-secondary: #4e4763;
            --ink-muted: #7b7490;
            --accent: #5b3391;
            --accent-hover: #472475;
            --accent-soft: #f2ecf9;
            --accent-ring: rgba(91, 51, 145, 0.16);
            --success: #13854e;
            --success-soft: #e7f6ee;
            --danger: #c62839;
            --danger-soft: #fef2f3;
            --radius-sm: 8px;
            --radius-md: 12px;
            --radius-lg: 16px;
            --shadow-xs: 0 1px 2px rgba(22, 17, 38, 0.04);
            --shadow-sm: 0 2px 8px rgba(22, 17, 38, 0.05);
            --shadow-md: 0 12px 32px rgba(22, 17, 38, 0.08);
            --shadow-lg: 0 24px 64px rgba(22, 17, 38, 0.14);
            font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
            color-scheme: light;
        }

        * { box-sizing: border-box; }

        body {
            margin: 0;
            min-height: 100vh;
            background: var(--bg);
            color: var(--ink);
            font-size: 14px;
            line-height: 1.5;
            -webkit-font-smoothing: antialiased;
        }

        a { color: inherit; text-decoration: none; }
        button, input, select, textarea { font: inherit; color: inherit; }
        button { cursor: pointer; }
        h1, h2, h3, p { margin: 0; }

        /* Shell */
        .shell {
            display: grid;
            grid-template-columns: 268px minmax(0, 1fr);
            min-height: 100vh;
        }

        /* Sidebar */
        .sidebar {
            position: sticky;
            top: 0;
            height: 100vh;
            display: flex;
            flex-direction: column;
            background: var(--surface);
            border-right: 1px solid var(--border);
            padding: 20px 14px 16px;
            z-index: 30;
        }

        .brand {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 4px 8px 18px;
        }

        .brand-mark {
            width: 42px;
            height: 42px;
            object-fit: contain;
            flex: 0 0 auto;
        }

        .brand-text strong {
            display: block;
            font-size: 14px;
            font-weight: 700;
            letter-spacing: -0.02em;
            color: var(--ink);
            line-height: 1.2;
        }

        .brand-text span {
            display: block;
            font-size: 12px;
            color: var(--ink-muted);
            margin-top: 2px;
        }

        .sidebar-search {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 11px;
            margin: 0 4px 14px;
            background: var(--surface-soft);
            border: 1px solid var(--border);
            border-radius: 10px;
            color: var(--ink-muted);
            transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
        }

        .sidebar-search:focus-within {
            background: var(--surface);
            border-color: var(--accent);
            box-shadow: 0 0 0 3px var(--accent-ring);
        }

        .sidebar-search input {
            width: 100%;
            border: 0;
            outline: 0;
            background: transparent;
            font-size: 13px;
            color: var(--ink);
        }

        .sidebar-search input::placeholder { color: var(--ink-muted); }

        .side-nav {
            flex: 1;
            overflow-y: auto;
            padding: 0 4px;
            display: flex;
            flex-direction: column;
            gap: 2px;
            scrollbar-width: thin;
        }

        .nav-group-label {
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: var(--ink-muted);
            padding: 16px 10px 6px;
        }

        .nav-group-label:first-child { padding-top: 4px; }

        .side-link {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px 10px;
            border-radius: 10px;
            color: var(--ink-secondary);
            font-size: 13.5px;
            font-weight: 500;
            transition: background 0.14s ease, color 0.14s ease;
        }

        .side-link[hidden] { display: none; }

        .side-link:hover {
            background: var(--surface-soft);
            color: var(--ink);
        }

        .side-link.active {
            background: var(--accent-soft);
            color: var(--accent);
            font-weight: 650;
        }

        .side-icon {
            display: grid;
            place-items: center;
            width: 24px;
            height: 24px;
            flex: 0 0 auto;
            opacity: 0.82;
        }

        .side-link.active .side-icon { opacity: 1; }

        /* Sidebar Dropdowns */
        .nav-dropdown {
            margin-top: 4px;
            border-radius: 11px;
        }

        .nav-dropdown[hidden] { display: none; }

        .nav-dropdown-trigger {
            list-style: none;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            padding: 9px 10px;
            border-radius: 10px;
            cursor: pointer;
            color: var(--ink);
            font-size: 13.5px;
            font-weight: 650;
            user-select: none;
            transition: background 0.14s ease, color 0.14s ease;
        }

        .nav-dropdown-trigger::-webkit-details-marker { display: none; }
        .nav-dropdown-trigger:hover { background: var(--surface-soft); }
        .nav-dropdown[open] > .nav-dropdown-trigger {
            color: var(--accent);
            background: var(--surface-soft);
        }

        .nav-dropdown-left {
            display: flex;
            align-items: center;
            gap: 10px;
            min-width: 0;
        }

        .nav-dropdown-left span:last-child {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .nav-dropdown-chevron {
            display: grid;
            place-items: center;
            color: var(--ink-muted);
            transition: transform 0.18s ease;
            flex: 0 0 auto;
        }

        .nav-dropdown[open] > .nav-dropdown-trigger .nav-dropdown-chevron {
            transform: rotate(180deg);
            color: var(--accent);
        }

        .nav-dropdown-menu {
            display: flex;
            flex-direction: column;
            gap: 2px;
            margin: 4px 0 6px 19px;
            padding-left: 10px;
            border-left: 1.5px solid var(--border);
        }

        .side-sublink {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 7px 10px;
            border-radius: 8px;
            color: var(--ink-secondary);
            font-size: 13px;
            font-weight: 500;
            transition: background 0.13s ease, color 0.13s ease;
        }

        .side-sublink[hidden] { display: none; }
        .side-sublink:hover { background: var(--surface-soft); color: var(--ink); }
        .side-sublink.active {
            background: var(--accent-soft);
            color: var(--accent);
            font-weight: 650;
        }

        .step-num {
            font-size: 11px;
            font-weight: 700;
            color: var(--ink-muted);
            min-width: 18px;
            font-variant-numeric: tabular-nums;
        }

        .side-sublink.active .step-num { color: var(--accent); }

        /* Dashboard Dropdown Sections */
        .structure-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 14px;
        }

        .dropdown-stack {
            display: flex;
            flex-direction: column;
            gap: 14px;
        }

        .dropdown-section {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-xs);
            overflow: hidden;
            transition: border-color 0.15s ease;
        }

        .dropdown-section[open] { border-color: var(--border-strong); }

        .dropdown-section-head {
            list-style: none;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            padding: 18px 22px;
            cursor: pointer;
            user-select: none;
            transition: background 0.14s ease;
        }

        .dropdown-section-head::-webkit-details-marker { display: none; }
        .dropdown-section-head:hover { background: var(--surface-soft); }

        .dropdown-section-info {
            display: flex;
            align-items: center;
            gap: 14px;
            min-width: 0;
        }

        .dropdown-section-info h2 {
            font-size: 16.5px;
            font-weight: 750;
            letter-spacing: -0.02em;
            color: var(--ink);
        }

        .dropdown-section-info p {
            margin-top: 2px;
            font-size: 13.5px;
            color: var(--ink-muted);
        }

        .dropdown-section-right {
            display: flex;
            align-items: center;
            gap: 12px;
            flex-shrink: 0;
        }

        .dropdown-chevron-circle {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background: var(--surface-soft);
            border: 1px solid var(--border);
            color: var(--ink-secondary);
            display: grid;
            place-items: center;
            transition: transform 0.2s ease, background 0.15s ease, color 0.15s ease;
        }

        .dropdown-section[open] > .dropdown-section-head .dropdown-chevron-circle {
            transform: rotate(180deg);
            background: var(--accent-soft);
            border-color: transparent;
            color: var(--accent);
        }

        .dropdown-section-body {
            padding: 6px 22px 22px;
            border-top: 1px solid var(--border);
            background: #fcfbfe;
        }

        .step-badge {
            display: inline-grid;
            place-items: center;
            min-width: 24px;
            height: 24px;
            padding: 0 6px;
            border-radius: 7px;
            background: var(--accent-soft);
            color: var(--accent);
            font-size: 11.5px;
            font-weight: 800;
            font-variant-numeric: tabular-nums;
            margin-right: 6px;
        }

        .sidebar-footer {
            margin-top: 12px;
            padding-top: 12px;
            border-top: 1px solid var(--border);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
        }

        .user-mini {
            display: flex;
            align-items: center;
            gap: 10px;
            min-width: 0;
        }

        .avatar {
            width: 34px;
            height: 34px;
            border-radius: 50%;
            background: var(--accent-soft);
            color: var(--accent);
            font-weight: 700;
            font-size: 13px;
            display: grid;
            place-items: center;
            flex: 0 0 auto;
        }

        .user-mini-text {
            min-width: 0;
        }

        .user-mini-text strong {
            display: block;
            font-size: 13px;
            font-weight: 650;
            color: var(--ink);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .user-mini-text span {
            display: block;
            font-size: 11.5px;
            color: var(--ink-muted);
        }

        .icon-btn {
            display: inline-grid;
            place-items: center;
            width: 34px;
            height: 34px;
            border-radius: 9px;
            border: 1px solid transparent;
            background: transparent;
            color: var(--ink-muted);
            transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
        }

        .icon-btn:hover {
            background: var(--danger-soft);
            color: var(--danger);
        }

        /* Main Workspace */
        .main-area {
            min-width: 0;
            display: flex;
            flex-direction: column;
        }

        .topbar {
            position: sticky;
            top: 0;
            z-index: 20;
            height: 62px;
            padding: 0 clamp(20px, 3vw, 40px);
            background: rgba(246, 245, 250, 0.85);
            backdrop-filter: blur(12px);
            border-bottom: 1px solid var(--border);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
        }

        .topbar-left {
            display: flex;
            align-items: center;
            gap: 10px;
            min-width: 0;
        }

        .mobile-menu-btn {
            display: none;
            width: 36px;
            height: 36px;
            border-radius: 9px;
            border: 1px solid var(--border);
            background: var(--surface);
            color: var(--ink);
            place-items: center;
        }

        .breadcrumb {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 13.5px;
            color: var(--ink-muted);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .breadcrumb a:hover { color: var(--accent); }
        .breadcrumb strong { color: var(--ink); font-weight: 600; }

        .page-wrap {
            width: min(1140px, 100%);
            margin: 0 auto;
            padding: clamp(24px, 3vw, 40px) clamp(20px, 3vw, 40px) 64px;
        }

        /* Typography & Headers */
        .page-head {
            display: flex;
            align-items: flex-end;
            justify-content: space-between;
            gap: 20px;
            margin-bottom: 28px;
        }

        .page-head h1 {
            font-size: clamp(24px, 2.8vw, 30px);
            font-weight: 800;
            letter-spacing: -0.03em;
            line-height: 1.15;
            color: var(--ink);
        }

        .page-head p {
            margin-top: 6px;
            font-size: 15px;
            color: var(--ink-muted);
            max-width: 60ch;
        }

        .page-actions {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-shrink: 0;
        }

        .section-title {
            font-size: 16px;
            font-weight: 700;
            letter-spacing: -0.02em;
            color: var(--ink);
        }

        .muted { color: var(--ink-muted); }

        /* Buttons */
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            height: 40px;
            padding: 0 16px;
            border-radius: 10px;
            border: 1px solid transparent;
            background: var(--accent);
            color: #fff;
            font-size: 13.5px;
            font-weight: 600;
            white-space: nowrap;
            transition: background 0.15s ease, transform 0.12s ease, box-shadow 0.15s ease, border-color 0.15s ease;
            box-shadow: 0 2px 6px rgba(91, 51, 145, 0.22);
        }

        .btn:hover {
            background: var(--accent-hover);
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(91, 51, 145, 0.28);
        }

        .btn:active { transform: translateY(0); }

        .btn-secondary {
            background: var(--surface);
            color: var(--ink);
            border-color: var(--border);
            box-shadow: var(--shadow-xs);
        }

        .btn-secondary:hover {
            background: var(--surface-soft);
            border-color: var(--border-strong);
            color: var(--accent);
            box-shadow: var(--shadow-sm);
        }

        .btn-ghost {
            background: transparent;
            color: var(--ink-secondary);
            border-color: transparent;
            box-shadow: none;
        }

        .btn-ghost:hover {
            background: var(--accent-soft);
            color: var(--accent);
            transform: none;
            box-shadow: none;
        }

        .btn-danger {
            background: var(--surface);
            color: var(--danger);
            border-color: #f3d4d8;
            box-shadow: none;
        }

        .btn-danger:hover {
            background: var(--danger-soft);
            border-color: #e6aeb5;
            color: var(--danger);
            box-shadow: none;
        }

        .btn-sm {
            height: 34px;
            padding: 0 12px;
            font-size: 13px;
            border-radius: 8px;
        }

        /* Alerts */
        .alert {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 13px 16px;
            border-radius: var(--radius-md);
            margin-bottom: 22px;
            font-size: 14px;
            font-weight: 500;
        }

        .alert-success {
            background: var(--success-soft);
            border: 1px solid #c5ebd5;
            color: #0e663b;
        }

        .alert-error {
            background: var(--danger-soft);
            border: 1px solid #f5ccd1;
            color: #9e1b29;
            flex-direction: column;
            align-items: flex-start;
        }

        .alert-error ul {
            margin: 4px 0 0;
            padding-left: 18px;
            font-weight: 400;
        }

        /* Surfaces & Cards */
        .card {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-xs);
        }

        .card-pad { padding: 24px; }

        /* Stats Row */
        .stats-row {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px;
            margin-bottom: 32px;
        }

        .stat-card {
            display: flex;
            align-items: center;
            gap: 16px;
            padding: 20px;
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-xs);
        }

        .stat-icon {
            width: 46px;
            height: 46px;
            border-radius: 13px;
            display: grid;
            place-items: center;
            background: var(--accent-soft);
            color: var(--accent);
            flex: 0 0 auto;
        }

        .stat-icon.green { background: var(--success-soft); color: var(--success); }
        .stat-icon.amber { background: #fef5e7; color: #b76e00; }

        .stat-val {
            display: block;
            font-size: 24px;
            font-weight: 800;
            letter-spacing: -0.03em;
            line-height: 1.1;
            color: var(--ink);
        }

        .stat-label {
            display: block;
            font-size: 13px;
            color: var(--ink-muted);
            margin-top: 3px;
        }

        /* Dashboard Section Groups */
        .group-block { margin-bottom: 30px; }

        .group-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 14px;
        }

        .group-head h2 {
            font-size: 15px;
            font-weight: 700;
            color: var(--ink-secondary);
        }

        .section-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(min(100%, 310px), 1fr));
            gap: 14px;
        }

        .section-card {
            display: flex;
            align-items: flex-start;
            gap: 14px;
            padding: 18px;
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-xs);
            transition: border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
        }

        .section-card:hover {
            border-color: #c5b3e0;
            transform: translateY(-2px);
            box-shadow: var(--shadow-sm);
        }

        .section-card-icon {
            width: 42px;
            height: 42px;
            border-radius: 11px;
            background: var(--accent-soft);
            color: var(--accent);
            display: grid;
            place-items: center;
            flex: 0 0 auto;
        }

        .section-card-body {
            flex: 1;
            min-width: 0;
        }

        .section-card-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
        }

        .section-card-body strong {
            font-size: 15px;
            font-weight: 700;
            color: var(--ink);
        }

        .section-card-body p {
            margin-top: 4px;
            font-size: 13px;
            color: var(--ink-muted);
            line-height: 1.45;
        }

        .pill-count {
            font-size: 12px;
            font-weight: 700;
            padding: 2px 9px;
            border-radius: 999px;
            background: var(--bg);
            color: var(--ink-secondary);
            flex: 0 0 auto;
        }

        /* Status Badges */
        .badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 4px 10px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 650;
            white-space: nowrap;
        }

        .badge::before {
            content: "";
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: currentColor;
        }

        .badge-live { background: var(--success-soft); color: var(--success); }
        .badge-draft { background: #f1eff6; color: var(--ink-muted); }

        /* Content Items List */
        .settings-banner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            padding: 18px 22px;
            margin-bottom: 20px;
            background: linear-gradient(135deg, #fbf9fe 0%, #f4eefb 100%);
            border: 1px solid #dfd3f2;
            border-radius: var(--radius-lg);
        }

        .settings-banner-info {
            display: flex;
            align-items: center;
            gap: 14px;
            min-width: 0;
        }

        .settings-banner h2 {
            font-size: 15.5px;
            font-weight: 700;
            color: var(--ink);
        }

        .settings-banner p {
            margin-top: 2px;
            font-size: 13.5px;
            color: var(--ink-secondary);
        }

        .list-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 14px 20px;
            border-bottom: 1px solid var(--border);
        }

        .search-box {
            display: flex;
            align-items: center;
            gap: 8px;
            width: min(100%, 340px);
            padding: 8px 12px;
            border: 1px solid var(--border);
            border-radius: 10px;
            background: var(--surface-soft);
            color: var(--ink-muted);
        }

        .search-box:focus-within {
            background: var(--surface);
            border-color: var(--accent);
            box-shadow: 0 0 0 3px var(--accent-ring);
        }

        .search-box input {
            width: 100%;
            border: 0;
            outline: 0;
            background: transparent;
            font-size: 13.5px;
            color: var(--ink);
        }

        .item-list { display: flex; flex-direction: column; }

        .item-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            padding: 16px 20px;
            border-bottom: 1px solid var(--border);
            transition: background 0.12s ease;
        }

        .item-row:last-child { border-bottom: 0; }
        .item-row:hover { background: var(--surface-soft); }
        .item-row[hidden] { display: none; }

        .item-main {
            display: flex;
            align-items: center;
            gap: 14px;
            min-width: 0;
            flex: 1;
        }

        .item-thumb {
            width: 52px;
            height: 52px;
            border-radius: 12px;
            background: var(--accent-soft);
            color: var(--accent);
            display: grid;
            place-items: center;
            font-weight: 700;
            font-size: 14px;
            overflow: hidden;
            flex: 0 0 auto;
            border: 1px solid var(--border);
        }

        .item-thumb img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

        .item-copy { min-width: 0; flex: 1; }

        .item-title {
            display: block;
            font-size: 15px;
            font-weight: 650;
            color: var(--ink);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .item-desc {
            display: block;
            margin-top: 2px;
            font-size: 13px;
            color: var(--ink-muted);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .item-meta {
            display: flex;
            align-items: center;
            gap: 12px;
            flex-shrink: 0;
        }

        .item-actions {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .item-actions form { margin: 0; }

        /* Empty State */
        .empty-state {
            padding: 56px 24px;
            text-align: center;
        }

        .empty-icon {
            width: 56px;
            height: 56px;
            border-radius: 16px;
            background: var(--accent-soft);
            color: var(--accent);
            display: grid;
            place-items: center;
            margin: 0 auto 16px;
        }

        .empty-state h2 { font-size: 18px; font-weight: 700; }
        .empty-state p {
            margin: 8px auto 20px;
            max-width: 420px;
            color: var(--ink-muted);
            font-size: 14px;
        }

        /* Forms & Editor (Compact) */
        .editor-wrap {
            max-width: 820px;
            margin: 0 auto;
        }

        .editor-meta-bar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 12px 16px;
            margin-bottom: 20px;
            background: var(--surface-soft);
            border: 1px solid var(--border);
            border-radius: 12px;
        }

        .meta-inline {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 13.5px;
            font-weight: 600;
            color: var(--ink);
        }

        .meta-order-input {
            width: 72px;
            padding: 6px 10px;
            border: 1px solid var(--border-strong);
            border-radius: 8px;
            background: var(--surface);
            font-size: 13.5px;
            font-weight: 600;
            text-align: center;
            outline: none;
        }

        .meta-order-input:focus {
            border-color: var(--accent);
            box-shadow: 0 0 0 3px var(--accent-ring);
        }

        .fields-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px 16px;
        }

        .field-full { grid-column: 1 / -1; }

        .field { margin-bottom: 16px; }
        .field:last-child { margin-bottom: 0; }
        .fields-grid .field { margin-bottom: 0; }

        .field label {
            display: block;
            font-size: 12.5px;
            font-weight: 650;
            color: var(--ink-secondary);
            margin-bottom: 5px;
        }

        .input, .textarea, .select {
            width: 100%;
            padding: 8px 11px;
            border: 1px solid var(--border-strong);
            border-radius: 9px;
            background: var(--surface);
            color: var(--ink);
            font-size: 13.5px;
            outline: none;
            transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .input:focus, .textarea:focus, .select:focus {
            border-color: var(--accent);
            box-shadow: 0 0 0 3px var(--accent-ring);
        }

        .input[readonly] {
            background: var(--surface-soft);
            color: var(--ink-muted);
        }

        .input-lg {
            font-size: 16px;
            font-weight: 650;
            padding: 10px 13px;
        }

        .textarea {
            min-height: 76px;
            resize: vertical;
            line-height: 1.5;
        }

        .hint {
            margin-top: 5px;
            font-size: 12px;
            color: var(--ink-muted);
            line-height: 1.4;
        }

        /* Toggle Switch */
        .toggle-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 9px 12px;
            border-radius: 10px;
            background: var(--surface-soft);
            border: 1px solid var(--border);
            cursor: pointer;
        }

        .toggle-copy strong { display: block; font-size: 13px; font-weight: 650; }
        .toggle-copy span { display: block; font-size: 12px; color: var(--ink-muted); }

        .switch {
            position: relative;
            width: 40px;
            height: 22px;
            flex: 0 0 auto;
        }

        .switch input {
            opacity: 0;
            width: 0;
            height: 0;
            position: absolute;
        }

        .switch-track {
            position: absolute;
            inset: 0;
            border-radius: 999px;
            background: #d4cee0;
            transition: background 0.2s ease;
        }

        .switch-track::after {
            content: "";
            position: absolute;
            top: 2.5px;
            left: 2.5px;
            width: 17px;
            height: 17px;
            border-radius: 50%;
            background: #fff;
            box-shadow: 0 1px 3px rgba(0,0,0,0.2);
            transition: transform 0.2s ease;
        }

        .switch input:checked + .switch-track { background: var(--success); }
        .switch input:checked + .switch-track::after { transform: translateX(18px); }
        .switch input:focus-visible + .switch-track { box-shadow: 0 0 0 3px var(--accent-ring); }

        /* Compact Lists & Nested Groups */
        .list-block {
            padding: 12px 14px;
            border: 1px solid var(--border);
            border-radius: 11px;
            background: var(--surface-soft);
        }

        .list-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-bottom: 10px;
        }

        .list-title {
            font-size: 12.5px;
            font-weight: 700;
            color: var(--ink-secondary);
        }

        .simple-list { display: flex; flex-direction: column; gap: 7px; }

        .simple-list-row {
            display: flex;
            align-items: center;
            gap: 6px;
        }

        .compact-item {
            border: 1px solid var(--border);
            border-radius: 9px;
            background: var(--surface);
            overflow: hidden;
        }

        .compact-item summary {
            list-style: none;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            padding: 8px 12px;
            cursor: pointer;
            font-size: 13px;
            font-weight: 600;
            color: var(--ink);
        }

        .compact-item summary::-webkit-details-marker { display: none; }
        .compact-item[open] > summary { border-bottom: 1px solid var(--border); background: var(--surface-soft); }
        .compact-item-body { padding: 12px; }

        .row-del-btn {
            width: 30px;
            height: 30px;
            flex: 0 0 auto;
            border-radius: 7px;
            border: 1px solid transparent;
            background: transparent;
            color: var(--ink-muted);
            display: inline-grid;
            place-items: center;
            font-size: 16px;
            line-height: 1;
        }

        .row-del-btn:hover { background: var(--danger-soft); color: var(--danger); }

        .item-summary-label {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            min-width: 0;
        }

        .row-edit-btn {
            width: 26px;
            height: 26px;
            flex: 0 0 auto;
            border: 1px solid transparent;
            border-radius: 6px;
            background: transparent;
            color: var(--accent);
            display: inline-grid;
            place-items: center;
            padding: 0;
            cursor: pointer;
        }

        .row-edit-btn:hover,
        .row-edit-btn:focus-visible { background: var(--accent-soft); }

        /* Compact Image Field Control */
        .image-field {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 8px 10px;
            border: 1px solid var(--border);
            border-radius: 10px;
            background: var(--surface-soft);
        }

        .image-field-left {
            display: flex;
            align-items: center;
            gap: 10px;
            min-width: 0;
        }

        .image-field-preview {
            width: 48px;
            height: 48px;
            border-radius: 8px;
            background: var(--accent-soft);
            color: var(--accent);
            border: 1px solid var(--border);
            overflow: hidden;
            display: grid;
            place-items: center;
            flex: 0 0 auto;
            font-size: 10px;
            font-weight: 700;
        }

        .image-field-preview img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

        .image-field-name {
            font-size: 12.5px;
            color: var(--ink-secondary);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 240px;
        }

        .image-field-actions {
            display: flex;
            align-items: center;
            gap: 6px;
            flex-shrink: 0;
        }

        /* Collapsible Advanced Drawer */
        .advanced-box {
            margin-top: 16px;
            border: 1px solid var(--border);
            border-radius: 11px;
            background: var(--surface);
            overflow: hidden;
        }

        .advanced-box summary {
            list-style: none;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 11px 16px;
            cursor: pointer;
            font-size: 12.5px;
            font-weight: 650;
            color: var(--ink-muted);
        }

        .advanced-box summary::-webkit-details-marker { display: none; }
        .advanced-box[open] summary { border-bottom: 1px solid var(--border); }

        .advanced-body { padding: 14px 16px; }

        .raw-json {
            min-height: 220px;
            font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
            font-size: 12px;
            line-height: 1.55;
        }

        /* Save Bar */
        .save-bar {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-top: 18px;
        }

        @media (max-width: 640px) {
            .fields-grid { grid-template-columns: 1fr; }
        }

        /* Media Library */
        .dropzone {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 36px 24px;
            border: 2px dashed var(--border-strong);
            border-radius: var(--radius-lg);
            background: var(--surface);
            transition: border-color 0.15s ease, background 0.15s ease;
            margin-bottom: 28px;
            cursor: pointer;
        }

        .dropzone:hover, .dropzone.dragover {
            border-color: var(--accent);
            background: var(--accent-soft);
        }

        .dropzone input[type="file"] {
            position: absolute;
            inset: 0;
            opacity: 0;
            cursor: pointer;
        }

        .media-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
            gap: 18px;
        }

        .media-card {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            overflow: hidden;
            box-shadow: var(--shadow-xs);
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .media-card:hover {
            transform: translateY(-2px);
            box-shadow: var(--shadow-sm);
        }

        .media-thumb {
            width: 100%;
            aspect-ratio: 16 / 10;
            background: var(--bg);
            overflow: hidden;
        }

        .media-thumb img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

        .media-body { padding: 14px; }

        .media-name {
            display: block;
            font-size: 13px;
            font-weight: 650;
            color: var(--ink);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .media-size {
            display: block;
            font-size: 12px;
            color: var(--ink-muted);
            margin-top: 2px;
            margin-bottom: 12px;
        }

        /* Modal */
        .modal-backdrop {
            position: fixed;
            inset: 0;
            background: rgba(22, 17, 38, 0.52);
            backdrop-filter: blur(4px);
            z-index: 100;
            display: grid;
            place-items: center;
            padding: 20px;
        }

        .modal-backdrop[hidden] { display: none; }

        .modal {
            width: min(780px, 100%);
            max-height: 85vh;
            background: var(--surface);
            border-radius: 20px;
            box-shadow: var(--shadow-lg);
            display: flex;
            flex-direction: column;
            overflow: hidden;
        }

        .modal-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 18px 22px;
            border-bottom: 1px solid var(--border);
        }

        .modal-head h2 { font-size: 17px; font-weight: 700; }

        .modal-body {
            padding: 20px 22px;
            overflow-y: auto;
        }

        .picker-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 12px;
            margin-top: 16px;
        }

        .picker-item {
            border: 2px solid var(--border);
            border-radius: 12px;
            overflow: hidden;
            background: var(--surface);
            padding: 0;
            text-align: left;
            transition: border-color 0.14s ease, transform 0.14s ease;
        }

        .picker-item:hover {
            border-color: var(--accent);
            transform: translateY(-2px);
        }

        .picker-item img {
            width: 100%;
            height: 105px;
            object-fit: cover;
            display: block;
            background: var(--bg);
        }

        .picker-item span {
            display: block;
            padding: 7px 9px;
            font-size: 11.5px;
            color: var(--ink-secondary);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        /* Login Page */
        .login-wrap {
            min-height: 100vh;
            display: grid;
            place-items: center;
            padding: 24px;
            background:
                radial-gradient(circle at 15% 15%, rgba(91, 51, 145, 0.12), transparent 40%),
                radial-gradient(circle at 85% 85%, rgba(29, 130, 198, 0.08), transparent 40%),
                var(--bg);
        }

        .login-card {
            width: min(420px, 100%);
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: 22px;
            padding: 36px 32px;
            box-shadow: var(--shadow-md);
        }

        .login-card h1 {
            font-size: 24px;
            font-weight: 800;
            letter-spacing: -0.03em;
            margin-top: 20px;
        }

        .login-card .subtitle {
            margin-top: 6px;
            margin-bottom: 24px;
            color: var(--ink-muted);
            font-size: 14px;
        }

        /* Mobile Drawer */
        .sidebar-overlay {
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(22, 17, 38, 0.4);
            z-index: 25;
        }

        @media (max-width: 960px) {
            .shell { grid-template-columns: 1fr; }
            .sidebar {
                position: fixed;
                left: 0;
                top: 0;
                bottom: 0;
                width: 280px;
                transform: translateX(-100%);
                transition: transform 0.22s ease;
                box-shadow: var(--shadow-lg);
            }
            .sidebar.open { transform: translateX(0); }
            .sidebar-overlay.open { display: block; }
            .mobile-menu-btn { display: inline-grid; }
            .editor-layout { grid-template-columns: 1fr; }
        }

        @media (max-width: 640px) {
            .stats-row { grid-template-columns: 1fr; }
            .page-head { flex-direction: column; align-items: flex-start; }
            .settings-banner { flex-direction: column; align-items: flex-start; }
            .item-row { flex-direction: column; align-items: flex-start; }
            .item-meta { width: 100%; justify-content: space-between; }
            .image-field { flex-direction: column; align-items: flex-start; }
        }
    </style>
</head>
<body>
    @auth
        @if (!empty($isEmbedded))
            <main style="padding:20px 22px 48px">
                @if (session('status'))
                    <div class="alert alert-success" role="status">
                        @include('admin.partials.icon', ['name' => 'check', 'size' => 18])
                        <span>{{ session('status') }}</span>
                    </div>
                @endif

                @if ($errors->any())
                    <div class="alert alert-error" role="alert">
                        <strong>Please fix the following:</strong>
                        <ul>
                            @foreach ($errors->all() as $error)
                                <li>{{ $error }}</li>
                            @endforeach
                        </ul>
                    </div>
                @endif

                @yield('content')
            </main>
        @else
        @php
            $adminSections = config('content.sections', []);
            $sectionGroups = config('content.section_groups', []);
            $sectionIcons = config('content.section_icons', []);
            $activeSection = request()->route('section');
            $activeLabel = request()->routeIs('admin.dashboard')
                ? 'Home'
                : (request()->routeIs('admin.preview')
                    ? 'Live Preview'
                    : (request()->routeIs('admin.media.*')
                        ? 'Photos'
                        : ($adminSections[$activeSection] ?? 'Content')));
        @endphp

        <div id="sidebar-overlay" class="sidebar-overlay" aria-hidden="true"></div>

        <div class="shell">
            <aside id="admin-sidebar" class="sidebar" aria-label="Main navigation">
                <a class="brand" href="{{ route('admin.dashboard') }}">
                    <img class="brand-mark" src="{{ route('admin.brand.logo') }}" alt="British College of Nursing logo">
                    <span class="brand-text">
                        <strong>British College</strong>
                        <span>Website Admin</span>
                    </span>
                </a>

                <label class="sidebar-search">
                    @include('admin.partials.icon', ['name' => 'search', 'size' => 15])
                    <input id="sidebar-filter" type="search" placeholder="Jump to section..." aria-label="Filter sections">
                </label>

                <nav class="side-nav">
                    <a class="side-link {{ request()->routeIs('admin.dashboard') ? 'active' : '' }}" href="{{ route('admin.dashboard') }}">
                        <span class="side-icon">@include('admin.partials.icon', ['name' => 'dashboard', 'size' => 17])</span>
                        <span>Home</span>
                    </a>
                    <a class="side-link {{ request()->routeIs('admin.preview') ? 'active' : '' }}" href="{{ route('admin.preview') }}">
                        <span class="side-icon">@include('admin.partials.icon', ['name' => 'eye', 'size' => 17])</span>
                        <span>Live Preview</span>
                    </a>
                    <a class="side-link {{ request()->routeIs('admin.media.*') ? 'active' : '' }}" href="{{ route('admin.media.index') }}">
                        <span class="side-icon">@include('admin.partials.icon', ['name' => 'image', 'size' => 17])</span>
                        <span>Photos</span>
                    </a>

                    @foreach ($sectionGroups as $groupKey => $group)
                        @php
                            $groupSections = collect($group['items'] ?? [])->pluck('section')->all();
                            $isGroupActive = $activeSection && in_array($activeSection, $groupSections, true);
                        @endphp
                        <details class="nav-dropdown" data-nav-dropdown @if ($isGroupActive || (request()->routeIs('admin.dashboard') && $groupKey === 'navbar')) open @endif>
                            <summary class="nav-dropdown-trigger">
                                <span class="nav-dropdown-left">
                                    <span class="side-icon">@include('admin.partials.icon', ['name' => $group['icon'] ?? 'document', 'size' => 17])</span>
                                    <span>{{ $group['label'] }}</span>
                                </span>
                                <span class="nav-dropdown-chevron">@include('admin.partials.icon', ['name' => 'chevron-down', 'size' => 15])</span>
                            </summary>
                            <div class="nav-dropdown-menu">
                                @foreach ($group['items'] ?? [] as $idx => $entry)
                                    @php($slug = $entry['section'])
                                    @if (isset($adminSections[$slug]))
                                        <a class="side-sublink {{ $activeSection === $slug ? 'active' : '' }}" href="{{ route('admin.content.index', $slug) }}" data-section-link>
                                            @if (!empty($group['numbered']))
                                                <span class="step-num">{{ str_pad((string) ($idx + 1), 2, '0', STR_PAD_LEFT) }}</span>
                                            @endif
                                            <span>{{ $entry['label'] }}</span>
                                        </a>
                                    @endif
                                @endforeach
                            </div>
                        </details>
                    @endforeach
                </nav>

                <div class="sidebar-footer">
                    <div class="user-mini">
                        <span class="avatar">{{ strtoupper(substr(auth()->user()->name, 0, 1)) }}</span>
                        <div class="user-mini-text">
                            <strong>{{ auth()->user()->name }}</strong>
                            <span>Administrator</span>
                        </div>
                    </div>
                    <form method="POST" action="{{ route('admin.logout') }}" style="margin:0">
                        @csrf
                        <button class="icon-btn" type="submit" title="Sign out" aria-label="Sign out">
                            @include('admin.partials.icon', ['name' => 'logout', 'size' => 17])
                        </button>
                    </form>
                </div>
            </aside>

            <div class="main-area">
                <header class="topbar">
                    <div class="topbar-left">
                        <button id="mobile-menu-btn" class="mobile-menu-btn" type="button" aria-label="Open menu">
                            @include('admin.partials.icon', ['name' => 'menu', 'size' => 18])
                        </button>
                        <nav class="breadcrumb" aria-label="Breadcrumb">
                            <a href="{{ route('admin.dashboard') }}">Home</a>
                            @if (!request()->routeIs('admin.dashboard'))
                                <span>/</span>
                                <strong>{{ $activeLabel }}</strong>
                            @endif
                        </nav>
                    </div>
                    <a class="btn btn-secondary btn-sm" href="{{ config('content.frontend_url') }}" target="_blank" rel="noreferrer">
                        <span>View Website</span>
                        @include('admin.partials.icon', ['name' => 'external', 'size' => 14])
                    </a>
                </header>

                <main class="page-wrap">
                    @if (session('status'))
                        <div class="alert alert-success" role="status">
                            @include('admin.partials.icon', ['name' => 'check', 'size' => 18])
                            <span>{{ session('status') }}</span>
                        </div>
                    @endif

                    @if ($errors->any())
                        <div class="alert alert-error" role="alert">
                            <strong>Please fix the following:</strong>
                            <ul>
                                @foreach ($errors->all() as $error)
                                    <li>{{ $error }}</li>
                                @endforeach
                            </ul>
                        </div>
                    @endif

                    @yield('content')
                </main>
            </div>
        </div>

        <script>
            (() => {
                const filterInput = document.getElementById('sidebar-filter');
                const dropdowns = [...document.querySelectorAll('[data-nav-dropdown]')];
                filterInput?.addEventListener('input', () => {
                    const q = filterInput.value.trim().toLowerCase();
                    dropdowns.forEach((dd) => {
                        const links = [...dd.querySelectorAll('[data-section-link]')];
                        let anyMatch = false;
                        links.forEach((link) => {
                            const match = q === '' || link.textContent.toLowerCase().includes(q);
                            link.hidden = !match;
                            if (match) anyMatch = true;
                        });
                        dd.hidden = q !== '' && !anyMatch;
                        if (q !== '' && anyMatch) dd.open = true;
                    });
                });

                const menuBtn = document.getElementById('mobile-menu-btn');
                const sidebar = document.getElementById('admin-sidebar');
                const overlay = document.getElementById('sidebar-overlay');
                const closeMenu = () => {
                    sidebar?.classList.remove('open');
                    overlay?.classList.remove('open');
                };
                menuBtn?.addEventListener('click', () => {
                    sidebar?.classList.toggle('open');
                    overlay?.classList.toggle('open');
                });
                overlay?.addEventListener('click', closeMenu);
            })();
        </script>
        @endif
    @else
        <main class="login-wrap">
            @yield('content')
        </main>
    @endauth
</body>
</html>
