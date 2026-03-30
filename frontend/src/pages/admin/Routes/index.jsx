import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../api/axios";
import Swal from "sweetalert2";

export default function RouteIndex() {
  const [routes, setRoutes] = useState([]);

  const fetchRoutes = () => {
    api.get("/admin/routes").then((res) => setRoutes(res.data));
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Xác nhận xóa?",
      text: "Tuyến đường này sẽ bị xóa vĩnh viễn!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Xóa",
      cancelButtonText: "Hủy",
    });

    if (result.isConfirmed) {
      await api.delete(`/admin/routes/${id}`);
      Swal.fire("Đã xóa!", "", "success");
      fetchRoutes();
    }
  };

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between mb-4">
        <h3 className="fw-bold text-dark">Quản lý Tuyến đường</h3>
        <Link to="create" className="btn btn-primary fw-bold shadow-sm">
          + Thêm tuyến
        </Link>
      </div>

      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th className="ps-4">ID</th>
              <th>Điểm đi</th>
              <th>Điểm đến</th>
              <th>Quãng đường</th>
              <th className="text-end pe-4">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((r) => (
              <tr key={r.id}>
                <td className="ps-4">#{r.id}</td>
                <td className="fw-bold">{r.from}</td>
                <td className="fw-bold">{r.to}</td>
                <td>
                  <span className="badge bg-info-subtle text-info fs-6">
                    {r.distance} km
                  </span>
                </td>
                <td className="text-end pe-4">
                  <Link to={`/admin/routes/edit/${r.id}`} className="btn btn-sm btn-outline-primary me-2 border-0">
                    <i className="fas fa-edit"></i> Sửa
                  </Link>
                  <button onClick={() => handleDelete(r.id)} className="btn btn-sm btn-outline-danger border-0">
                    <i className="fas fa-trash"></i> Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}