<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Seat extends Model
{
    protected $fillable = ['trip_id', 'name', 'is_booked'];

    public function trip() {
        return $this->belongsTo(Trip::class);
    }
}
