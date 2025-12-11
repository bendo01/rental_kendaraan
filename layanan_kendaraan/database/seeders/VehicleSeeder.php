<?php

namespace Database\Seeders;

use App\Models\Vehicle;
use App\Models\VehicleCategory;
use App\Models\VehicleManufacturer;
use App\Models\VehicleOwner;
use App\Models\VehicleType;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class VehicleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Manufacturers
        $toyota = VehicleManufacturer::firstOrCreate(['name' => 'Toyota']);
        $honda = VehicleManufacturer::firstOrCreate(['name' => 'Honda']);
        
        // Types
        $mpv = VehicleType::firstOrCreate(['name' => 'MPV']);
        $suv = VehicleType::firstOrCreate(['name' => 'SUV']);
        
        // Categories
        $economy = VehicleCategory::firstOrCreate(['name' => 'Economy']);
        $luxury = VehicleCategory::firstOrCreate(['name' => 'Luxury']);
        
        // Owner
        $owner = VehicleOwner::firstOrCreate(
            ['name' => 'Rental Corp HQ'],
            ['address' => '123 Main St, Jakarta', 'phone' => '081234567890']
        );

        // Vehicles
        Vehicle::updateOrCreate(
            ['license_plate' => 'B 1234 ABC'],
            [
                'id' => '00000000-0000-0000-0000-000000000001',
                'name' => 'Toyota Avanza Veloz',
                'year' => 2023,
                'price' => 350000,
                'vehicle_manufacturer_id' => $toyota->id,
                'vehicle_type_id' => $mpv->id,
                'vehicle_category_id' => $economy->id,
                'vehicle_owner_id' => $owner->id,
            ]
        );

        Vehicle::updateOrCreate(
            ['license_plate' => 'B 5678 XYZ'],
            [
                'id' => (string) Str::uuid(),
                'name' => 'Honda CR-V Turbo',
                'year' => 2024,
                'price' => 750000,
                'vehicle_manufacturer_id' => $honda->id,
                'vehicle_type_id' => $suv->id,
                'vehicle_category_id' => $luxury->id,
                'vehicle_owner_id' => $owner->id,
            ]
        );
    }
}
