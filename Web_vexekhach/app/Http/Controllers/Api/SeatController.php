<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Trip;
use App\Models\Seat;

class SeatController extends Controller
{
    public function index($tripId)
    {
        $trip = Trip::with(['route', 'bus.busType'])->findOrFail($tripId);
        $seats = Seat::where('trip_id', $tripId)->get();

        return response()->json([
            'trip' => $trip,
            'seats' => $seats
        ]);
    }
}
