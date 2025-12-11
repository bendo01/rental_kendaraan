<?php

namespace Database\Seeders;

use App\Models\Rental;
use App\Models\RentalDetail;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class RentalSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Demo User (from Auth Service)
        $userId = '00000000-0000-0000-0000-000000000002';
        
        // Demo Vehicle (from Vehicle Service)
        $vehicleId = '00000000-0000-0000-0000-000000000001';

        $rental = Rental::create([
            'id' => (string) Str::uuid(),
            'user_id' => $userId, // "Demo User"
            'status' => 'active',
        ]);

        RentalDetail::create([
            'id' => (string) Str::uuid(),
            'rental_id' => $rental->id,
            'vehicle_id' => $vehicleId, // "Toyota Avanza"
            'start_date' => now(),
            'end_date' => now()->addDays(3),
        ]);
    }
}
