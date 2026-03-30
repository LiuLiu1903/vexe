<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BusType;
use Illuminate\Http\Request;

class BusTypeController extends Controller
{
    public function index()
    {
        return BusType::all();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'total_seats' => 'required|integer|min:1',
        ]);

        $busType = BusType::create($validated);
        return response()->json($busType, 201);
    }

    public function show(BusType $busType)
    {
        return $busType;
    }

    public function update(Request $request, BusType $busType)
    {
        $busType->update($request->all());
        return $busType;
    }

    public function destroy(BusType $busType)
    {
        $busType->delete();
        return response()->json(['message' => 'Đã xóa loại xe']);
    }
}