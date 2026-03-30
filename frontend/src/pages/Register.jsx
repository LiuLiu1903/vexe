import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", password_confirmation: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/register", form);
      alert("Đăng ký thành công! Đăng nhập ngay nhé.");
      navigate("/login");
    } catch (err) {
      alert("Lỗi: " + (err.response?.data?.message || "Kiểm tra lại thông tin"));
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg border-0 p-4" style={{ width: '450px', borderRadius: '1.5rem' }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary">TẠO TÀI KHOẢN</h2>
          <p className="text-muted small">Khám phá những hành trình mới cùng chúng tôi</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label small fw-bold">HỌ VÀ TÊN</label>
            <input className="form-control py-2" placeholder="Nguyen Van A" 
              onChange={e => setForm({...form, name: e.target.value})} required />
          </div>
          <div className="mb-3">
            <label className="form-label small fw-bold">EMAIL</label>
            <input className="form-control py-2" type="email" placeholder="example@mail.com" 
              onChange={e => setForm({...form, email: e.target.value})} required />
          </div>
          <div className="mb-3">
            <label className="form-label small fw-bold">MẬT KHẨU</label>
            <input className="form-control py-2" type="password" 
              onChange={e => setForm({...form, password: e.target.value})} required />
          </div>
          <div className="mb-4">
            <label className="form-label small fw-bold">XÁC NHẬN MẬT KHẨU</label>
            <input className="form-control py-2" type="password" 
              onChange={e => setForm({...form, password_confirmation: e.target.value})} required />
          </div>
          <button className="btn btn-primary w-100 py-2 fw-bold shadow-sm mb-3">ĐĂNG KÝ NGAY</button>
          <p className="text-center small">Đã có tài khoản? <Link to="/login" className="text-decoration-none">Đăng nhập</Link></p>
        </form>
      </div>
    </div>
  );
}