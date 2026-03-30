import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function Trips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/trips')
      .then(res => {
        setTrips(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi API:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center mt-5">Đang tải chuyến xe...</div>;

  return (
    <div>
      <div className="bg-primary text-white py-5 mb-5 shadow-sm">
        <div className="container text-center">
            <h1 className="fw-bold">Tìm chuyến xe của bạn</h1>
            <p className="opacity-75">Hệ thống đặt vé chuyên nghiệp</p>
        </div>
      </div>

      <div className="container">
        <div className="row g-4">
          {trips && trips.length > 0 ? trips.map(trip => (
            <div className="col-md-6 col-lg-4" key={trip.id}>
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="card-body p-4">
                  <h5 className="fw-bold text-primary">
                    {trip?.route?.from || "N/A"} → {trip?.route?.to || "N/A"}
                  </h5>
                  
                  <div className="my-3">
                    <p className="mb-1 text-muted small">Loại xe:</p>
                    <p className="fw-bold">{trip?.bus?.bus_type?.name || "Đang cập nhật"}</p>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mt-4">
                    <h4 className="text-danger fw-bold mb-0">
                      {Number(trip?.price || 0).toLocaleString()}đ
                    </h4>
                    <Link to={`/seats/${trip.id}`} className="btn btn-primary px-4 rounded-pill">
                      Chọn chỗ
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )) : (
            <div className="col-12 text-center py-5">
               <p className="text-muted">Hiện chưa có chuyến xe nào khả dụng.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}