<?php

use App\Http\Controllers\NotificationController;
use App\Http\Controllers\Site\ConditionController;
use App\Http\Controllers\Site\HomeController;
use App\Http\Controllers\Site\PrivacyController;
use App\Http\Controllers\Site\SitemapXMLController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/conditions-and-terms', [ConditionController::class, 'index'])->name('conditions-and-terms');
Route::get('/privacy-policy', [PrivacyController::class, 'index'])->name('privacy-policy');

Route::post('/send-email', [NotificationController::class, 'sendUserEmail']);

Route::get('/sitemap.xml', [SitemapXMLController::class, 'index']);
Route::get('/sitemap-static.xml', [SitemapXMLController::class, 'staticPages']);


require __DIR__.'/file.web.php';
