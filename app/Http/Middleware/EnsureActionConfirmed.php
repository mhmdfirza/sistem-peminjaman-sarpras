<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureActionConfirmed
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Only check for state-changing methods
        if (in_array($request->method(), ['POST', 'PUT', 'PATCH', 'DELETE'])) {
            // Check if 'confirmed' is present and true
            if (!$request->boolean('confirmed')) {
                if ($request->wantsJson()) {
                    return response()->json([
                        'message' => 'Action requires confirmation.',
                        'error' => 'confirmation_required'
                    ], 403);
                }

                return back()->with('error', 'Tindakan ini memerlukan konfirmasi.');
            }
        }

        return $next($request);
    }
}
