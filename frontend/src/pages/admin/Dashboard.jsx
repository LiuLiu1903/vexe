import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function Dashboard() {
  const [stats, setStats] = useState({ revenue: 0, tickets: 0, trips: 0 });

  useEffect(() => {
    api.get("/admin/stats").then(res => setStats(res.data));
  }, []);

  return (
    <div>
      <h3 className="fw-bold mb-4">Tổng quan kinh doanh</h3>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 bg-primary text-white">
            <h6>Tổng doanh thu</h6>
            <h2 className="fw-bold mb-0">{Number(stats.revenue).toLocaleString()} VNĐ</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 bg-success text-white">
            <h6>Vé đã bán</h6>
            <h2 className="fw-bold mb-0">{stats.tickets} vé</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 bg-warning text-white">
            <h6>Chuyến xe đang mở</h6>
            <h2 className="fw-bold mb-0">{stats.trips} chuyến</h2>
          </div>
        </div>
      </div>
    </div>
  );
}