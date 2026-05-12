<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class RandomizeUserPasswords extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'users:randomize-passwords {--force : Force operation without confirmation}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Randomize passwords for all users';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        if (!$this->option('force') && !$this->confirm('This will RESET passwords for ALL users to random values. Continue?')) {
            return;
        }

        $users = User::all();
        $bar = $this->output->createProgressBar(count($users));

        $bar->start();

        foreach ($users as $user) {
            $password = Str::random(8);

            $user->password = Hash::make($password);
            $user->save();

            $bar->advance();
        }

        $bar->finish();
        $this->newLine();
        $this->info('All user passwords have been randomized.');
    }
}
