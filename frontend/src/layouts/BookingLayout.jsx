import { Outlet, Link, useLocation } from "react-router-dom";

const steps = [
  { label: "Chọn chuyến", path: "/" },
  { label: "Chọn ghế", path: "/seats" },
  { label: "Xác nhận", path: "/checkout" },
];

export default function BookingLayout() {
  const { pathname } = useLocation();

  const currentStep = pathname.startsWith("/checkout")
    ? 2
    : pathname.startsWith("/seats")
    ? 1
    : 0;

  return (
    <div style={{ minHeight: "100vh", background: "var(--surface)" }}>

      {/* Top bar */}
      <div style={{
        background: "#fff",
        borderBottom: "1px solid var(--border)",
        padding: "0.9rem 0",
      }}>
        <div className="container d-flex align-items-center justify-content-between">
          <Link className="booking-back" to="/">
            ← Trang chủ
          </Link>

          {/* Step indicator */}
          <div className="d-none d-md-flex align-items-center gap-0">
            {steps.map((step, i) => (
              <div key={i} className="d-flex align-items-center">
                <div style={{
                  display: "flex", alignItems: "center", gap: 8,
                  opacity: i > currentStep ? 0.4 : 1,
                }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: "50%",
                    background: i <= currentStep ? "var(--navy)" : "var(--border)",
                    color: i <= currentStep ? "#fff" : "var(--text-muted)",
                    display: "grid", placeItems: "center",
                    fontSize: "0.75rem", fontWeight: 700,
                    flexShrink: 0,
                  }}>
                    {i < currentStep ? "✓" : i + 1}
                  </div>
                  <span style={{
                    fontSize: "0.82rem", fontWeight: i === currentStep ? 700 : 500,
                    color: i === currentStep ? "var(--navy)" : "var(--text-muted)",
                    whiteSpace: "nowrap",
                  }}>
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div style={{
                    width: 40, height: 1,
                    background: i < currentStep ? "var(--navy)" : "var(--border)",
                    margin: "0 10px",
                  }} />
                )}
              </div>
            ))}
          </div>

          {/* Logo */}
          <Link to="/" style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            fontSize: "1.1rem", color: "var(--navy)", textDecoration: "none",
            letterSpacing: "-0.5px",
          }}>
            VeXe<span style={{ color: "var(--amber)" }}>Khách</span>
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="container py-5">
        <Outlet />
      </div>
    </div>
  );
}