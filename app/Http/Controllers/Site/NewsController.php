<?php

namespace App\Http\Controllers\Site;

use App\Enums\BlockCategoryEnum;
use App\Facades\WebsiteService\BlockService;
use App\Http\Controllers\Controller;
use App\Models\BlockTranslation;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    public function index(): Response
    {
        request()->merge(['category' => Str::slug(BlockCategoryEnum::NEWS->value)]);
        $news = BlockService::getActiveBlocks(Str::slug(BlockCategoryEnum::NEWS->value, '-'));
        return Inertia::render('Site/News/NewsList', [
            'news' => $news,
            'seo' => [
                'title' => 'Blogs',
                'description' => 'Blogs for Prestige Palace Property - PPP',
            ],
        ]);
    }

    public function show(string $slug): Response
    {
        $translation = BlockTranslation::where('language', app()->getLocale())
            ->where('slug', $slug)
            ->firstOrFail();
        $block = $translation->block;

        $news = BlockService::mapLocaleBlock($block);

        return Inertia::render('Site/News/NewsDetails', [
            'news' => $news,
            'seo' => [
                'title' => $translation->name,
                'description' => $translation->description,
                'schema' => json_encode(BlockService::getSchema($block)), // returns JSON-LD
            ],
        ]);
    }
}
