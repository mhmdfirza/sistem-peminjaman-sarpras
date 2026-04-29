<?php

use App\Models\User;
use App\Models\ActivityLog;
use Illuminate\Support\Facades\Auth;

test('activity log captures ip address and user agent on login', function () {
    $user = User::factory()->create();

    $this->post('/login', [
        'username' => $user->username,
        'password' => 'password',
    ], [
        'User-Agent' => 'TestAgent/1.0',
        'REMOTE_ADDR' => '12.34.56.78',
    ]);

    $this->assertAuthenticated();

    $log = ActivityLog::where('user_id', $user->id)
        ->where('aksi', 'Login')
        ->latest('timestamp')
        ->first();

    expect($log)->not->toBeNull();
    expect($log->ip_address)->toBe('12.34.56.78');
    expect($log->user_agent)->toBe('TestAgent/1.0');
});

test('activity log captures ip address and user agent correctly', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    // Trigger an activity, e.g., create a log manually via service or controller
    // Or just trigger a login which uses the service
    Auth::logout();

    $response = $this->withServerVariables([
        'REMOTE_ADDR' => '10.20.30.40',
        'HTTP_USER_AGENT' => 'SpecialAgent/007',
    ])->post('/login', [
                'username' => $user->username,
                'password' => 'password',
            ]);

    $log = ActivityLog::where('user_id', $user->id)
        ->where('aksi', 'Login')
        ->latest('timestamp')
        ->first();

    expect($log)->not->toBeNull();
    expect($log->ip_address)->toBe('10.20.30.40');
    expect($log->user_agent)->toBe('SpecialAgent/007');
});
