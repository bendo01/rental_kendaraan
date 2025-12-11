<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Admin User
        User::updateOrCreate(
            ['email' => 'admin@rentalkuy.com'],
            [
                'id' => '00000000-0000-0000-0000-000000000001',
                'name' => 'Admin Rental',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        // Demo User
        User::updateOrCreate(
            ['email' => 'user@rentalkuy.com'],
            [
                'id' => '00000000-0000-0000-0000-000000000002',
                'name' => 'Demo User',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );
    }
}
