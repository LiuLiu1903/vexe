<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\TripController;
use App\Http\Controllers\Api\SeatController;
use App\Http\Controllers\Api\TicketController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\BusTypeController;
use App\Http\Controllers\Api\BusController;
use App\Http\Controllers\Api\RouteController;

Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('/trips', [TripController::class, 'index']);
Route::get('/trips/{id}', [TripController::class, 'show']);
Route::get('/trips/{trip}/seats', [SeatController::class, 'index']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/tickets', [TicketController::class, 'store']);
    Route::get('/tickets', [TicketController::class, 'index']);
    Route::post('/payments', [PaymentController::class, 'store']);
    
    Route::prefix('admin')->group(function () {
        Route::get('/stats', function() {
            return [
                'revenue' => \App\Models\Ticket::where('status', 1)->sum('total_price'),
                'tickets' => \App\Models\Ticket::count(),
                'trips' => \App\Models\Trip::count(),
                'users' => \App\Models\User::count(),
            ];
        });
        Route::get('trips/setup-data', [TripController::class, 'getSetupData']); 
        Route::apiResource('trips', TripController::class)->except(['index', 'show']);
        Route::apiResource('bus-types', BusTypeController::class);
        Route::apiResource('buses', BusController::class);
        Route::apiResource('routes', RouteController::class);
    });
});

require __DIR__.'/auth.php';