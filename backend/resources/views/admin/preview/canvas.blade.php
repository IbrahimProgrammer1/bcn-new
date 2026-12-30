<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Live Preview Canvas · British College of Nursing</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --alabaster: #FAF9FC;
            --parchment: #F2EFF8;
            --stone: #E4DFEF;
            --obsidian: #151126;
            --obsidian-soft: #1F1936;
            --plum: #5B3391;
            --plum-soft: #EDE7F7;
            --cerulean: #1D82C6;
            --emerald: #13854E;
            --crimson: #B4233B;
        }
        * { box-sizing: border-box; }
        body {
            margin: 0;
            background: var(--alabaster);
            color: var(--obsidian);
            font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
            line-height: 1.55;
            -webkit-font-smoothing: antialiased;
        }
        h1, h2, h3, .font-display { font-family: 'Fraunces', Georgia, serif; margin: 0; }
        p { margin: 0; }
        img { max-width: 100%; display: block; }

        .container { width: min(1160px, 100%); margin: 0 auto; padding: 0 24px; }
        .section { padding: 72px 0; position: relative; }
        .section-alt { background: #ffffff; border-top: 1px solid var(--stone); border-bottom: 1px solid var(--stone); }
        .section-dark { background: var(--obsidian); color: #FAF9FC; }

        /* Editable Element Visual System */
        [data-edit-url] {
            position: relative;
            cursor: pointer;
            transition: outline-color 0.14s ease, box-shadow 0.14s ease, transform 0.14s ease;
            outline: 2px dashed transparent;
            outline-offset: 3px;
            border-radius: 10px;
        }
        body.show-outlines [data-edit-url] {
            outline-color: rgba(91, 51, 145, 0.28);
        }
        [data-edit-url].is-hovered {
            outline: 2px solid var(--plum) !important;
            outline-offset: 3px;
            box-shadow: 0 0 0 5px rgba(91, 51, 145, 0.15) !important;
            z-index: 40;
        }
        [data-edit-url].is-selected {
            outline: 2.5px solid #1D82C6 !important;
            outline-offset: 3px;
            box-shadow: 0 0 0 6px rgba(29, 130, 198, 0.2) !important;
            z-index: 41;
        }

        #hover-pill {
            position: fixed;
            z-index: 9999;
            pointer-events: none;
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 6px 12px;
            border-radius: 999px;
            background: var(--obsidian);
            color: #fff;
            font-size: 12px;
            font-weight: 650;
            box-shadow: 0 8px 24px rgba(21, 17, 38, 0.28);
            white-space: nowrap;
            opacity: 0;
            transition: opacity 0.1s ease;
        }
        #hover-pill.visible { opacity: 1; }
        #hover-pill .pill-tag {
            padding: 2px 7px;
            border-radius: 999px;
            background: var(--plum);
            font-size: 10.5px;
            letter-spacing: 0.04em;
            text-transform: uppercase;
        }

        .draft-tag {
            display: inline-block;
            padding: 2px 8px;
            border-radius: 999px;
            background: #fef3c7;
            color: #92400e;
            font-size: 10.5px;
            font-weight: 700;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            margin-left: 6px;
        }

        /* Navbar */
        .site-nav {
            position: sticky;
            top: 0;
            z-index: 30;
            background: rgba(255, 255, 255, 0.94);
            backdrop-filter: blur(12px);
            border-bottom: 1px solid var(--stone);
        }
        .nav-inner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            min-height: 74px;
            flex-wrap: wrap;
            padding: 10px 0;
        }
        .nav-brand { display: flex; align-items: center; gap: 12px; padding: 4px 6px; }
        .nav-crest {
            width: 44px; height: 44px; border-radius: 50%;
            background: var(--plum-soft); border: 1px solid var(--stone);
            overflow: hidden; display: grid; place-items: center;
            font-weight: 800; color: var(--plum); font-size: 13px; flex-shrink: 0;
        }
        .nav-crest img { width: 100%; height: 100%; object-fit: cover; }
        .nav-brand strong { display: block; font-size: 15.5px; font-weight: 750; color: var(--obsidian); line-height: 1.15; }
        .nav-brand small { display: block; font-size: 10.5px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--plum); margin-top: 2px; }
        .nav-links { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
        .nav-btn {
            padding: 7px 13px;
            border-radius: 999px;
            font-size: 13px;
            font-weight: 600;
            color: #362e4b;
            background: var(--alabaster);
            border: 1px solid var(--stone);
        }
        .nav-cta {
            padding: 9px 18px;
            border-radius: 999px;
            background: var(--crimson);
            color: #fff;
            font-size: 13px;
            font-weight: 700;
        }

        /* Hero */
        .hero-wrap {
            background: radial-gradient(circle at 85% 15%, rgba(91, 51, 145, 0.1), transparent 45%), var(--alabaster);
            padding: 64px 0 52px;
        }
        .hero-grid { display: grid; grid-template-columns: 1.05fr 1fr; gap: 36px; align-items: center; }
        .eyebrow {
            display: inline-block;
            font-size: 11.5px;
            font-weight: 750;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--plum);
            margin-bottom: 12px;
        }
        .hero-title { font-size: clamp(32px, 4vw, 48px); line-height: 1.1; font-weight: 600; letter-spacing: -0.02em; }
        .hero-title span { color: var(--plum); font-style: italic; }
        .hero-desc { margin-top: 16px; font-size: 15.5px; color: #4c4561; max-width: 52ch; }
        .btn-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
        .btn-primary { display: inline-block; padding: 11px 22px; border-radius: 999px; background: var(--crimson); color: #fff; font-weight: 700; font-size: 13.5px; }
        .btn-outline { display: inline-block; padding: 11px 22px; border-radius: 999px; border: 1.5px solid var(--obsidian); color: var(--obsidian); font-weight: 650; font-size: 13.5px; }
        .proof-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
        .proof-pill { padding: 5px 12px; border-radius: 999px; background: #fff; border: 1px solid var(--stone); font-size: 12px; font-weight: 650; color: var(--plum); }

        .slides-stack { display: grid; gap: 14px; }
        .slide-card {
            display: grid; grid-template-columns: 120px 1fr; gap: 14px;
            padding: 12px; background: #fff; border: 1px solid var(--stone); border-radius: 16px;
            align-items: center;
        }
        .slide-img { width: 120px; height: 84px; border-radius: 11px; overflow: hidden; background: var(--parchment); }
        .slide-img img { width: 100%; height: 100%; object-fit: cover; }

        /* Stats Strip */
        .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
        .grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
        .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
        .card {
            background: #fff;
            border: 1px solid var(--stone);
            border-radius: 18px;
            padding: 20px;
        }
        .stat-big { font-family: 'Fraunces', Georgia, serif; font-size: 32px; font-weight: 600; color: var(--plum); line-height: 1.1; }
        .sec-head { max-width: 680px; margin-bottom: 32px; padding: 8px; }
        .sec-head h2 { font-size: clamp(26px, 3vw, 36px); line-height: 1.15; font-weight: 600; }
        .sec-head h2 span { color: var(--plum); }
        .sec-head p { margin-top: 10px; color: #544d69; font-size: 15px; }

        .card-img { width: 100%; height: 160px; border-radius: 12px; overflow: hidden; background: var(--parchment); margin-bottom: 14px; }
        .card-img img { width: 100%; height: 100%; object-fit: cover; }
        .tag { display: inline-block; padding: 3px 10px; border-radius: 999px; background: var(--plum-soft); color: var(--plum); font-size: 11.5px; font-weight: 700; margin-bottom: 8px; }

        /* Progress Bar for Admissions */
        .bar-bg { height: 8px; border-radius: 999px; background: var(--parchment); overflow: hidden; margin-top: 12px; }
        .bar-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--plum), var(--cerulean)); }

        /* Faculty Portraits */
        .faculty-card { position: relative; overflow: hidden; border-radius: 18px; background: var(--obsidian); color: #fff; min-height: 260px; display: flex; flex-direction: column; justify-content: flex-end; padding: 18px; }
        .faculty-card img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.55; }
        .faculty-card-body { position: relative; z-index: 2; }

        /* Footer */
        .footer-callout {
            display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px;
            padding: 28px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04);
            margin-bottom: 36px;
        }
        .footer-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 28px; padding-bottom: 28px; border-bottom: 1px solid rgba(255,255,255,0.1); }
        .footer-list { list-style: none; padding: 0; margin: 12px 0 0; display: grid; gap: 7px; font-size: 13.5px; color: #cbc4de; }

        @media (max-width: 860px) {
            .hero-grid, .grid-3, .grid-4, .grid-2, .footer-grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body class="show-outlines">
@php
    $editAttrs = static function (?\App\Models\ContentItem $item, string $group, ?string $customLabel = null): string {
        if (! $item) return '';
        $embedUrl = route('admin.content.edit', [$item->section, $item->id, 'embed' => 1]);
        $fullUrl = route('admin.content.edit', [$item->section, $item->id]);
        $label = $customLabel ?: $item->title;
        return sprintf(
            'data-edit-url="%s" data-full-url="%s" data-edit-group="%s" data-edit-label="%s"',
            e($embedUrl),
            e($fullUrl),
            e($group),
            e($label)
        );
    };
    $site = $siteSettings?->data ?? [];
    $hero = $heroSettings?->data ?? [];
    $about = $aboutSettings?->data ?? [];
    $footer = $footerSettings?->data ?? [];
    $loc = $locationSettings?->data ?? [];
@endphp

<div id="hover-pill"><span class="pill-tag">Edit</span><span id="hover-pill-text"></span></div>

<!-- NAVBAR -->
<header class="site-nav">
    <div class="container nav-inner">
        <div class="nav-brand" {!! $editAttrs($siteSettings, 'Navbar', 'Logo & College Brand') !!}>
            <span class="nav-crest">
                @if ($crestUrl = $resolveImage($site['crest'] ?? null))
                    <img src="{{ $crestUrl }}" alt="" onerror="this.style.display='none'">
                @else
                    BCN
                @endif
            </span>
            <div>
                <strong>{{ $site['name'] ?? 'British College of Nursing' }}</strong>
                <small>{{ $site['motto'] ?? 'We Dare To Care' }}</small>
            </div>
        </div>

        <nav class="nav-links">
            @foreach ($navItems as $navItem)
                <span class="nav-btn" {!! $editAttrs($navItem, 'Navbar Dropdown', $navItem->title) !!}>
                    {{ $navItem->data['label'] ?? $navItem->title }} ▾
                    @if (!$navItem->is_published)<span class="draft-tag">Draft</span>@endif
                </span>
            @endforeach
            @if ($navSettings)
                <span class="nav-btn" {!! $editAttrs($navSettings, 'Navbar', 'Direct Links & Buttons') !!}>
                    Direct Links ({{ count($navSettings->data['directLinks'] ?? []) }})
                </span>
            @endif
            <span class="nav-cta" {!! $editAttrs($siteSettings, 'Navbar', 'Intake & Apply Info') !!}>
                Apply Now
            </span>
        </nav>
    </div>
</header>

<!-- 01. HERO SECTION -->
<section class="hero-wrap">
    <div class="container">
        <div class="hero-grid">
            <div style="padding:10px" {!! $editAttrs($heroSettings, '01 · Hero Banner', 'Main Headline & Buttons') !!}>
                <span class="eyebrow">{{ $site['intake'] ?? 'Admissions Open' }}</span>
                <h1 class="hero-title">
                    {{ $hero['heading'] ?? 'Compassion Guided by' }}
                    <span>{{ $hero['highlightedHeading'] ?? 'Clinical Science.' }}</span>
                </h1>
                <p class="hero-desc">{{ $hero['description'] ?? '' }}</p>
                <div class="btn-row">
                    <span class="btn-primary">{{ $hero['applyLabel'] ?? 'Apply Now' }}</span>
                    <span class="btn-outline">{{ $hero['exploreLabel'] ?? 'Explore Programs' }}</span>
                </div>
                @if (!empty($hero['proofPoints']))
                    <div class="proof-row">
                        @foreach ($hero['proofPoints'] as $pt)
                            <span class="proof-pill">✓ {{ is_string($pt) ? $pt : '' }}</span>
                        @endforeach
                    </div>
                @endif
            </div>

            <div class="slides-stack">
                @foreach ($heroSlides as $slide)
                    <div class="slide-card" {!! $editAttrs($slide, '01 · Hero Slide', $slide->title) !!}>
                        <div class="slide-img">
                            @if ($img = $resolveImage($slide->data['image'] ?? null))
                                <img src="{{ $img }}" alt="" onerror="this.style.display='none'">
                            @endif
                        </div>
                        <div>
                            @if (!$slide->is_published)<span class="draft-tag">Draft</span>@endif
                            <h3 style="font-size:16px;font-weight:600">{{ $slide->data['title'] ?? $slide->title }}</h3>
                            <p style="font-size:13px;color:#5a536e;margin-top:4px">{{ $slide->data['description'] ?? '' }}</p>
                        </div>
                    </div>
                @endforeach
            </div>
        </div>

        <!-- 02. HERO STATISTICS -->
        @if ($heroStats->isNotEmpty())
            <div class="grid-3" style="margin-top:36px">
                @foreach ($heroStats as $stat)
                    <div class="card" {!! $editAttrs($stat, '02 · Hero Number', $stat->title) !!}>
                        <div class="stat-big">{{ $stat->data['value'] ?? '' }}</div>
                        <strong style="display:block;margin-top:6px;font-size:14.5px">
                            {{ $stat->data['label'] ?? $stat->title }}
                            @if (!$stat->is_published)<span class="draft-tag">Draft</span>@endif
                        </strong>
                        <p style="font-size:13px;color:#665f7a;margin-top:3px">{{ $stat->data['detail'] ?? '' }}</p>
                    </div>
                @endforeach
            </div>
        @endif
    </div>
</section>

<!-- 03. ACCREDITATIONS -->
<section class="section section-alt">
    <div class="container">
        <div class="sec-head" {!! $editAttrs($accreditationSettings, '03 · Accreditations', 'Accreditations Heading') !!}>
            <span class="eyebrow">{{ $accreditationSettings->data['eyebrow'] ?? 'Accreditations & Affiliations' }}</span>
            <h2>{{ $accreditationSettings->data['heading'] ?? 'Recognized Clinical Standards' }}</h2>
            @if (!empty($accreditationSettings->data['description']))
                <p>{{ $accreditationSettings->data['description'] }}</p>
            @endif
        </div>
        <div class="grid-3">
            @foreach ($accreditations as $acc)
                <div class="card" {!! $editAttrs($acc, '03 · Accreditation', $acc->title) !!}>
                    <span class="tag">{{ $acc->data['badge'] ?? ($acc->data['type'] ?? 'Approved') }}</span>
                    @if (!$acc->is_published)<span class="draft-tag">Draft</span>@endif
                    <h3 style="font-size:18px;font-weight:600">{{ $acc->data['name'] ?? $acc->title }}</h3>
                    <p style="font-size:13.5px;color:#5a536e;margin-top:6px">{{ $acc->data['role'] ?? '' }}</p>
                </div>
            @endforeach
        </div>
    </div>
</section>

<!-- 04-06. ABOUT SECTION -->
<section class="section">
    <div class="container">
        <div class="grid-2" style="align-items:center;margin-bottom:32px">
            <div style="padding:10px" {!! $editAttrs($aboutSettings, '04 · About Section', 'About Story & Quote') !!}>
                <span class="eyebrow">{{ $about['badge'] ?? 'About Us' }}</span>
                <h2 style="font-size:34px;line-height:1.15">
                    {{ $about['heading'] ?? 'Where quiet rigor meets' }}
                    <span style="color:var(--plum)">{{ $about['highlightedHeading'] ?? 'human care.' }}</span>
                </h2>
                <p style="margin-top:14px;color:#4f4863">{{ $about['description'] ?? '' }}</p>
                @if (!empty($about['quote']))
                    <blockquote style="margin:18px 0 0;padding:14px 18px;border-left:3px solid var(--plum);background:#fff;border-radius:0 12px 12px 0;font-style:italic">
                        “{{ $about['quote'] }}”
                        <div style="font-size:12px;font-style:normal;color:var(--plum);font-weight:700;margin-top:6px">{{ $about['quoteAttribution'] ?? '' }}</div>
                    </blockquote>
                @endif
            </div>
            <div class="card" {!! $editAttrs($aboutSettings, '04 · About Section', 'About Photos & Heritage') !!}>
                <div class="card-img" style="height:230px">
                    @if ($img = $resolveImage($about['mainImage'] ?? null))
                        <img src="{{ $img }}" alt="" onerror="this.style.display='none'">
                    @endif
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center">
                    <span class="tag" style="margin:0">{{ $about['heritageBadge'] ?? 'EST. 1922' }}</span>
                    <span style="font-size:13px;color:#5a536e">{{ $about['heritageText'] ?? '' }}</span>
                </div>
            </div>
        </div>

        @if ($aboutPrinciples->isNotEmpty())
            <div class="grid-3" style="margin-bottom:20px">
                @foreach ($aboutPrinciples as $p)
                    <div class="card" {!! $editAttrs($p, '05 · About Principle', $p->title) !!}>
                        <span class="tag">{{ $p->data['number'] ?? '' }}</span>
                        @if (!$p->is_published)<span class="draft-tag">Draft</span>@endif
                        <h3 style="font-size:18px">{{ $p->data['title'] ?? $p->title }}</h3>
                        <p style="font-size:13.5px;color:#5a536e;margin-top:6px">{{ $p->data['description'] ?? '' }}</p>
                    </div>
                @endforeach
            </div>
        @endif

        @if ($aboutBadges->isNotEmpty())
            <div class="grid-4">
                @foreach ($aboutBadges as $b)
                    <div class="card" {!! $editAttrs($b, '06 · About Highlight', $b->title) !!}>
                        <div class="stat-big" style="font-size:26px">{{ $b->data['value'] ?? '' }}</div>
                        <strong style="display:block;font-size:13.5px;margin-top:6px">{{ $b->data['label'] ?? $b->title }}</strong>
                        <p style="font-size:12.5px;color:#665f7a;margin-top:4px">{{ $b->data['detail'] ?? '' }}</p>
                    </div>
                @endforeach
            </div>
        @endif
    </div>
</section>

<!-- 07. OFFERED NURSING COURSES -->
<section class="section section-alt">
    <div class="container">
        <div class="sec-head" {!! $editAttrs($programSettings, '07 · Nursing Courses', 'Courses Section Heading') !!}>
            <span class="eyebrow">{{ $programSettings->data['eyebrow'] ?? 'Offered Nursing Courses' }}</span>
            <h2>{{ $programSettings->data['heading'] ?? 'Academic Programs' }}</h2>
            @if (!empty($programSettings->data['description']))
                <p>{{ $programSettings->data['description'] }}</p>
            @endif
        </div>
        <div class="grid-3">
            @foreach ($programs as $prog)
                <div class="card" {!! $editAttrs($prog, '07 · Nursing Course', $prog->title) !!}>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                        <span class="tag" style="margin:0">{{ $prog->data['code'] ?? 'Course' }}</span>
                        <span style="font-size:12px;color:#6b647e;font-weight:600">{{ $prog->data['duration'] ?? '' }}</span>
                    </div>
                    <h3 style="font-size:19px">
                        {{ $prog->data['name'] ?? $prog->title }}
                        @if (!$prog->is_published)<span class="draft-tag">Draft</span>@endif
                    </h3>
                    <p style="font-size:13.5px;color:#5a536e;margin-top:6px">{{ $prog->data['description'] ?? ($prog->data['subtitle'] ?? '') }}</p>
                    @if (!empty($prog->data['tuition']))
                        <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--stone);font-weight:700;color:var(--plum)">
                            {{ $prog->data['tuition'] }} <span style="font-weight:500;font-size:12.5px;color:#6b647e">{{ $prog->data['tuitionUnit'] ?? '' }}</span>
                        </div>
                    @endif
                </div>
            @endforeach
        </div>
    </div>
</section>

<!-- 08. CLINICAL PATHWAY -->
<section class="section">
    <div class="container">
        <div class="sec-head" {!! $editAttrs($clinicalSettings, '08 · Clinical Pathway', 'Clinical Pathway Heading') !!}>
            <span class="eyebrow">{{ $clinicalSettings->data['eyebrow'] ?? 'Clinical Pathway' }}</span>
            <h2>{{ $clinicalSettings->data['heading'] ?? 'From Classroom to Hospital Ward' }}</h2>
        </div>
        <div class="grid-3">
            @foreach ($clinicalSteps as $step)
                <div class="card" {!! $editAttrs($step, '08 · Clinical Step', $step->title) !!}>
                    <span class="tag">Step {{ $step->data['step'] ?? '' }} · {{ $step->data['phase'] ?? '' }}</span>
                    @if (!$step->is_published)<span class="draft-tag">Draft</span>@endif
                    <h3 style="font-size:18px">{{ $step->data['title'] ?? $step->title }}</h3>
                    <p style="font-size:13.5px;color:#5a536e;margin-top:6px">{{ $step->data['description'] ?? '' }}</p>
                </div>
            @endforeach
        </div>
    </div>
</section>

<!-- 09. ADMISSIONS & SEAT AVAILABILITY -->
<section class="section section-alt">
    <div class="container">
        <div class="sec-head" {!! $editAttrs($admissionSettings, '09 · Admissions & Seats', 'Admissions Section Heading') !!}>
            <span class="eyebrow">{{ $admissionSettings->data['eyebrow'] ?? 'Admissions' }}</span>
            <h2>{{ $admissionSettings->data['heading'] ?? 'Seat Availability' }}</h2>
        </div>
        <div class="grid-3">
            @foreach ($admissions as $adm)
                @php
                    $open = (int) ($adm->data['openSeats'] ?? 0);
                    $total = max(1, (int) ($adm->data['totalSeats'] ?? 100));
                    $pct = min(100, round(($open / $total) * 100));
                @endphp
                <div class="card" {!! $editAttrs($adm, '09 · Admissions Seats', $adm->title) !!}>
                    <span class="tag">{{ $adm->data['code'] ?? '' }}</span>
                    @if (!$adm->is_published)<span class="draft-tag">Draft</span>@endif
                    <h3 style="font-size:17px">{{ $adm->data['name'] ?? $adm->title }}</h3>
                    <p style="font-size:13.5px;color:#5a536e;margin-top:6px"><strong>{{ $open }}</strong> open seats of {{ $total }}</p>
                    <div class="bar-bg"><div class="bar-fill" style="width:{{ $pct }}%"></div></div>
                </div>
            @endforeach
        </div>
    </div>
</section>

<!-- 10. CAMPUS EVENTS -->
<section class="section">
    <div class="container">
        <div class="sec-head" {!! $editAttrs($eventSettings, '10 · Campus Events', 'Events Section Heading') !!}>
            <span class="eyebrow">{{ $eventSettings->data['eyebrow'] ?? 'Campus Events' }}</span>
            <h2>{{ $eventSettings->data['heading'] ?? 'Upcoming Gatherings & Ceremonies' }}</h2>
        </div>
        <div class="grid-3">
            @foreach ($events->take(6) as $ev)
                <div class="card" {!! $editAttrs($ev, '10 · Campus Event', $ev->title) !!}>
                    <div class="card-img">
                        @if ($img = $resolveImage($ev->data['image'] ?? null))
                            <img src="{{ $img }}" alt="" onerror="this.style.display='none'">
                        @endif
                    </div>
                    <span class="tag">{{ $ev->data['date'] ?? ($ev->data['category'] ?? 'Event') }}</span>
                    @if (!$ev->is_published)<span class="draft-tag">Draft</span>@endif
                    <h3 style="font-size:17.5px">{{ $ev->data['title'] ?? $ev->title }}</h3>
                    <p style="font-size:13px;color:#5a536e;margin-top:6px">{{ \Illuminate\Support\Str::limit($ev->data['summary'] ?? '', 110) }}</p>
                </div>
            @endforeach
        </div>
    </div>
</section>

<!-- 11. BCN CHRONICLE NEWS -->
<section class="section section-alt">
    <div class="container">
        <div class="sec-head" {!! $editAttrs($newsSettings, '11 · BCN Chronicle News', 'News Section Heading') !!}>
            <span class="eyebrow">{{ $newsSettings->data['eyebrow'] ?? 'The BCN Chronicle' }}</span>
            <h2>{{ $newsSettings->data['heading'] ?? 'Latest College News' }}</h2>
        </div>
        <div class="grid-3">
            @foreach ($newsArticles->take(6) as $article)
                <div class="card" {!! $editAttrs($article, '11 · News Article', $article->title) !!}>
                    <div class="card-img">
                        @if ($img = $resolveImage($article->data['image'] ?? null))
                            <img src="{{ $img }}" alt="" onerror="this.style.display='none'">
                        @endif
                    </div>
                    <span class="tag">{{ $article->data['category'] ?? 'News' }} · {{ $article->data['date'] ?? '' }}</span>
                    @if (!$article->is_published)<span class="draft-tag">Draft</span>@endif
                    <h3 style="font-size:17.5px">{{ $article->title }}</h3>
                    <p style="font-size:13px;color:#5a536e;margin-top:6px">{{ \Illuminate\Support\Str::limit($article->data['excerpt'] ?? '', 110) }}</p>
                </div>
            @endforeach
        </div>
    </div>
</section>

<!-- 12. FACULTY & STAFF -->
<section class="section">
    <div class="container">
        <div class="sec-head" {!! $editAttrs($facultySettings, '12 · Faculty & Staff', 'Faculty Section Heading') !!}>
            <span class="eyebrow">Faculty & Mentors</span>
            <h2>{{ $facultySettings->data['heading'] ?? 'Meet Our Faculty' }}</h2>
        </div>
        <div class="grid-4">
            @foreach ($facultyMembers as $member)
                <div class="faculty-card" {!! $editAttrs($member, '12 · Faculty Member', $member->title) !!}>
                    @if ($img = $resolveImage($member->data['image'] ?? null))
                        <img src="{{ $img }}" alt="" onerror="this.style.display='none'">
                    @endif
                    <div class="faculty-card-body">
                        @if (!$member->is_published)<span class="draft-tag" style="margin:0 0 6px 0">Draft</span>@endif
                        <h3 style="font-size:18px;color:#fff">{{ $member->title }}</h3>
                        <p style="font-size:12.5px;color:#d8d0ea;margin-top:3px">{{ $member->data['role'] ?? '' }}</p>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>

<!-- 13. CAMPUS MAP & LANDMARKS -->
<section class="section section-alt">
    <div class="container">
        <div class="sec-head" {!! $editAttrs($locationSettings, '13 · Campus & Map', 'Campus Location Details') !!}>
            <span class="eyebrow">{{ $loc['eyebrow'] ?? 'Campus Location' }}</span>
            <h2>{{ $loc['heading'] ?? 'Visit Our Campus' }} <span>{{ $loc['highlightedHeading'] ?? '' }}</span></h2>
            <p>{{ $loc['description'] ?? ($site['address'] ?? '') }}</p>
        </div>
        <div class="grid-3">
            @foreach ($landmarks as $lm)
                <div class="card" {!! $editAttrs($lm, '13 · Campus Landmark', $lm->title) !!}>
                    <span class="tag">{{ $lm->data['distance'] ?? 'Nearby' }}</span>
                    @if (!$lm->is_published)<span class="draft-tag">Draft</span>@endif
                    <h3 style="font-size:17.5px">{{ $lm->data['name'] ?? $lm->title }}</h3>
                    <p style="font-size:13px;color:#5a536e;margin-top:6px">{{ $lm->data['detail'] ?? '' }}</p>
                </div>
            @endforeach
        </div>
    </div>
</section>

<!-- FOOTER -->
<footer class="section section-dark">
    <div class="container">
        <div class="footer-callout" {!! $editAttrs($footerSettings, 'Footer', 'Footer Callout Banner & Buttons') !!}>
            <div>
                <div style="font-size:11.5px;letter-spacing:0.15em;text-transform:uppercase;color:#6BC3F5">{{ $footer['admissionsLabel'] ?? 'Admissions Desk' }}</div>
                <h2 style="font-size:26px;color:#fff;margin-top:6px">{{ $footer['headline'] ?? 'Ready to step into clinical excellence?' }}</h2>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
                <span class="btn-primary">{{ $footer['primaryAction'] ?? 'WhatsApp Admissions' }}</span>
                <span class="btn-outline" style="color:#fff;border-color:rgba(255,255,255,0.28)">{{ $footer['secondaryAction'] ?? 'Visit Open House' }}</span>
            </div>
        </div>

        <div class="footer-grid">
            <div style="padding:8px" {!! $editAttrs($siteSettings, 'Footer', 'Footer Logo & Contact Details') !!}>
                <strong style="font-family:Fraunces,Georgia,serif;font-size:20px;display:block">{{ $site['name'] ?? 'British College of Nursing' }}</strong>
                <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#6BC3F5;margin-top:4px">{{ $site['motto'] ?? '' }}</div>
                <p style="font-size:13px;color:#bfb8d3;margin-top:12px">{{ $site['address'] ?? '' }}</p>
                <p style="font-size:13px;color:#bfb8d3;margin-top:4px">{{ $site['phone'] ?? '' }} · {{ $site['email'] ?? '' }}</p>
            </div>

            <div style="padding:8px" {!! $editAttrs($footerSettings, 'Footer', 'Academic Links Column') !!}>
                <strong style="font-size:14px">{{ $footer['academicHeading'] ?? 'Academic Tracks' }}</strong>
                <ul class="footer-list">
                    @foreach ($footer['academicLinks'] ?? [] as $link)
                        <li>{{ $link['label'] ?? '' }}</li>
                    @endforeach
                </ul>
            </div>

            <div style="padding:8px" {!! $editAttrs($footerSettings, 'Footer', 'College Links Column') !!}>
                <strong style="font-size:14px">{{ $footer['collegeHeading'] ?? 'College' }}</strong>
                <ul class="footer-list">
                    @foreach ($footer['collegeLinks'] ?? [] as $link)
                        <li>{{ $link['label'] ?? '' }}</li>
                    @endforeach
                </ul>
            </div>

            <div style="padding:8px" {!! $editAttrs($footerSettings, 'Footer', 'Approval Badge & Bottom Links') !!}>
                <strong style="font-size:14px">{{ $footer['campusHeading'] ?? 'Admissions & Campus' }}</strong>
                <p style="font-size:13px;color:#6BC3F5;margin-top:10px">{{ $footer['approvalBadge'] ?? '' }}</p>
                <ul class="footer-list">
                    @foreach ($footer['bottomLinks'] ?? [] as $link)
                        <li>{{ $link['label'] ?? '' }}</li>
                    @endforeach
                </ul>
            </div>
        </div>
    </div>
</footer>

<script>
    (() => {
        const pill = document.getElementById('hover-pill');
        const pillText = document.getElementById('hover-pill-text');
        let hoveredEl = null;
        let selectedEl = null;

        const clearHover = () => {
            if (hoveredEl) hoveredEl.classList.remove('is-hovered');
            hoveredEl = null;
            pill.classList.remove('visible');
        };

        document.addEventListener('mousemove', (e) => {
            const target = e.target.closest('[data-edit-url]');
            if (!target) {
                clearHover();
                return;
            }
            if (hoveredEl !== target) {
                if (hoveredEl) hoveredEl.classList.remove('is-hovered');
                hoveredEl = target;
                hoveredEl.classList.add('is-hovered');
                pillText.textContent = `${target.dataset.editGroup} — ${target.dataset.editLabel}`;
            }
            pill.classList.add('visible');
            const x = Math.min(window.innerWidth - pill.offsetWidth - 12, Math.max(12, e.clientX + 14));
            const y = Math.max(12, e.clientY - 38);
            pill.style.left = x + 'px';
            pill.style.top = y + 'px';
        });

        document.addEventListener('mouseleave', clearHover);

        document.addEventListener('click', (e) => {
            const target = e.target.closest('[data-edit-url]');
            if (!target) return;
            e.preventDefault();
            e.stopPropagation();

            if (selectedEl) selectedEl.classList.remove('is-selected');
            selectedEl = target;
            selectedEl.classList.add('is-selected');

            if (window.parent && window.parent !== window) {
                window.parent.postMessage({
                    type: 'bcn-preview-select',
                    url: target.dataset.editUrl,
                    fullUrl: target.dataset.fullUrl,
                    group: target.dataset.editGroup,
                    label: target.dataset.editLabel,
                }, window.location.origin);
            }
        }, true);

        window.addEventListener('message', (e) => {
            if (e.origin !== window.location.origin || !e.data) return;
            if (e.data.type === 'bcn-preview-outlines') {
                document.body.classList.toggle('show-outlines', Boolean(e.data.enabled));
            }
        });
    })();
</script>
</body>
</html>
