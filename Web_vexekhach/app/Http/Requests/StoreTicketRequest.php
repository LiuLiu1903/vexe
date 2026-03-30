<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreTicketRequest extends FormRequest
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
            'trip_id' => 'required|exists:trips,id',
            'seats' => 'required|array|min:1',
            'seats.*' => 'exists:seats,id'
        ];
    }

    public function messages(): array
    {
        return [
            'trip_id.required' => 'Thiếu chuyến xe',
            'trip_id.exists' => 'Chuyến không tồn tại',
            'seats.required' => 'Phải chọn ghế',
            'seats.array' => 'Ghế không hợp lệ',
            'seats.*.exists' => 'Ghế không tồn tại',
        ];
    }
}
