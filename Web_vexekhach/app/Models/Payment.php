<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    protected $fillable = [
        'ticket_id',
        'method',
        'amount',
        'status',
    ];

    protected $casts = [
        'amount' => 'float',
        'status' => 'integer',
    ];

    public function ticket()
    {
        return $this->belongsTo(Ticket::class);
    }
}