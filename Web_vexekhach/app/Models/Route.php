<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Route extends Model
{
    protected $fillable = ['from', 'to', 'distance'];

    public function trips()
    {
        return $this->hasMany(Trip::class);
    }
}
