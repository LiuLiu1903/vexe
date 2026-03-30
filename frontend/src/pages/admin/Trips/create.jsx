import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import Swal from "sweetalert2";

export default function CreateTrip() {
  const [routes, setRoutes] = useState([]);
  const [buses, setBuses] = useState([]);
  const [form, setForm] = useState({ route_id: "", bus_id: "", departure_time: "", price: "" });
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/admin/trips/setup-data").then(res => {
      setRoutes(res.data.routes);
      setBuses(res.data.buses);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/trips", form);
      Swal.fire("Thành công", "Đã tạo chuyến xe mới", "success");
      navigate("/admin/trips");
    } catch (err) {
      Swal.fire("Lỗi", "Vui lòng kiểm tra lại dữ liệu", "error");
    }
  };

  return (
    <div className="p-4">
      <div className="card p-4 shadow-sm border-0">
        <h4 className="mb-4">Tạo chuyến xe mới</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Tuyến đường</label>
            <select className="form-select" onChange={e => setForm({...form, route_id: e.target.value})} required>
              <option value="">-- Chọn tuyến --</option>
              {routes.map(r => <option key={r.id} value={r.id}>{r.from} → {r.to}</option>)}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Xe vận hành</label>
            <select className="form-select" onChange={e => setForm({...form, bus_id: e.target.value})} required>
              <option value="">-- Chọn xe --</option>
              {buses.map(b => <option key={b.id} value={b.id}>{b.plate_number} ({b.bus_type?.name})</option>)}
            </select>
          </div>
          <div className="row mb-3">
            <div className="col"><input type="datetime-local" className="form-control" onChange={e => setForm({...form, departure_time: e.target.value})} required /></div>
            <div className="col"><input type="number" className="form-control" placeholder="Giá vé" onChange={e => setForm({...form, price: e.target.value})} required /></div>
          </div>
          <button className="btn btn-primary w-100 py-2 fw-bold">XÁC NHẬN TẠO</button>
        </form>
      </div>
    </div>
  );
}