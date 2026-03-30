<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class PaymentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'ticket_id' => 'required|exists:tickets,id',
            'method' => 'required|string|in:momo,vnpay,cash',
        ];
    }

    public function messages(): array
    {
        return [
            'ticket_id.required' => 'Thiếu ticket',
            'ticket_id.exists' => 'Ticket không tồn tại',
            'method.required' => 'Thiếu phương thức thanh toán',
            'method.in' => 'Phương thức không hợp lệ',
        ];
    }
}
