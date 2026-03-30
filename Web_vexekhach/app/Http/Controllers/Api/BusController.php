<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Bus;
use Illuminate\Http\Request;

class BusController extends Controller
{
    public function index()
    {
        return Bus::with('busType')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'bus_type_id' => 'required|exists:bus_types,id',
            'plate_number' => 'required|string|unique:buses,plate_number',
        ]);

        $bus = Bus::create($validated);
        return response()->json($bus->load('busType'), 201);
    }

    public function update(Request $request, Bus $bus)
    {
        $bus->update($request->all());
        return $bus;
    }

    public function show($id)
    {
        $bus = Bus::with('busType')->find($id);
        
        if (!$bus) {
            return response()->json(['message' => 'Không tìm thấy xe này'], 404);
        }
        
        return response()->json($bus);
    }

    public function destroy(Bus $bus)
    {
        $bus->delete();
        return response()->json(['message' => 'Đã xóa xe']);
    }
}