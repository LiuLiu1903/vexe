<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BusType extends Model
{
    protected $fillable = ['name', 'total_seats'];

    public function buses()
    {
        return $this->hasMany(Bus::class);
    }
}