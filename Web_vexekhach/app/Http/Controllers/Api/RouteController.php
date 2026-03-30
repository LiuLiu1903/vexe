<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Route;
use Illuminate\Http\Request;

class RouteController extends Controller
{
    public function index()
    {
        return Route::all();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'from' => 'required|string',
            'to' => 'required|string',
            'distance' => 'required|numeric',
        ]);

        $route = Route::create($validated);
        return response()->json($route, 201);
    }

    public function show($id)
    {
        $route = Route::find($id);
        if (!$route) {
            return response()->json(['message' => 'Không tìm thấy tuyến đường'], 404);
        }
        return $route;
    }

    public function update(Request $request, $id)
    {
        $route = Route::findOrFail($id);
        
        $validated = $request->validate([
            'from' => 'required|string',
            'to' => 'required|string',
            'distance' => 'required|numeric',
        ]);

        $route->update($validated);
        return response()->json($route);
    }

    public function destroy($id)
    {
        $route = Route::findOrFail($id);
        $route->delete();
        return response()->json(['message' => 'Đã xóa tuyến đường']);
    }
}