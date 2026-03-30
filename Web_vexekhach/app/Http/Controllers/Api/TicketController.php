<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Ticket;
use App\Models\Trip;
use App\Models\TicketDetail;
use App\Models\Seat;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TicketController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'trip_id' => 'required|exists:trips,id',
            'seats' => 'required|array|min:1',
        ]);

        try {
            return DB::transaction(function () use ($request) {
                $trip = Trip::findOrFail($request->trip_id);

                $alreadyBooked = Seat::whereIn('id', $request->seats)
                    ->where('trip_id', $request->trip_id)
                    ->where('is_booked', true)
                    ->exists();

                if ($alreadyBooked) {
                    return response()->json(['message' => 'Một hoặc nhiều ghế đã được người khác đặt.'], 422);
                }

                $ticket = Ticket::create([
                    'user_id' => $request->user()->id,
                    'trip_id' => $trip->id,
                    'total_price' => count($request->seats) * $trip->price,
                    'status' => 0,
                ]);

                foreach ($request->seats as $seatId) {
                    TicketDetail::create([
                        'ticket_id' => $ticket->id,
                        'seat_id' => $seatId,
                    ]);

                    Seat::where('id', $seatId)->update(['is_booked' => true]);
                }

                return response()->json([
                    'message' => 'Đặt vé thành công',
                    'ticket' => $ticket->load(['details.seat'])
                ], 201);
            });
        } catch (\Exception $e) {
            return response()->json(['message' => 'Có lỗi xảy ra: ' . $e->getMessage()], 500);
        }
    }

    public function index(Request $request)
    {
        return Ticket::with(['trip.route', 'details.seat'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();
    }
}
