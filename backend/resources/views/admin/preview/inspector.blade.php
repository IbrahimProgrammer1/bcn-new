<style id="bcn-admin-preview-style">
    /* Ensure Framer Motion SSR-rendered elements are always visible in static preview */
    [style*="opacity:0"],
    [style*="opacity: 0"] {
        opacity: 1 !important;
        transform: none !important;
    }

    /* Admin click-to-edit visual outlines */
    [data-bcn-edit] {
        cursor: pointer !important;
        transition: outline-color 0.14s ease, box-shadow 0.14s ease !important;
        outline: 2px dashed transparent;
        outline-offset: 2px;
    }

    body.bcn-show-outlines [data-bcn-edit] {
        outline-color: rgba(91, 51, 145, 0.25);
    }

    [data-bcn-edit].bcn-hovered {
        outline: 2px solid #5B3391 !important;
        outline-offset: 2px !important;
        box-shadow: 0 0 0 5px rgba(91, 51, 145, 0.16) !important;
        position: relative;
        z-index: 45;
    }

    [data-bcn-edit].bcn-selected {
        outline: 2.5px solid #1D82C6 !important;
        outline-offset: 2px !important;
        box-shadow: 0 0 0 6px rgba(29, 130, 198, 0.22) !important;
        position: relative;
        z-index: 46;
    }

    #bcn-hover-pill {
        position: fixed;
        z-index: 2147483647;
        pointer-events: none;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 6px 12px;
        border-radius: 999px;
        background: #151126;
        color: #ffffff;
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        font-size: 12px;
        font-weight: 600;
        line-height: 1.2;
        box-shadow: 0 10px 28px rgba(21, 17, 38, 0.34);
        white-space: nowrap;
        opacity: 0;
        transition: opacity 0.1s ease;
    }

    #bcn-hover-pill.visible {
        opacity: 1;
    }

    #bcn-hover-pill .bcn-pill-tag {
        padding: 2px 7px;
        border-radius: 999px;
        background: #5B3391;
        color: #fff;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.05em;
        text-transform: uppercase;
    }
</style>

<div id="bcn-hover-pill" aria-hidden="true">
    <span class="bcn-pill-tag">Edit</span>
    <span id="bcn-hover-pill-text"></span>
</div>

