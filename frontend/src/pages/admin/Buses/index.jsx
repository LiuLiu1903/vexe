import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../api/axios";
import Swal from "sweetalert2";

export default function BusIndex() {
    const [buses, setBuses] = useState([]);
    const fetchBuses = () => api.get("/admin/buses").then(res => setBuses(res.data));
    useEffect(() => { fetchBuses(); }, []);

    const handleDelete = async (id) => {
        if ((await Swal.fire({ title: 'Xóa xe này?', icon: 'warning', showCancelButton: true })).isConfirmed) {
            await api.delete(`/admin/buses/${id}`);
            fetchBuses();
        }
    };

    return (
        <div className="p-4">
            <div className="d-flex justify-content-between mb-4">
                <h3 className="fw-bold">Quản lý Xe khách</h3>
                <Link to="create" className="btn btn-primary">+ Thêm xe mới</Link>
            </div>
            <div className="card border-0 shadow-sm">
                <table className="table align-middle">
                    <thead className="table-light">
                        <tr><th>ID</th><th>Biển số</th><th>Loại xe</th><th className="text-end">Hành động</th></tr>
                    </thead>
                    <tbody>
                        {buses.map(b => (
                            <tr key={b.id}>
                                <td>{b.id}</td>
                                <td className="fw-bold">{b.plate_number}</td>
                                <td>{b.bus_type?.name} ({b.bus_type?.total_seats} ghế)</td>
                                <td className="text-end">
                                    <Link to={`edit/${b.id}`} className="btn btn-sm btn-outline-info me-2">Sửa</Link>
                                    <button onClick={() => handleDelete(b.id)} className="btn btn-sm btn-outline-danger">Xóa</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}