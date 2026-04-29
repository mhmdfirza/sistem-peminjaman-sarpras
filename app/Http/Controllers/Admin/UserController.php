<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Lokasi;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use App\Imports\UsersImport;
use App\Exports\UsersExport;
use Maatwebsite\Excel\Facades\Excel;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = User::query();

        // Filter trash/normal
        if ($request->input('status') === 'deleted') {
            $query->onlyTrashed();
        }

        // Search
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('username', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        // Filter Role
        if ($request->has('role') && $request->role && $request->role !== 'all') {
            $query->where('role', $request->role);
        }

        // Sort
        $sort = $request->input('sort', 'created_at');
        $direction = $request->input('direction', 'desc');
        $query->orderBy($sort, $direction);

        $users = $query->paginate(10)->withQueryString();
        $locations = Lokasi::select('id', 'nama_lokasi')->orderBy('nama_lokasi')->get();

        return Inertia::render('admin/users/index', [
            'users' => $users,
            'locations' => $locations,
            'filters' => $request->only(['search', 'role', 'sort', 'direction', 'status']),
        ]);
    }

    /**
     * Get all user IDs (for select all functionality)
     * Returns only IDs to minimize memory usage and improve performance
     */
    public function getAllIds(Request $request)
    {
        $query = User::query();

        // Apply same filters as index method
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('username', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if ($request->has('role') && $request->role && $request->role !== 'all') {
            $query->where('role', $request->role);
        }

        // Only fetch IDs - very efficient even with thousands of records
        $ids = $query->pluck('id')->toArray();

        return response()->json([
            'ids' => $ids,
            'count' => count($ids)
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'username' => 'required|string|max:255|unique:users',
            'email' => 'nullable|email|max:255|unique:users',
            'role' => 'required|in:admin,petugas,user,guru,murid',
            'status' => 'required|in:active,inactive',
            'lokasi_tugas_id' => 'nullable|exists:lokasi,id',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'username' => $validated['username'],
            'email' => $validated['email'] ?? null,
            'role' => $validated['role'],
            'status' => $validated['status'],
            'lokasi_tugas_id' => $validated['lokasi_tugas_id'] ?? null,
            'password' => Hash::make($validated['password']),
        ]);

        $this->logActivity('Created user: ' . $user->username);

        return redirect()->back()->with('success', 'User created successfully.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'username' => 'required|string|max:255|unique:users,username,' . $user->id,
            'email' => 'nullable|email|max:255|unique:users,email,' . $user->id,
            'role' => 'required|in:admin,petugas,user,guru,murid',
            'status' => 'required|in:active,inactive',
            'lokasi_tugas_id' => 'nullable|exists:lokasi,id',
        ]);

        // Check if role is being changed
        $roleChanged = $user->role !== $validated['role'];

        $user->fill([
            'name' => $validated['name'],
            'username' => $validated['username'],
            'email' => $validated['email'],
            'role' => $validated['role'],
            'status' => $validated['status'],
            'lokasi_tugas_id' => $validated['lokasi_tugas_id'],
        ]);

        $user->save();

        // If role changed, invalidate all sessions for this user
        // This forces them to re-login and get the correct dashboard
        if ($roleChanged) {
            \Illuminate\Support\Facades\DB::table('sessions')
                ->where('user_id', $user->id)
                ->delete();
        }

        $this->logActivity('Updated user: ' . $user->username);

        return redirect()->back()->with('success', 'User updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        if ($user->id === Auth::id()) {
            return redirect()->back()->with('error', 'You cannot delete yourself.');
        }

        $username = $user->username;
        $user->delete();

        $this->logActivity('Deleted user: ' . $username);

        return redirect()->back()->with('success', 'User deleted successfully.');
    }

    public function resetPassword(Request $request, User $user)
    {
        $request->validate([
            'password' => 'required|string|min:8',
        ]);

        $user->password = Hash::make($request->password);
        $user->save();

        $this->logActivity('Reset password for user: ' . $user->username);

        return redirect()->back()->with('success', 'Password reset successfully.');
    }

    /**
     * Batch reset passwords for multiple users
     * Efficient implementation for bulk operations
     */
    public function batchResetPassword(Request $request)
    {
        $request->validate([
            'user_ids' => 'required|array',
            'user_ids.*' => 'exists:users,id',
        ]);

        $userIds = $request->user_ids;
        $credentials = [];

        // Process in chunks for memory efficiency (100 users at a time)
        $chunks = array_chunk($userIds, 100);

        foreach ($chunks as $chunk) {
            $users = User::whereIn('id', $chunk)->get();

            foreach ($users as $user) {
                // Generate random password
                $password = $this->generateRandomPassword();

                // Update user
                $user->password = Hash::make($password);
                $user->save();

                // Store credentials for response
                $credentials[] = [
                    'id' => $user->id,
                    'username' => $user->username,
                    'name' => $user->name,
                    'email' => $user->email,
                    'password' => $password,
                ];
            }
        }

        $this->logActivity('Batch reset password for ' . count($credentials) . ' users');

        return response()->json([
            'success' => true,
            'message' => count($credentials) . ' passwords have been reset successfully.',
            'credentials' => $credentials,
        ]);
    }

    /**
     * Generate a random password
     */
    private function generateRandomPassword($length = 12)
    {
        $chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
        $password = "";
        for ($i = 0; $i < $length; $i++) {
            $password .= $chars[rand(0, strlen($chars) - 1)];
        }
        return $password;
    }

    private function logActivity($description)
    {
        ActivityLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'User Management',
            'deskripsi' => $description,
            'timestamp' => now(),
        ]);
    }
    public function import(Request $request)
    {
        $request->validate([
            'file' => 'required|mimes:xlsx,xls,csv',
        ]);

        $import = new UsersImport;
        Excel::import($import, $request->file('file'));

        $this->logActivity('Imported users from file.');

        return Excel::download(new UsersExport($import->createdUsers), 'users_credentials.xlsx');
    }

    public function promote(Request $request, User $user)
    {
        $validated = $request->validate([
            'lokasi_tugas_id' => 'required|exists:lokasi,id',
        ]);

        if ($user->role !== 'guru') {
            return redirect()->back()->with('error', 'Hanya Guru yang dapat dipromosikan menjadi Petugas.');
        }

        $user->update([
            'role' => 'petugas',
            'lokasi_tugas_id' => $validated['lokasi_tugas_id'],
        ]);

        $this->logActivity('Promoted user ' . $user->username . ' to Petugas');

        return redirect()->back()->with('success', 'User berhasil dipromosikan menjadi Petugas.');
    }

    /**
     * Restore a soft-deleted user
     */
    public function restore($id)
    {
        $user = User::withTrashed()->findOrFail($id);
        $user->restore();

        $this->logActivity('Restored user: ' . $user->username);

        return redirect()->back()->with('success', 'User berhasil dipulihkan.');
    }

    /**
     * Permanently delete a user
     */
    public function forceDestroy($id)
    {
        $user = User::withTrashed()->findOrFail($id);

        if ($user->id === Auth::id()) {
            return redirect()->back()->with('error', 'Anda tidak dapat menghapus diri sendiri secara permanen.');
        }

        $username = $user->username;
        $user->forceDelete();

        $this->logActivity('Permanently deleted user: ' . $username);

        return redirect()->back()->with('success', 'User berhasil dihapus secara permanen.');
    }
}
