<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Traits\HasAuditFields;

class VehicleCategory extends Model
{
    use HasFactory, HasUuids, SoftDeletes, HasAuditFields;
    protected $guarded = ['id'];
}
