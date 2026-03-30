<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    protected $fillable = [
        'user_id',
        'trip_id',
        'total_price',
        'status'
    ];

    protected $casts = [
        'total_price' => 'float',
        'status' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function trip()
    {
        return $this->belongsTo(Trip::class);
    }

    public function details()
    {
        return $this->hasMany(TicketDetail::class);
    }

    public function payment()
    {
        return $this->hasOne(Payment::class);
    }
}
