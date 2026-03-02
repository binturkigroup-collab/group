<?php

use App\Http\Controllers\Admin\BlockController;
use App\Http\Controllers\Site\ProjectController;
use App\Http\Controllers\Site\PropertyController;
use App\Http\Middleware\Language;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;


Route::get('get-blocks/{category}', [BlockController::class, 'getActiveBlocks']);

Route::middleware([Language::class])->group(function () {
    Route::get('/properties', [PropertyController::class, 'filter']);
    Route::get('/projects', [ProjectController::class, 'filter']);
});

Route::post('/whatsapp/send', function () {
    Http::withToken(env('WHATSAPP_TOKEN'))
        ->post(env('WHATSAPP_API'), [
            "messaging_product" => "whatsapp",
            "to" => "+971502373460",
            "type" => "text",
            "text" => [
                "body" => "Hello, there"
            ]
        ]);
});
