<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Payment;
use App\Models\Ticket;

class PaymentController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'ticket_id' => 'required|exists:tickets,id',
            'method' => 'required|string'
        ]);

        $ticket = Ticket::findOrFail($request->ticket_id);

        $payment = Payment::create([
            'ticket_id' => $ticket->id,
            'method' => $request->input('method'),
            'amount' => $ticket->total_price,
            'status' => 1
        ]);

        $ticket->update(['status' => 1]);

        return response()->json([
            'message' => 'Thanh toán thành công',
            'payment' => $payment
        ]);
    }
}
