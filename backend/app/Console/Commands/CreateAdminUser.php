<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Validator;

class CreateAdminUser extends Command
{
    protected $signature = 'admin:create {email?} {name?} {--from-env : Create admin from ADMIN_EMAIL, ADMIN_NAME, and ADMIN_PASSWORD env vars if missing}';

    protected $description = 'Create an administrator account for the content panel';

    public function handle(): int
    {
        if ($this->option('from-env')) {
            return $this->handleFromEnv();
        }

        $email = strtolower(trim((string) $this->argument('email')));
        $name = trim((string) $this->argument('name'));
        $validator = Validator::make(
            compact('email', 'name'),
            ['email' => ['required', 'email', 'max:255', 'unique:users,email'], 'name' => ['required', 'string', 'max:255']]
        );

        if ($validator->fails()) {
            $this->error($validator->errors()->first());

            return self::FAILURE;
        }

        $password = $this->secret('Password (minimum 12 characters):');

        if (! is_string($password) || strlen($password) < 12) {
            $this->error('The administrator password must be at least 12 characters long.');

            return self::FAILURE;
        }

        if ($password !== $this->secret('Confirm password:')) {
            $this->error('The passwords do not match.');

            return self::FAILURE;
        }

        User::query()->create([
            'name' => $name,
            'email' => $email,
            'password' => $password,
            'is_admin' => true,
        ]);

        $this->info("Administrator account created for {$email}.");

        return self::SUCCESS;
    }

    private function handleFromEnv(): int
    {
        $email = strtolower(trim((string) env('ADMIN_EMAIL', '')));
        $name = trim((string) env('ADMIN_NAME', 'Site Administrator'));
        $password = (string) env('ADMIN_PASSWORD', '');

        if ($email === '' || $password === '') {
            return self::SUCCESS;
        }

        if (! filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 12) {
            $this->warn('Skipping ADMIN_EMAIL bootstrap: valid email and 12+ character ADMIN_PASSWORD required.');

            return self::SUCCESS;
        }

        if (User::query()->where('email', $email)->exists()) {
            return self::SUCCESS;
        }

        User::query()->create([
            'name' => $name !== '' ? $name : 'Site Administrator',
            'email' => $email,
            'password' => $password,
            'is_admin' => true,
        ]);

        $this->info("Administrator account created for {$email}.");

        return self::SUCCESS;
    }
}