import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../../../api/axios";
import Swal from "sweetalert2";

export default function RouteEdit() {
  const { id } = useParams();
  const [form, setForm] = useState({ from: "", to: "", distance: "" });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/admin/routes/${id}`)
      .then((res) => {
        setForm(res.data);
        setLoading(false);
      })
      .catch(() => navigate("/admin/routes"));
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/admin/routes/${id}`, form);
      await Swal.fire("Thành công", "Đã cập nhật tuyến đường", "success");
      navigate("/admin/routes");
    } catch (err) {
      Swal.fire("Lỗi", "Không thể cập nhật", "error");
    }
  };

  if (loading) return <div className="p-4 text-center text-muted">Đang tải dữ liệu tuyến đường...</div>;

  return (
    <div className="p-4">
      <div className="card border-0 shadow-sm p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h4 className="fw-bold text-success mb-4 text-center">CẬP NHẬT TUYẾN ĐƯỜNG #{id}</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label small fw-bold">ĐIỂM ĐI</label>
            <input className="form-control" value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} required />
          </div>
          <div className="mb-3">
            <label className="form-label small fw-bold">ĐIỂM ĐẾN</label>
            <input className="form-control" value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} required />
          </div>
          <div className="mb-4">
            <label className="form-label small fw-bold">QUÃNG ĐƯỜNG (KM)</label>
            <div className="input-group">
              <input type="number" className="form-control" value={form.distance} onChange={(e) => setForm({ ...form, distance: e.target.value })} required />
              <span className="input-group-text">km</span>
            </div>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-success flex-grow-1 fw-bold py-2">LƯU THAY ĐỔI</button>
            <Link to="/admin/routes" className="btn btn-light flex-grow-1 py-2">HỦY</Link>
          </div>
        </form>
      </div>
    </div>
  );
}