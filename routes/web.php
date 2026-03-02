<?php

use App\Http\Controllers\NotificationController;
use App\Http\Controllers\Site\HomeController;
use App\Http\Controllers\Site\SitemapXMLController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::post('/send-email', [NotificationController::class, 'sendUserEmail']);

Route::get('/sitemap.xml', [SitemapXMLController::class, 'index']);
Route::get('/sitemap-static.xml', [SitemapXMLController::class, 'staticPages']);


require __DIR__.'/file.web.php';
