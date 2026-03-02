<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cookie;
use Illuminate\Support\Facades\URL;
use Inertia\Inertia;
use App\Facades\SettingService\LanguageService;
use Symfony\Component\HttpFoundation\Response;

class Language
{
    public function handle(Request $request, Closure $next): Response
    {
////            =================================================
//        if ($request->route()->hasParameter('locale')) {
//            $request->route()->forgetParameter('locale');
//        }
////            =================================================
//
//        $terms = explode('/', URL::getRequest()->path());
//        if (!in_array($terms[0], config('app.available_locales'))) {
//            return redirect(app()->getLocale() . '/' . URL::getRequest()->path());
//        } else {
//            Cookie::forget('locale');
//            Cookie::queue(Cookie::make('locale', $terms[0], 60));
//            app()->setLocale($terms[0]);
//        }
//
//        $languages = LanguageService::getActiveLanguages();
//        Inertia::share('lang', app()->getLocale());
//        Inertia::share('languages', $languages);
//        URL::defaults(['locale' => app()->getLocale()]);
        return $next($request);
    }
}
