<?php

namespace App\Services\WebsiteService;

use App\Models\Block;
use App\Services\WebsiteService\BlockService;

class NewsService extends BlockService
{
    public function mapBlockModel(Block $block): array
    {
        $socialLinks = $block->socialLinks();
        return [
            ...parent::mapBlockModel($block),
            'socialLinks' => $socialLinks,
        ];
    }

    public function mapLocaleBlockModel(Block $block): array
    {
        $socialLinks = $block->socialLinks();
        return [
            ...parent::mapLocaleBlock($block),
            'socialLinks' => $socialLinks,
        ];
    }
}
