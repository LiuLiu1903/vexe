import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../api/axios";
import Swal from "sweetalert2";

export default function TripList() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    const res = await api.get("/trips");
    setTrips(res.data);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Xác nhận xóa?',
      text: "Dữ liệu liên quan sẽ bị mất!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Xóa ngay'
    });

    if (result.isConfirmed) {
      await api.delete(`/admin/trips/${id}`);
      Swal.fire('Đã xóa!', '', 'success');
      fetchTrips();
    }
  };

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between mb-4">
        <h3 className="fw-bold">Quản lý chuyến xe</h3>
        <Link to="/admin/trips/create" className="btn btn-primary">+ Thêm chuyến</Link>
      </div>
      <div className="card shadow-sm border-0">
        <table className="table align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Tuyến đường</th>
              <th>Thời gian</th>
              <th>Giá vé</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {trips.map(t => (
              <tr key={t.id}>
                <td>#{t.id}</td>
                <td>{t.route?.from} → {t.route?.to}</td>
                <td>{new Date(t.departure_time).toLocaleString('vi-VN')}</td>
                <td className="fw-bold text-danger">{Number(t.price).toLocaleString()}đ</td>
                <td>
                  <Link to={`/admin/trips/edit/${t.id}`} className="btn btn-sm btn-info me-2">Sửa</Link>
                  <button onClick={() => handleDelete(t.id)} className="btn btn-sm btn-danger">Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}