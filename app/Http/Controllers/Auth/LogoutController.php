<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LogoutController extends Controller
{
    public function destroy(Request $request)
    {
        // 1. Logout user
        Auth::guard('web')->logout();

        // 2. Invalidate current session
        $request->session()->invalidate();

        // 3. Regenerate CSRF token
        $request->session()->regenerateToken();

        // 4. Force Inertia to do full page reload (not partial reload)
        // X-Inertia-Location header forces Inertia to do full page visit
        // This ensures fresh CSRF token is loaded from server
        return redirect('/')->header('X-Inertia-Location', '/');
    }
}
