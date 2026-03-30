import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: 'Đăng xuất?',
      text: "Bạn sẽ quay về trang chủ!",
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Đồng ý',
      cancelButtonText: 'Hủy'
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
      }
    });
  };

  const navClass = ({ isActive }) => 
    `nav-link p-3 rounded transition-all ${isActive ? 'bg-primary text-white shadow' : 'text-white-50 hover-bg-dark'}`;

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      <div className="bg-dark text-white p-3 shadow" style={{ width: "280px", position: "sticky", top: 0, height: "100vh" }}>
        <div className="text-center py-4 border-bottom border-secondary mb-4">
          <h5 className="fw-bold text-uppercase m-0 text-warning">Vexekhach Admin</h5>
          <small className="text-muted">Hệ thống quản trị v1.0</small>
        </div>

        <ul className="nav flex-column gap-1">
          <li className="nav-item">
            <NavLink className={navClass} to="/admin" end>
              <i className="fas fa-chart-pie me-2"></i> Thống kê doanh thu
            </NavLink>
          </li>

          <div className="text-muted small mt-4 mb-2 ps-2 text-uppercase fw-bold" style={{ fontSize: '0.7rem' }}>Nghiệp vụ</div>
          <li className="nav-item">
            <NavLink className={navClass} to="/admin/trips">
              <i className="fas fa-calendar-alt me-2"></i> Quản lý chuyến xe
            </NavLink>
          </li>
          <div className="text-muted small mt-4 mb-2 ps-2 text-uppercase fw-bold" style={{ fontSize: '0.7rem' }}>Dữ liệu nền</div>
          <li className="nav-item">
            <NavLink className={navClass} to="/admin/routes">
              <i className="fas fa-map-marked-alt me-2"></i> Tuyến đường
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className={navClass} to="/admin/buses">
              <i className="fas fa-bus me-2"></i> Quản lý xe khách
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className={navClass} to="/admin/bus-types">
              <i className="fas fa-tags me-2"></i> Loại xe & Ghế
            </NavLink>
          </li>

          <div className="text-muted small mt-4 mb-2 ps-2 text-uppercase fw-bold" style={{ fontSize: '0.7rem' }}>Hệ thống</div>
          <li className="nav-item">
            <NavLink className={navClass} to="/admin/users">
              <i className="fas fa-users me-2"></i> Quản lý người dùng
            </NavLink>
          </li>

          <li className="nav-item mt-auto pt-4 border-top border-secondary">
            <NavLink className="nav-link text-info p-3 d-flex align-items-center" to="/">
              <i className="fas fa-external-link-alt me-2"></i> Xem trang chủ
            </NavLink>
          </li>
          <li className="nav-item">
            <button className="nav-link text-danger p-3 w-100 text-start border-0 bg-transparent d-flex align-items-center" onClick={handleLogout}>
              <i className="fas fa-power-off me-2"></i> Đăng xuất
            </button>
          </li>
        </ul>
      </div>

      <div className="flex-grow-1 bg-light overflow-auto">
        <div className="p-5">
          <Outlet />
        </div>
      </div>
    </div>
  );
}