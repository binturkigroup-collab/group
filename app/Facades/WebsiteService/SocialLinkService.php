<?php

namespace App\Facades\WebsiteService;

use Illuminate\Support\Facades\Facade;

class SocialLinkService extends Facade
{
    protected static function getFacadeAccessor(): string
    {
        return "SocialLinkService";
    }
}
