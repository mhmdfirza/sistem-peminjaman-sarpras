<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpFoundation\Response;

class DebugSession
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $sessionId = session()->getId();
        $csrfToken = session()->token();
        $cookieName = config('session.cookie');

        Log::info('🔍 SESSION DEBUG', [
            'timestamp' => now()->toDateTimeString(),
            'url' => $request->fullUrl(),
            'method' => $request->method(),
            'session_id' => $sessionId,
            'csrf_token' => substr($csrfToken, 0, 10) . '...',
            'has_session_cookie' => $request->hasCookie($cookieName),
            'cookie_value' => $request->cookie($cookieName) ? substr($request->cookie($cookieName), 0, 10) . '...' : 'NOT FOUND',
            'all_cookies' => array_keys($request->cookies->all()),
            'ip_address' => $request->ip(),
            'user_agent' => substr($request->userAgent(), 0, 50),
        ]);

        $response = $next($request);

        Log::info('📤 RESPONSE DEBUG', [
            'status' => $response->getStatusCode(),
            'has_set_cookie' => $response->headers->has('Set-Cookie'),
        ]);

        return $response;
    }
}
