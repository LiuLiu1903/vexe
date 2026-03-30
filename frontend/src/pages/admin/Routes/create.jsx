import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../../api/axios";
import Swal from "sweetalert2";

export default function RouteCreate() {
  const [form, setForm] = useState({ from: "", to: "", distance: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/routes", form);
      await Swal.fire("Thành công", "Đã thêm tuyến đường mới", "success");
      navigate("/admin/routes");
    } catch (err) {
      Swal.fire("Lỗi", "Vui lòng kiểm tra lại dữ liệu", "error");
    }
  };

  return (
    <div className="p-4">
      <div className="card border-0 shadow-sm p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h4 className="fw-bold text-primary mb-4 text-center">THÊM TUYẾN ĐƯỜNG MỚI</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label small fw-bold">ĐIỂM ĐI</label>
            <input className="form-control" placeholder="Ví dụ: TP.HCM" onChange={(e) => setForm({ ...form, from: e.target.value })} required />
          </div>
          <div className="mb-3">
            <label className="form-label small fw-bold">ĐIỂM ĐẾN</label>
            <input className="form-control" placeholder="Ví dụ: Đà Nẵng" onChange={(e) => setForm({ ...form, to: e.target.value })} required />
          </div>
          <div className="mb-4">
            <label className="form-label small fw-bold">QUÃNG ĐƯỜNG (KM)</label>
            <div className="input-group">
              <input type="number" className="form-control" placeholder="Ví dụ: 800" onChange={(e) => setForm({ ...form, distance: e.target.value })} required />
              <span className="input-group-text">km</span>
            </div>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-primary flex-grow-1 fw-bold py-2">XÁC NHẬN LƯU</button>
            <Link to="/admin/routes" className="btn btn-light flex-grow-1 py-2">HỦY</Link>
          </div>
        </form>
      </div>
    </div>
  );
}