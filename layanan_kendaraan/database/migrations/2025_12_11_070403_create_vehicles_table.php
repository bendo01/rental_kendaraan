<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('vehicles', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name');
            $table->string('license_plate')->unique();
            $table->integer('year');
            $table->decimal('price', 12, 2); // Price per day?
            
            $table->foreignUuid('vehicle_manufacturer_id')->constrained('vehicle_manufacturers');
            $table->foreignUuid('vehicle_type_id')->constrained('vehicle_types');
            $table->foreignUuid('vehicle_category_id')->constrained('vehicle_categories');
            $table->foreignUuid('vehicle_owner_id')->constrained('vehicle_owners');
            
            $table->uuid('created_by')->nullable();
            $table->uuid('updated_by')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vehicles');
    }
};
