<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Trip;
use Illuminate\Support\Facades\DB;

class TripController extends Controller
{
    public function index(Request $request)
    {
        return Trip::with(['route', 'bus.busType'])
            ->latest()
            ->when($request->from, fn($q) => $q->whereHas('route', fn($r) => $r->where('from', $request->from)))
            ->when($request->to, fn($q) => $q->whereHas('route', fn($r) => $r->where('to', $request->to)))
            ->when($request->date, fn($q) => $q->whereDate('departure_time', $request->date))
            ->get();
    }

    public function getSetupData()
    {
        return response()->json([
            'routes' => \App\Models\Route::select('id', 'from', 'to')->get(),
            'buses' => \App\Models\Bus::with('busType')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'route_id' => 'required|exists:routes,id',
            'bus_id' => 'required|exists:buses,id',
            'departure_time' => 'required',
            'price' => 'required|numeric',
        ]);

        return DB::transaction(function () use ($request) {
            $trip = Trip::create($request->all());

            $bus = \App\Models\Bus::with('busType')->find($trip->bus_id);
            $totalSeats = $bus->busType->total_seats;

            for ($i = 1; $i <= $totalSeats; $i++) {
                \App\Models\Seat::create([
                    'trip_id' => $trip->id,
                    'name' => ($i <= $totalSeats / 2 ? 'A' : 'B') . str_pad($i > $totalSeats / 2 ? $i - ($totalSeats / 2) : $i, 2, '0', STR_PAD_LEFT),
                    'is_booked' => false
                ]);
            }

            return response()->json($trip, 201);
        });
    }

    public function show($id)
    {
        $trip = Trip::with(['route', 'bus.busType'])->find($id);
        if (!$trip) {
            return response()->json(['message' => 'Không tìm thấy chuyến xe'], 404);
        }
        return response()->json($trip);
    }

    public function update(Request $request, $id)
    {
        $trip = Trip::findOrFail($id);

        $request->validate([
            'route_id' => 'required|exists:routes,id',
            'departure_time' => 'required',
            'price' => 'required|numeric',
        ]);

        $trip->update($request->only(['route_id', 'departure_time', 'price']));

        return response()->json([
            'message' => 'Đã cập nhật chuyến xe',
            'data' => $trip
        ]);
    }
    public function destroy($id)
    {
        $trip = Trip::findOrFail($id);

        $hasBookedSeats = \App\Models\Seat::where('trip_id', $id)->where('is_booked', true)->exists();
        
        if ($hasBookedSeats) {
            return response()->json([
                'message' => 'Không thể xóa vì đã có khách đặt vé cho chuyến này!'
            ], 400);
        }

        return DB::transaction(function () use ($trip) {
            \App\Models\Seat::where('trip_id', $trip->id)->delete();
            
            $trip->delete();

            return response()->json(['message' => 'Đã xóa chuyến xe và sơ đồ ghế']);
        });
    }
}