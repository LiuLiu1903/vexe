import { useEffect, useState } from "react";
import api from "../api/axios";

export default function MyTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/tickets')
      .then(res => {
        setTickets(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi lấy danh sách vé:", err);
        setLoading(false);
      });
  }, []);

  const renderStatus = (status) => {
    return status === 1 
      ? <span className="badge bg-success">Đã thanh toán</span> 
      : <span className="badge bg-warning text-dark">Chờ thanh toán</span>;
  };

  if (loading) return <div className="text-center mt-5">Đang tải lịch sử đặt vé...</div>;

  return (
    <div className="card shadow-sm border-0 p-4">
      <h3 className="mb-4 fw-bold"> Vé của tôi</h3>
      
      {tickets.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Mã vé</th>
                <th>Hành trình</th>
                <th>Ngày đi</th>
                <th>Số ghế</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td className="fw-bold text-primary">#VXK-{ticket.id}</td>
                  <td>
                    {ticket.trip.route.from} 
                    <i className="bi bi-arrow-right mx-2 text-muted small">→</i>
                    {ticket.trip.route.to}
                  </td>
                  <td>{new Date(ticket.trip.departure_time).toLocaleString('vi-VN')}</td>
                  <td>
                    {ticket.details.map(d => d.seat.name).join(", ")}
                  </td>
                  <td className="fw-bold">
                    {new Intl.NumberFormat('vi-VN').format(ticket.total_price)}đ
                  </td>
                  <td>{renderStatus(ticket.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-5">
          <p className="text-muted">Bạn chưa có lịch sử đặt vé nào.</p>
          <a href="/" className="btn btn-primary">Đặt vé ngay</a>
        </div>
      )}
    </div>
  );
}