<script id="bcn-admin-preview-script">
    (() => {
        const catalog = @json($catalog);
        const bySection = catalog.bySection || {};
        const settingsBySection = catalog.settingsBySection || {};
        const sectionLabels = catalog.sectionLabels || {};

        document.body.classList.add('bcn-show-outlines');

        const norm = (str) => String(str || '').replace(/\s+/g, ' ').trim().toLowerCase();

        const tagElement = (el, record, overrideGroup) => {
            if (!el || !record) return;
            el.setAttribute('data-bcn-edit', '1');
            el.dataset.bcnEmbedUrl = record.embedUrl;
            el.dataset.bcnFullUrl = record.fullUrl;
            el.dataset.bcnGroup = overrideGroup || sectionLabels[record.section] || record.section;
            el.dataset.bcnLabel = record.title;
        };

        // 1. Identify top-level website landmarks (exact match to real Next.js layout)
        const header = document.querySelector('header');
        const footer = document.querySelector('footer#footer') || document.querySelector('body > div > footer, footer:last-of-type');
        const mainSections = [...document.querySelectorAll('main > section, body section')].filter((sec) => {
            return !sec.closest('header') && !sec.closest('footer') && !sec.parentElement?.closest('section');
        });

        const sectionOrder = [
            'hero',
            'accreditations',
            'about',
            'programs',
            'clinical_pathway',
            'admissions',
            'events',
            'news',
            'faculty',
            'location',
        ];

        const idToSection = {
            hero: 'hero',
            accreditation: 'accreditations',
            accreditations: 'accreditations',
            about: 'about',
            courses: 'programs',
            programs: 'programs',
            clinical: 'clinical_pathway',
            'clinical-pathway': 'clinical_pathway',
            admissions: 'admissions',
            events: 'events',
            news: 'news',
            faculty: 'faculty',
            location: 'location',
            campus: 'location',
        };

        // Helper: find best matching card/child inside a root container for a ContentItem
        const bindItemsInside = (root, sectionKey, selector) => {
            const items = bySection[sectionKey] || [];
            if (!root || items.length === 0) return;

            const candidates = [...root.querySelectorAll(selector)].filter((el) => {
                if (el.hasAttribute('data-bcn-edit') || el.closest('.hidden')) return false;
                const text = norm(el.innerText);
                return text.length > 0 && text.length < 1800;
            });

            items.forEach((item) => {
                const needles = (item.needles || []).map(norm).filter((n) => n.length >= 2);
                if (needles.length === 0) return;

                let bestEl = null;
                let bestScore = 0;

                candidates.forEach((el) => {
                    if (el.hasAttribute('data-bcn-edit')) return;
                    const text = norm(el.innerText);
                    let score = 0;
                    for (const n of needles) {
                        if (text.includes(n)) {
                            score += n.length;
                        }
                    }
                    // Prefer the tightest matching card (avoid huge wrapper divs)
                    if (score > 0) {
                        const density = score / Math.max(text.length, 20);
                        const finalScore = score + density * 100;
                        if (finalScore > bestScore) {
                            bestScore = finalScore;
                            bestEl = el;
                        }
                    }
                });

                if (bestEl) {
                    tagElement(bestEl, item);
                }
            });
        };

        // 2. Bind Navbar elements
        if (header) {
            if (settingsBySection.navigation) {
                tagElement(header, settingsBySection.navigation, 'Navbar');
            }
            const brandLink = header.querySelector('a:first-of-type');
            if (brandLink && settingsBySection.site) {
                tagElement(brandLink, settingsBySection.site, 'Navbar · Logo & Brand');
            }
            bindItemsInside(header, 'navigation', 'button, a');
        }

        // 3. Bind Homepage / Page sections
        const pathname = window.location.pathname;
        const pageParam = new URLSearchParams(window.location.search).get('page') || '/';

        if (pageParam === '/' || pageParam === '') {
            mainSections.forEach((sec, idx) => {
                const secId = norm(sec.id);
                const key = idToSection[secId] || sectionOrder[idx] || null;
                if (!key) return;

                // Tag section container with its settings item as fallback
                if (settingsBySection[key]) {
                    tagElement(sec, settingsBySection[key]);
                } else if ((bySection[key] || [])[0]) {
                    tagElement(sec, bySection[key][0]);
                }

                // Bind individual elements inside each section
                if (key === 'hero') {
                    bindItemsInside(sec, 'hero_statistics', 'div, article, li');
                    bindItemsInside(sec, 'hero', 'article, div[class*="rounded"]');
                } else if (key === 'about') {
                    bindItemsInside(sec, 'about_principles', 'div[class*="rounded"], article, li');
                    bindItemsInside(sec, 'about_badges', 'div[class*="rounded"], article, li');
                } else {
                    bindItemsInside(sec, key, 'article, a[class*="rounded"], div[class*="rounded-2xl"], div[class*="rounded-3xl"], div[class*="rounded-xl"], button');
                }
            });
        } else if (pageParam.startsWith('/events')) {
            mainSections.forEach((sec) => {
                if (settingsBySection.events) tagElement(sec, settingsBySection.events);
                bindItemsInside(sec, 'events', 'article, a[class*="rounded"], div[class*="rounded-2xl"], div[class*="rounded-3xl"]');
            });
        } else if (pageParam.startsWith('/news')) {
            mainSections.forEach((sec) => {
                if (settingsBySection.news) tagElement(sec, settingsBySection.news);
                bindItemsInside(sec, 'news', 'article, a[class*="rounded"], div[class*="rounded-2xl"], div[class*="rounded-3xl"]');
            });
        } else if (pageParam.startsWith('/admissions/eligibility')) {
            mainSections.forEach((sec) => {
                if (settingsBySection.eligibility) tagElement(sec, settingsBySection.eligibility);
                bindItemsInside(sec, 'eligibility', 'article, a[class*="rounded"], div[class*="rounded-2xl"], div[class*="rounded-3xl"]');
            });
        }

        // 4. Bind Footer elements
        if (footer) {
            if (settingsBySection.footer) {
                tagElement(footer, settingsBySection.footer, 'Footer');
            }
            const footerBrand = footer.querySelector('a:first-of-type');
            if (footerBrand && settingsBySection.site) {
                tagElement(footerBrand.closest('div') || footerBrand, settingsBySection.site, 'Footer · Logo & Contact');
            }
        }

        // 5. Hover highlight + click-to-edit messaging
        const pill = document.getElementById('bcn-hover-pill');
        const pillText = document.getElementById('bcn-hover-pill-text');
        let hoveredEl = null;
        let selectedEl = null;

        const clearHover = () => {
            if (hoveredEl) hoveredEl.classList.remove('bcn-hovered');
            hoveredEl = null;
            pill.classList.remove('visible');
        };

        document.addEventListener('mousemove', (e) => {
            const target = e.target.closest('[data-bcn-edit]');
            if (!target) {
                clearHover();
                return;
            }
            if (hoveredEl !== target) {
                if (hoveredEl) hoveredEl.classList.remove('bcn-hovered');
                hoveredEl = target;
                hoveredEl.classList.add('bcn-hovered');
                pillText.textContent = `${target.dataset.bcnGroup} — ${target.dataset.bcnLabel}`;
            }
            pill.classList.add('visible');
            const x = Math.min(window.innerWidth - pill.offsetWidth - 12, Math.max(12, e.clientX + 14));
            const y = Math.max(12, e.clientY - 38);
            pill.style.left = x + 'px';
            pill.style.top = y + 'px';
        });

        document.addEventListener('mouseleave', clearHover);

        // Intercept all clicks so links/buttons open the admin editor instead of navigating away
        document.addEventListener('click', (e) => {
            const target = e.target.closest('[data-bcn-edit]');
            if (!target) return;

            e.preventDefault();
            e.stopPropagation();

            if (selectedEl) selectedEl.classList.remove('bcn-selected');
            selectedEl = target;
            selectedEl.classList.add('bcn-selected');

            if (window.parent && window.parent !== window) {
                window.parent.postMessage({
                    type: 'bcn-preview-select',
                    url: target.dataset.bcnEmbedUrl,
                    fullUrl: target.dataset.bcnFullUrl,
                    group: target.dataset.bcnGroup,
                    label: target.dataset.bcnLabel,
                }, window.location.origin);
            }
        }, true);

        window.addEventListener('message', (e) => {
            if (e.origin !== window.location.origin || !e.data) return;
            if (e.data.type === 'bcn-preview-outlines') {
                document.body.classList.toggle('bcn-show-outlines', Boolean(e.data.enabled));
            }
        });
    })();
</script>
