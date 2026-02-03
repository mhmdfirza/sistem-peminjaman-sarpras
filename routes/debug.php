<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

// Debug route to check CSRF and session
Route::get('/debug-csrf', function (Request $request) {
    return response()->json([
        'csrf_token' => csrf_token(),
        'session_id' => session()->getId(),
        'session_driver' => config('session.driver'),
        'session_domain' => config('session.domain'),
        'session_path' => config('session.path'),
        'session_secure' => config('session.secure'),
        'session_http_only' => config('session.http_only'),
        'session_same_site' => config('session.same_site'),
        'cookies' => $request->cookies->all(),
        'headers' => [
            'X-CSRF-TOKEN' => $request->header('X-CSRF-TOKEN'),
            'X-XSRF-TOKEN' => $request->header('X-XSRF-TOKEN'),
        ],
    ]);
});
