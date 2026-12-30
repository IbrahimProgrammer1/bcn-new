<?php

namespace Tests\Feature;

use App\Models\ContentItem;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AdminContentTest extends TestCase
{
    use RefreshDatabase;

    public function test_content_admin_requires_an_authenticated_administrator(): void
    {
        $this->get(route('admin.dashboard'))
            ->assertRedirect(route('admin.login'));

        $this->actingAs(User::factory()->create(['is_admin' => false]))
            ->get(route('admin.dashboard'))
            ->assertForbidden();
    }

    public function test_admin_dashboard_loads_original_site_content_the_first_time(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)
            ->get(route('admin.dashboard'))
            ->assertOk()
            ->assertSee('Load missing site content');

        $this->assertDatabaseHas('content_items', [
            'section' => 'programs',
            'slug' => 'gbsn',
        ]);
        $this->assertDatabaseMissing('content_items', [
            'section' => 'faculty',
            'slug' => 'faculty-placeholder',
        ]);

        $programs = ContentItem::query()
            ->where('section', 'programs')
            ->where('slug', '!=', 'settings')
            ->get();
        $this->assertCount(5, $programs);
        foreach ($programs as $program) {
            $this->assertSame('Admission Fee', $program->data['tuitionUnit'] ?? null);
        }

        $siteInfo = ContentItem::query()->where('section', 'site')->where('slug', 'settings')->firstOrFail();
        $this->assertSame('britishcon3@gmail.com', $siteInfo->data['email']);
        $this->assertSame('+92-333-2112575', $siteInfo->data['phone']);
    }

    public function test_administrator_can_import_missing_site_defaults_without_overwriting_edits(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        ContentItem::query()->create([
            'section' => 'programs',
            'slug' => 'gbsn',
            'title' => 'Edited program title',
            'data' => ['name' => 'Admin-edited program name'],
            'is_published' => true,
            'sort_order' => 1,
        ]);

        $this->actingAs($admin)
            ->post(route('admin.content.import'))
            ->assertRedirect(route('admin.dashboard'))
            ->assertSessionHas('status');

        $this->assertDatabaseHas('content_items', [
            'section' => 'programs',
            'slug' => 'gbsn',
            'title' => 'Edited program title',
        ]);
        $this->assertDatabaseHas('content_items', [
            'section' => 'events',
        ]);
        $this->assertDatabaseHas('content_items', [
            'section' => 'programs',
            'slug' => 'collection-state',
        ]);
        $this->assertGreaterThan(1, ContentItem::query()->count());

        $this->getJson(route('api.content.index'))
            ->assertOk()
            ->assertJsonMissing(['slug' => 'collection-state'])
            ->assertJsonPath('data.programs.0.slug', 'gbsn');
    }

    public function test_imported_site_keeps_a_deleted_collection_empty_on_the_public_api(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin)->get(route('admin.dashboard'))->assertOk();

        ContentItem::query()->where('section', 'programs')->delete();

        $this->getJson(route('api.content.index'))
            ->assertOk()
            ->assertJsonPath('data.programs', [])
            ->assertJsonPath('meta.managed_sections', array_keys(config('content.sections')));
    }

    public function test_content_import_requires_an_administrator(): void
    {
        $this->post(route('admin.content.import'))
            ->assertRedirect(route('admin.login'));
    }

    public function test_section_settings_cannot_be_deleted_and_must_be_edited(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $settings = ContentItem::query()->create([
            'section' => 'hero',
            'slug' => 'settings',
            'title' => 'Hero settings',
            'data' => ['heading' => 'A heading'],
            'is_published' => true,
            'sort_order' => 0,
        ]);

        $this->actingAs($admin)
            ->delete(route('admin.content.destroy', ['section' => 'hero', 'item' => $settings->id]))
            ->assertForbidden();

        $this->assertDatabaseHas('content_items', ['id' => $settings->id]);
    }

    public function test_administrator_can_create_publish_rename_and_delete_custom_video_pages(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin);

        $this->get(route('admin.content.create', 'custom_pages'))
            ->assertOk()
            ->assertSee('Page address')
            ->assertSee('Page type');

        $this->post(route('admin.content.store', 'custom_pages'), [
            'slug' => 'skills-lab-videos',
            'title' => 'Skills Lab Videos',
            'content_json' => json_encode([
                'pageType' => 'video',
                'showInDirectory' => true,
                'showInNavigation' => true,
                'blocks' => [
                    ['type' => 'video', 'heading' => 'Injection skills', 'videoUrl' => 'https://youtu.be/abc123xyz00'],
                ],
            ], JSON_THROW_ON_ERROR),
            'is_published' => '1',
            'sort_order' => '1',
        ])->assertRedirect(route('admin.content.index', 'custom_pages'));

        $page = ContentItem::query()
            ->where('section', 'custom_pages')
            ->where('slug', 'skills-lab-videos')
            ->firstOrFail();

        $this->getJson(route('api.content.index'))
            ->assertOk()
            ->assertJsonPath('data.custom_pages.0.slug', 'skills-lab-videos')
            ->assertJsonPath('data.custom_pages.0.content.pageType', 'video')
            ->assertJsonPath('data.custom_pages.0.content.showInNavigation', true)
            ->assertJsonPath('data.custom_pages.0.content.blocks.0.videoUrl', 'https://youtu.be/abc123xyz00');

        $this->put(route('admin.content.update', ['section' => 'custom_pages', 'item' => $page->id]), [
            'slug' => 'nursing-skills-videos',
            'title' => 'Nursing Skills Videos',
            'content_json' => json_encode([
                'pageType' => 'video',
                'showInDirectory' => true,
                'showInNavigation' => false,
                'blocks' => [],
            ], JSON_THROW_ON_ERROR),
            'is_published' => '1',
            'sort_order' => '1',
        ])->assertRedirect(route('admin.content.index', 'custom_pages'));

        $this->assertDatabaseHas('content_items', [
            'id' => $page->id,
            'slug' => 'nursing-skills-videos',
            'title' => 'Nursing Skills Videos',
        ]);
        $this->assertDatabaseMissing('content_items', [
            'section' => 'custom_pages',
            'slug' => 'skills-lab-videos',
        ]);

        $this->delete(route('admin.content.destroy', ['section' => 'custom_pages', 'item' => $page->id]))
            ->assertRedirect(route('admin.content.index', 'custom_pages'));

        $this->assertDatabaseMissing('content_items', ['id' => $page->id]);
        $this->getJson(route('api.content.index'))
            ->assertOk()
            ->assertJsonPath('data.custom_pages', []);
    }

    public function test_courses_navigation_editor_renders_inline_course_name_and_url_fields(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $menu = ContentItem::query()->create([
            'section' => 'navigation',
            'slug' => 'courses',
            'title' => 'Courses',
            'data' => [
                'key' => 'courses',
                'label' => 'Courses',
                'groups' => [
                    [
                        'title' => 'Short Courses',
                        'href' => '/#courses',
                        'items' => [],
                        'sections' => [
                            [
                                'title' => 'One Year Technician Certification',
                                'items' => [
                                    ['label' => 'Lab Technician'],
                                ],
                            ],
                        ],
                    ],
                ],
            ],
            'is_published' => true,
            'sort_order' => 0,
        ]);

        $this->actingAs($admin)
            ->get(route('admin.content.edit', ['section' => 'navigation', 'item' => $menu->id]))
            ->assertOk()
            ->assertSee('Edit course name')
            ->assertSee('Course name')
            ->assertSee('Page URL')
            ->assertDontSee('Short-course page links')
            ->assertDontSee('Short Courses menu URL')
            ->assertSee('/#courses');

        $this->put(route('admin.content.update', ['section' => 'navigation', 'item' => $menu->id]), [
            'slug' => 'courses',
            'title' => 'Courses',
            'content_json' => json_encode([
                'key' => 'courses',
                'label' => 'Courses',
                'groups' => [
                    [
                        'key' => 'shortCourses',
                        'title' => 'Short Courses & Certificates',
                        'href' => '/short-courses',
                        'items' => [],
                        'sections' => [
                            [
                                'title' => 'One Year Technician Certification',
                                'items' => [
                                    [
                                        'label' => 'Laboratory Technician',
                                        'href' => '/pages/laboratory-technician',
                                    ],
                                ],
                            ],
                        ],
                    ],
                ],
            ], JSON_THROW_ON_ERROR),
            'is_published' => '1',
            'sort_order' => '0',
        ])->assertRedirect(route('admin.content.index', 'navigation'));

        $this->getJson(route('api.content.index'))
            ->assertOk()
            ->assertJsonPath('data.navigation.0.content.groups.0.title', 'Short Courses & Certificates')
            ->assertJsonPath('data.navigation.0.content.groups.0.href', '/short-courses')
            ->assertJsonPath('data.navigation.0.content.groups.0.sections.0.items.0.label', 'Laboratory Technician')
            ->assertJsonPath('data.navigation.0.content.groups.0.sections.0.items.0.href', '/pages/laboratory-technician');
    }

    public function test_administrator_can_create_update_publish_and_delete_content(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin);

        $this->post(route('admin.content.store', 'hero'), [
            'slug' => 'intake-banner',
            'title' => 'Intake banner',
            'content_json' => '{"badge":"Fall intake","buttons":[{"label":"Apply"}]}',
            'is_published' => '1',
            'sort_order' => '0',
        ])->assertRedirect(route('admin.content.index', 'hero'));

        $item = ContentItem::query()->firstOrFail();
        $this->assertDatabaseHas('content_items', [
            'id' => $item->id,
            'section' => 'hero',
            'is_published' => true,
        ]);

        $this->put(route('admin.content.update', ['section' => 'hero', 'item' => $item->id]), [
            'slug' => 'intake-banner',
            'title' => 'Updated intake banner',
            'content_json' => '{"badge":"Spring intake","image":"media/hero.webp"}',
            'is_published' => '1',
            'sort_order' => '2',
        ])->assertRedirect(route('admin.content.index', 'hero'));

        $this->getJson(route('api.content.section', 'hero'))
            ->assertOk()
            ->assertJsonPath('data.0.title', 'Updated intake banner')
            ->assertJsonPath('data.0.content.badge', 'Spring intake');

        $this->delete(route('admin.content.destroy', ['section' => 'hero', 'item' => $item->id]))
            ->assertRedirect(route('admin.content.index', 'hero'));

        $this->assertDatabaseMissing('content_items', ['id' => $item->id]);
        $this->getJson(route('api.content.index'))
            ->assertOk()
            ->assertJsonPath('data.hero', []);
    }

    public function test_administrator_can_publish_and_unpublish_homepage_popup_images(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin)
            ->get(route('admin.content.create', 'homepage_popup'))
            ->assertOk()
            ->assertSee('New Homepage Popup');

        $this->post(route('admin.content.store', 'homepage_popup'), [
            'slug' => 'admissions-poster',
            'title' => 'Admissions Poster',
            'content_json' => json_encode([
                'image' => 'media/admissions-poster.webp',
                'headline' => 'Admissions are open',
            ], JSON_THROW_ON_ERROR),
            'is_published' => '1',
            'sort_order' => '0',
        ])->assertRedirect(route('admin.content.index', 'homepage_popup'));

        $popup = ContentItem::query()
            ->where('section', 'homepage_popup')
            ->where('slug', 'admissions-poster')
            ->firstOrFail();

        $this->getJson(route('api.content.index'))
            ->assertOk()
            ->assertJsonPath('data.homepage_popup.0.content.image', 'media/admissions-poster.webp')
            ->assertJsonPath('data.homepage_popup.0.content.headline', 'Admissions are open');

        $this->put(route('admin.content.update', ['section' => 'homepage_popup', 'item' => $popup->id]), [
            'slug' => 'admissions-poster',
            'title' => 'Admissions Poster',
            'content_json' => json_encode(['image' => 'media/admissions-poster.webp'], JSON_THROW_ON_ERROR),
            'is_published' => '0',
            'sort_order' => '0',
        ])->assertRedirect(route('admin.content.index', 'homepage_popup'));

        $this->getJson(route('api.content.index'))
            ->assertOk()
            ->assertJsonPath('data.homepage_popup', []);
    }

    public function test_program_editor_offers_admission_semester_and_monthly_fee_types(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $program = ContentItem::query()->create([
            'section' => 'programs',
            'slug' => 'gbsn',
            'title' => 'Bachelor of Science in Nursing',
            'data' => ['name' => 'Bachelor of Science in Nursing', 'tuitionUnit' => 'Admission Fee'],
            'is_published' => true,
            'sort_order' => 0,
        ]);

        $this->actingAs($admin)
            ->get(route('admin.content.edit', ['section' => 'programs', 'item' => $program->id]))
            ->assertOk()
            ->assertSee('Fee Type')
            ->assertSee('Admission Fee')
            ->assertSee('Semester Fee')
            ->assertSee('Monthly Fee');
    }

    public function test_public_api_does_not_return_unpublished_items(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        ContentItem::query()->create([
            'section' => 'events',
            'slug' => 'draft-event',
            'title' => 'Draft event',
            'data' => ['venue' => 'Campus'],
            'is_published' => false,
            'sort_order' => 0,
            'created_by' => $admin->id,
        ]);

        $this->getJson(route('api.content.index'))
            ->assertOk()
            ->assertJsonMissing(['title' => 'Draft event'])
            ->assertJsonPath('data.events', []);
    }

    public function test_public_api_uses_admin_display_titles_for_faculty_names_and_news_headlines(): void
    {
        ContentItem::query()->create([
            'section' => 'faculty',
            'slug' => 'faculty-profile',
            'title' => 'Updated faculty name',
            'data' => ['name' => 'Old faculty name', 'role' => 'Dean'],
            'is_published' => true,
            'sort_order' => 0,
        ]);
        ContentItem::query()->create([
            'section' => 'news',
            'slug' => 'news-story',
            'title' => 'Updated news headline',
            'data' => ['title' => 'Old news headline', 'excerpt' => 'Updated story details'],
            'is_published' => true,
            'sort_order' => 0,
        ]);

        $this->getJson(route('api.content.index'))
            ->assertOk()
            ->assertJsonPath('data.faculty.0.content.name', 'Updated faculty name')
            ->assertJsonPath('data.news.0.content.title', 'Updated news headline')
            ->assertJsonPath('data.news.0.content.excerpt', 'Updated story details');
    }

    public function test_faculty_and_news_display_fields_stay_synchronized_when_admin_edits_either_field(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin);
        $faculty = ContentItem::query()->create([
            'section' => 'faculty',
            'slug' => 'faculty-profile',
            'title' => 'Original faculty name',
            'data' => ['name' => 'Original faculty name', 'role' => 'Dean'],
            'is_published' => true,
            'sort_order' => 0,
        ]);
        $news = ContentItem::query()->create([
            'section' => 'news',
            'slug' => 'news-story',
            'title' => 'Original news headline',
            'data' => ['title' => 'Original news headline', 'excerpt' => 'Original details'],
            'is_published' => true,
            'sort_order' => 0,
        ]);

        $this->put(route('admin.content.update', ['section' => 'faculty', 'item' => $faculty->id]), [
            'slug' => 'faculty-profile',
            'title' => 'Edited faculty name',
            'content_json' => json_encode(['name' => 'Original faculty name', 'role' => 'Dean'], JSON_THROW_ON_ERROR),
            'is_published' => '1',
            'sort_order' => '0',
        ])->assertRedirect(route('admin.content.index', 'faculty'));

        $this->put(route('admin.content.update', ['section' => 'news', 'item' => $news->id]), [
            'slug' => 'news-story',
            'title' => 'Original news headline',
            'content_json' => json_encode(['title' => 'Edited news headline', 'excerpt' => 'Edited details'], JSON_THROW_ON_ERROR),
            'is_published' => '1',
            'sort_order' => '0',
        ])->assertRedirect(route('admin.content.index', 'news'));

        $this->assertSame('Edited faculty name', $faculty->fresh()->data['name']);
        $this->assertSame('Edited news headline', $news->fresh()->title);
        $this->assertSame('Edited news headline', $news->fresh()->data['title']);

        $this->getJson(route('api.content.index'))
            ->assertOk()
            ->assertJsonPath('data.faculty.0.content.name', 'Edited faculty name')
            ->assertJsonPath('data.news.0.content.title', 'Edited news headline')
            ->assertJsonPath('data.news.0.content.excerpt', 'Edited details');
    }

    public function test_admin_login_authenticates_only_admin_accounts(): void
    {
        $admin = User::factory()->create([
            'email' => 'editor@example.test',
            'password' => 'a-strong-test-password',
            'is_admin' => true,
        ]);

        $this->post(route('admin.login.store'), [
            'email' => $admin->email,
            'password' => 'a-strong-test-password',
        ])->assertRedirect(route('admin.dashboard'));

        $this->assertAuthenticatedAs($admin);
    }

    public function test_all_admin_pages_render_cleanly(): void
    {
        $this->get(route('admin.login'))->assertOk()->assertSee('Welcome back');

        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin);

        $this->get(route('admin.dashboard'))
            ->assertOk()
            ->assertSee('Website Structure')
            ->assertSee('Navbar')
            ->assertSee('Homepage')
            ->assertSee('Footer');
        $this->get(route('admin.content.index', 'hero'))
            ->assertOk()
            ->assertSee('Section Heading &amp; Text', false)
            ->assertSee('Hero Numbers')
            ->assertSee('Edit Heading & Text');
        $this->get(route('admin.content.index', 'about'))
            ->assertOk()
            ->assertSee('Core Principles')
            ->assertSee('Highlights &amp; Statistics', false);
        $this->get(route('admin.content.index', 'programs'))->assertOk()->assertSee('Nursing Courses');
        $this->get(route('admin.content.index', 'site'))->assertOk()->assertSee('College Info');
        $this->get(route('admin.content.create', 'faculty'))->assertOk()->assertSee('New Faculty & Staff');

        $item = ContentItem::query()->where('section', 'programs')->where('slug', 'gbsn')->firstOrFail();
        $this->get(route('admin.content.edit', ['programs', $item->id]))->assertOk()->assertSee('Save Changes');

        $this->get(route('admin.media.index'))->assertOk()->assertSee('Photos');
        $this->getJson(route('admin.media.index'))->assertOk()->assertJsonStructure(['media']);
    }

    public function test_live_preview_is_admin_only_and_supports_embedded_editing(): void
    {
        Http::fake(['*' => Http::response('', 503)]);

        $this->get(route('admin.preview'))->assertRedirect(route('admin.login'));
        $this->get(route('admin.preview.canvas'))->assertRedirect(route('admin.login'));

        $nonAdmin = User::factory()->create(['is_admin' => false]);
        $this->actingAs($nonAdmin)->get(route('admin.preview'))->assertForbidden();
        $this->actingAs($nonAdmin)->get(route('admin.preview.canvas'))->assertForbidden();

        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin);

        $this->get(route('admin.preview'))
            ->assertOk()
            ->assertSee('Interactive Live Preview')
            ->assertSee(route('admin.preview.canvas'));

        $this->get(route('admin.preview.canvas'))
            ->assertOk()
            ->assertSee('data-edit-url=', false)
            ->assertSee('British College of Nursing')
            ->assertSee('Footer Callout Banner');

        $program = ContentItem::query()->where('section', 'programs')->where('slug', 'gbsn')->firstOrFail();

        $this->get(route('admin.content.edit', ['programs', $program->id, 'embed' => 1]))
            ->assertOk()
            ->assertSee('name="_embed"', false);

        $this->put(route('admin.content.update', ['programs', $program->id]), [
            '_embed' => '1',
            'slug' => 'gbsn',
            'title' => 'Updated BSN Preview',
            'content_json' => json_encode(['name' => 'Updated BSN Preview', 'code' => 'GBSN'], JSON_THROW_ON_ERROR),
            'is_published' => '1',
            'sort_order' => '1',
        ])->assertRedirect(route('admin.content.edit', ['programs', $program->id, 'embed' => 1]))
            ->assertSessionHas('preview_saved', true);

        $this->get(route('admin.preview.canvas'))
            ->assertOk()
            ->assertSee('Updated BSN Preview');
    }

    public function test_live_preview_proxies_real_nextjs_website_html_with_admin_inspector(): void
    {
        Http::fake([
            'http://localhost:3000/' => Http::response(
                '<!doctype html><html><head><link rel="stylesheet" href="/_next/static/css/app.css"></head>'
                . '<body><header><a href="/">British College of Nursing</a></header>'
                . '<main><section id="courses"><article>Bachelor of Science in Nursing</article></section></main>'
                . '<footer id="footer">Footer content</footer>'
                . '<script src="/_next/static/chunks/main.js"></script></body></html>',
                200,
                ['Content-Type' => 'text/html; charset=UTF-8']
            ),
        ]);

        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin);

        $this->get(route('admin.preview.canvas'))
            ->assertOk()
            ->assertSee('http://localhost:3000/_next/static/css/app.css', false)
            ->assertSee('id="bcn-admin-preview-script"', false)
            ->assertSee('Bachelor of Science in Nursing')
            ->assertDontSee('/_next/static/chunks/main.js', false);
    }

    public function test_admin_can_upload_images_via_json_photo_picker(): void
    {
        Storage::fake('public');

        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin);

        $pngBytes = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==');
        $file = UploadedFile::fake()->createWithContent('hero-slide.png', $pngBytes);

        $response = $this->postJson(route('admin.media.store'), [
            'image' => $file,
        ])->assertCreated()
            ->assertJsonStructure(['path', 'name', 'url', 'size']);

        $path = $response->json('path');
        $this->assertStringStartsWith('media/', $path);
        $this->assertSame('/storage/' . $path, $response->json('url'));
        Storage::disk('public')->assertExists($path);
    }
}