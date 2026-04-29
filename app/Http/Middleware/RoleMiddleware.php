<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    /**
     * Handle an incoming request for Role-Based Access Control (RBAC).
     *
     * This middleware checks if the currently authenticated user has one of 
     * the allowed roles specified in the route definition.
     * 
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @param  string ...$roles Variable length argument list of allowed roles
     */
    public function handle(Request $request, Closure $next, ...$roles): Response
    {
        if (!Auth::check()) {
            abort(403, 'Unauthorized access.');
        }

        \Illuminate\Support\Facades\Log::info('RoleMiddleware Check', [
            'user' => Auth::user()->name,
            'role' => Auth::user()->role,
            'allowed' => $roles,
            'url' => $request->url(),
        ]);

        // --- RBAC Enforcement ---
        // Normalize strings to avoid case-sensitivity bugs (e.g. 'Admin' vs 'admin')
        $userRole = strtolower(trim(Auth::user()->role));
        $allowedRoles = array_map(fn($r) => strtolower(trim($r)), $roles);

        if (!in_array($userRole, $allowedRoles)) {
            // Audit Log: Record failed access attempts for security monitoring
            \Illuminate\Support\Facades\Log::warning('Role Mismatch', [
                'user_role' => $userRole,
                'allowed' => $allowedRoles
            ]);
            abort(403, 'Unauthorized access.');
        }

        return $next($request);
    }
}
