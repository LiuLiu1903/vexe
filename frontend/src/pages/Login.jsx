import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/login", form);
      
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
      });

      await Toast.fire({
        icon: 'success',
        title: 'Đăng nhập thành công!'
      });

      window.location.href = "/"; 
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Thất bại!',
        text: err.response?.data?.message || "Email hoặc mật khẩu không chính xác!",
        confirmButtonColor: '#0d6efd',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg border-0 p-4" style={{ width: '400px', borderRadius: '1.5rem' }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary">ĐĂNG NHẬP</h2>
          <p className="text-muted small">Vui lòng điền thông tin để tiếp tục</p>
        </div>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label small fw-bold">EMAIL</label>
            <input 
              className="form-control py-2" 
              type="email" 
              placeholder="name@example.com"
              onChange={e => setForm({...form, email: e.target.value})} 
              disabled={loading}
              required 
            />
          </div>
          <div className="mb-4">
            <label className="form-label small fw-bold">MẬT KHẨU</label>
            <input 
              className="form-control py-2" 
              type="password" 
              placeholder="••••••••"
              onChange={e => setForm({...form, password: e.target.value})} 
              disabled={loading}
              required 
            />
          </div>
          
          <button 
            className="btn btn-primary w-100 py-2 fw-bold shadow-sm mb-3 d-flex justify-content-center align-items-center"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                ĐANG XỬ LÝ...
              </>
            ) : "ĐĂNG NHẬP"}
          </button>
          
          <p className="text-center small">
            Chưa có tài khoản? <Link to="/register" className="text-decoration-none">Tạo ngay</Link>
          </p>
        </form>
      </div>
    </div>
  );
}