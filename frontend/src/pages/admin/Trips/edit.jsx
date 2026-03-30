import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import Swal from "sweetalert2";

export default function EditTrip() {
  const { id } = useParams();
  const [routes, setRoutes] = useState([]);
  const [form, setForm] = useState({ route_id: "", departure_time: "", price: "" });
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/admin/trips/setup-data").then(res => setRoutes(res.data.routes));
    
    api.get(`/trips/${id}`).then(res => {
      const formattedDate = new Date(res.data.departure_time).toISOString().slice(0, 16);
      setForm({ ...res.data, departure_time: formattedDate });
    });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.patch(`/admin/trips/${id}`, form);
      Swal.fire("Thành công", "Đã cập nhật thông tin", "success");
      navigate("/admin/trips");
    } catch (err) {
      Swal.fire("Lỗi", "Cập nhật thất bại", "error");
    }
  };

  return (
    <div className="p-4">
      <div className="card p-4 shadow-sm border-0">
        <h4 className="mb-4">Sửa chuyến xe #{id}</h4>
        <form onSubmit={handleUpdate}>
          <div className="mb-3">
            <label className="form-label fw-bold">Tuyến đường</label>
            <select className="form-select" value={form.route_id} onChange={e => setForm({...form, route_id: e.target.value})}>
              {routes.map(r => <option key={r.id} value={r.id}>{r.from} → {r.to}</option>)}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Thời gian khởi hành</label>
            <input type="datetime-local" className="form-control" value={form.departure_time} onChange={e => setForm({...form, departure_time: e.target.value})} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Giá vé</label>
            <input type="number" className="form-control" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
          </div>
          <button className="btn btn-success w-100 py-2 fw-bold">LƯU THAY ĐỔI</button>
        </form>
      </div>
    </div>
  );
}