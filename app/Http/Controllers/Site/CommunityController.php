<?php

namespace App\Http\Controllers\Site;

use App\Enums\BlockCategoryEnum;
use App\Facades\RealEstateService\ProjectService;
use App\Facades\WebsiteService\BlockService;
use App\Http\Controllers\Controller;
use App\Models\BlockTranslation;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CommunityController extends Controller
{
    public function index(): Response
    {
        request()->merge(['category' => Str::slug(BlockCategoryEnum::COMMUNITIES->value)]);
        $communities = BlockService::getActiveBlocks(Str::slug(BlockCategoryEnum::COMMUNITIES->value, '-'));
        return Inertia::render('Site/Communities/Communities', [
            'communities' => $communities,
            'seo' => [
                'title' => 'Communities',
                'description' => 'Communities for Living in Dubai',
            ],
        ]);
    }

    public function show(string $slug): Response
    {
        $translation = BlockTranslation::where('language', app()->getLocale())
            ->where('slug', $slug)
            ->firstOrFail();
        $block = $translation->block;
        $community = BlockService::mapLocaleBlock($block);
        $rowProjects = $block->comProjects()->get();
        $projects = [];
        foreach ($rowProjects as $row) {
            $projects[] = ProjectService::mapLocaleBlock($row);
        }

//        dd($projects);
        return Inertia::render('Site/Communities/CommunityDetails', [
            'community' => $community,
            'projects' => $projects,
            'seo' => [
                'title' => $translation->name,
                'description' => $translation->description,
                'schema' => json_encode(BlockService::getSchema($block)), // returns JSON-LD
            ],
        ]);
    }
}
