import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";
import Swal from "sweetalert2";
import { useState } from "react";

export default function Checkout() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const BANK_ID = "MB";
  const ACCOUNT_NO = "123456789"
  const ACCOUNT_NAME = "NGUYEN VAN A";
  
  const totalPrice = state.selectedSeats.length * state.trip.price;
  const transferMessage = `THANH TOAN VE ${state.trip.id} GHE ${state.selectedSeats.join(",")}`;

  const qrUrl = `https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NO}-compact2.png?amount=${totalPrice}&addInfo=${encodeURIComponent(transferMessage)}&accountName=${encodeURIComponent(ACCOUNT_NAME)}`;

  const handleBooking = async () => {
    setLoading(true);
    try {
      await api.post('/tickets', {
        trip_id: state.trip.id,
        seats: state.selectedSeats
      });

      Swal.fire({
        title: "Quét mã để thanh toán",
        html: `
          <div class="text-center">
            <img src="${qrUrl}" alt="QR Thanh toán" style="width: 250px; height: 250px; margin-bottom: 15px;" />
            <div class="text-start bg-light p-3 rounded" style="font-size: 0.9rem;">
              <p class="mb-1">Ngân hàng: <strong>${BANK_ID}</strong></p>
              <p class="mb-1">Số tài khoản: <strong>${ACCOUNT_NO}</strong></p>
              <p class="mb-1">Chủ TK: <strong>${ACCOUNT_NAME}</strong></p>
              <p class="mb-1">Số tiền: <strong class="text-danger">${totalPrice.toLocaleString()}đ</strong></p>
              <p class="mb-0">Nội dung: <strong class="text-primary">${transferMessage}</strong></p>
            </div>
            <p class="mt-3 text-muted small"><i>Hệ thống sẽ tự động xác nhận sau khi nhận được tiền.</i></p>
          </div>
        `,
        showConfirmButton: true,
        confirmButtonText: "Tôi đã chuyển khoản",
        allowOutsideClick: false
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/my-tickets');
        }
      });

    } catch (err) {
      Swal.fire("Lỗi!", err.response?.data?.message || "Lỗi khi đặt vé", "error");
    } finally {
      setLoading(false);
    }
  };

  if (!state) return <div className="text-center mt-5">Không có dữ liệu thanh toán</div>;

  return (
    <div className="container py-5">
      <div className="card border-0 shadow-lg mx-auto overflow-hidden" style={{ maxWidth: '600px', borderRadius: '15px' }}>
        <div className="bg-primary p-4 text-white text-center">
          <h4 className="mb-0 fw-bold">XÁC NHẬN ĐẶT VÉ</h4>
        </div>
        
        <div className="card-body p-4">
          <div className="mb-4">
            <h6 className="text-muted small fw-bold text-uppercase">Thông tin chuyến xe</h6>
            <h5 className="fw-bold">{state.trip.route.from} <i className="fas fa-arrow-right mx-2 text-primary"></i> {state.trip.route.to}</h5>
            <p className="text-muted mb-0">Khởi hành: {new Date(state.trip.departure_time).toLocaleString('vi-VN')}</p>
          </div>

          <div className="bg-light p-3 rounded mb-4">
            <div className="d-flex justify-content-between mb-2">
              <span>Số ghế đã chọn:</span>
              <strong className="text-primary">{state.selectedSeats.join(", ")}</strong>
            </div>
            <div className="d-flex justify-content-between">
              <span>Đơn giá:</span>
              <span>{Number(state.trip.price).toLocaleString()}đ/ghế</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between align-items-center">
              <span className="fw-bold">Tổng thanh toán:</span>
              <h3 className="text-danger fw-bold mb-0">{totalPrice.toLocaleString()}đ</h3>
            </div>
          </div>

          <button 
            className="btn btn-primary w-100 py-3 fw-bold shadow" 
            onClick={handleBooking}
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm me-2"></span>
            ) : (
              <><i className="fas fa-check-circle me-2"></i> XÁC NHẬN & ĐẶT VÉ</>
            )}
          </button>
          
          <p className="text-center text-muted mt-3 small">
            Nhấn "Xác nhận" để tạo đơn hàng và nhận mã QR thanh toán.
          </p>
        </div>
      </div>
    </div>
  );
}