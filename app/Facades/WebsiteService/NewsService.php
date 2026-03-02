<?php

namespace App\Facades\WebsiteService;

use Illuminate\Support\Facades\Facade;

class NewsService extends Facade
{
    protected static function getFacadeAccessor(): string
    {
        return 'NewsService';
    }
}
