<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::firstOrCreate(
    ['email' => 'admin@example.com'],
    [
        'name' => 'Administrateur',
        'password' => Hash::make('Admin12345'),
        'role' => 'administrateur'
    ]
);
    }
}
