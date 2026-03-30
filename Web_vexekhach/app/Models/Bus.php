<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Bus extends Model
{
    protected $fillable = ['bus_type_id', 'plate_number'];

    public function busType()
    {
        return $this->belongsTo(BusType::class);
    }

    public function trips()
    {
        return $this->hasMany(Trip::class);
    }
}
