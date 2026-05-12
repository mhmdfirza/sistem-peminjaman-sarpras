<?php

namespace Tests\Feature\Security;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class SecurityHardeningTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function test_debug_routes_are_not_accessible()
    {
        $this->get('/debug-csrf')->assertStatus(404);
        $this->get('/test-minio')->assertStatus(404);
    }

    /** @test */
    public function test_users_do_not_store_plain_passwords_on_creation()
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $admin->markEmailAsVerified();

        $response = $this->actingAs($admin)->post('/users', [
            'name' => 'New User',
            'username' => 'newuser',
            'email' => 'newuser@example.com',
            'role' => 'user',
            'status' => 'active',
            'lokasi_tugas_id' => null,
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
            'confirmed' => true
        ]);

        if ($response->status() !== 302 && $response->status() !== 200) {
            dump($response->json());
        }

        $response->assertSessionHasNoErrors();

        $user = User::where('username', 'newuser')->first();
        $this->assertNotNull($user, "User was not created. Check validation errors.");
        $this->assertTrue(Hash::check('Password123!', $user->password));

        // Use raw check to ensure it's not and never was in the DB
        $userData = \Illuminate\Support\Facades\DB::table('users')->where('id', $user->id)->first();
        // The column might still exist in DB, but it must be NULL or empty
        if (isset($userData->plain_password)) {
            $this->assertEmpty($userData->plain_password, "plain_password column should be empty.");
        }
    }

    /** @test */
    public function test_user_profile_update_does_not_store_plain_password()
    {
        $user = User::factory()->create(['password' => Hash::make('Password123!')]);
        $user->markEmailAsVerified();

        $response = $this->actingAs($user)->put(route('user-password.update'), [
            'current_password' => 'Password123!',
            'password' => 'NewPassword123!',
            'password_confirmation' => 'NewPassword123!',
            'confirmed' => true
        ]);

        if ($response->status() !== 302 && $response->status() !== 200) {
            dump($response->json());
        }

        $response->assertSessionHasNoErrors();

        $user->refresh();
        $this->assertTrue(Hash::check('NewPassword123!', $user->password));

        $userData = \Illuminate\Support\Facades\DB::table('users')->where('id', $user->id)->first();
        if (isset($userData->plain_password)) {
            $this->assertEmpty($userData->plain_password, "plain_password column should be empty on update.");
        }
    }
}
