<?php

namespace App\Services\WebsiteService;

use App\Models\SocialLink;

class SocialLinksService
{
    public function store(array $data): SocialLink {
        $socialLink = new SocialLink();
        $socialLink->fill($data);
        $socialLink->save();

        return $socialLink;
    }

    public function update(array $data, SocialLink $socialLink): SocialLink {
        $socialLink->fill($data);
        $socialLink->update();
        return $socialLink;
    }

    public function delete(SocialLink $socialLink): bool
    {
        return $socialLink->delete();
    }
}
