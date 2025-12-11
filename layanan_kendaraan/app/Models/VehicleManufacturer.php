<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Traits\HasAuditFields;

class VehicleManufacturer extends Model
{
    /** @use HasFactory<\Database\Factories\VehicleManufacturerFactory> */
    use HasFactory, HasUuids, SoftDeletes, HasAuditFields;
    
    protected $guarded = ['id'];
}
