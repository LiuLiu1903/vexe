import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";

export default function MasterLayout() {
  const location = useLocation();

  const getUser = () => {
    try {
      const savedUser = localStorage.getItem("user");
      if (!savedUser || savedUser === "undefined") return null;
      return JSON.parse(savedUser);
    } catch (e) {
      return null;
    }
  };

  const user = getUser();

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* ── Navbar ── */}
      <nav className="vxk-navbar">
        <div className="container d-flex align-items-center justify-content-between">

          {/* Brand */}
          <Link className="vxk-brand" to="/">
            <span className="brand-icon"></span>
            <span>VeXe<span className="brand-accent">Khách</span></span>
          </Link>

          {/* Center links */}
          <ul className="nav d-none d-lg-flex gap-1 mb-0">
            <li className="nav-item">
              <Link className={`vxk-nav-link ${isActive("/") ? "active" : ""}`} to="/">
                Trang chủ
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`vxk-nav-link ${isActive("/my-tickets") ? "active" : ""}`} to="/my-tickets">
                Vé của tôi
              </Link>
            </li>
          </ul>

          {/* Right side */}
          <div className="d-flex align-items-center gap-2">
            {user ? (
              <div className="dropdown">
                <button
                  className="vxk-btn-primary dropdown-toggle d-flex align-items-center gap-2"
                  data-bs-toggle="dropdown"
                  style={{ border: "none" }}
                >
                  <span style={{
                    width: 28, height: 28,
                    background: "rgba(255,255,255,0.25)",
                    borderRadius: "50%",
                    display: "grid", placeItems: "center",
                    fontSize: "0.85rem", fontWeight: 700
                  }}>
                    {user.name?.[0]?.toUpperCase() || "U"}
                  </span>
                  {user.name}
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2 py-1"
                    style={{ borderRadius: 14, minWidth: 180 }}>
                  <li>
                    <Link className="dropdown-item d-flex align-items-center gap-2 py-2" to="/admin">
                      <span>⚙️</span> Quản trị
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item d-flex align-items-center gap-2 py-2" to="/my-tickets">
                      <span>🎫</span> Vé của tôi
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider my-1" /></li>
                  <li>
                    <button
                      className="dropdown-item d-flex align-items-center gap-2 py-2"
                      style={{ color: "#f43f5e" }}
                      onClick={handleLogout}
                    >
                      <span>🚪</span> Đăng xuất
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <Link className="vxk-btn-ghost" to="/login"
                  style={{ textDecoration: "none" }}>
                  Đăng nhập
                </Link>
                <Link className="vxk-btn-primary" to="/register"
                  style={{ textDecoration: "none" }}>
                  Đăng ký
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ── Page content ── */}
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      {/* ── Footer ── */}
      <footer className="vxk-footer">
        <div className="container">
          <p className="mb-0">
            © 2026 <a href="/">VeXeKhách</a> — Hệ thống đặt vé xe khách trực tuyến
          </p>
        </div>
      </footer>
    </div>
  );
}