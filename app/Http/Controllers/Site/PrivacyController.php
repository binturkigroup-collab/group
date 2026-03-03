<?php

namespace App\Http\Controllers\Site;

use App\Enums\BlockCategoryEnum;
use App\Facades\WebsiteService\BlockService;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PrivacyController extends Controller
{
    public function index() {
        return Inertia::render('Site/Privacy/Privacy', [

        ]);
    }
}
