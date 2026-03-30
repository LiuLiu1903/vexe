import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../api/axios";
import Swal from "sweetalert2";

export default function BusTypeIndex() {
    const [types, setTypes] = useState([]);
    const fetchTypes = () => api.get("/admin/bus-types").then(res => setTypes(res.data));
    useEffect(() => { fetchTypes(); }, []);

    const handleDelete = async (id) => {
        const res = await Swal.fire({ title: 'Xóa loại xe này?', icon: 'warning', showCancelButton: true });
        if (res.isConfirmed) {
            await api.delete(`/admin/bus-types/${id}`);
            fetchTypes();
            Swal.fire('Đã xóa!', '', 'success');
        }
    };

    return (
        <div className="p-4">
            <div className="d-flex justify-content-between mb-4">
                <h3 className="fw-bold">Quản lý Loại xe</h3>
                <Link to="create" className="btn btn-primary">+ Thêm loại mới</Link>
            </div>
            <div className="card border-0 shadow-sm">
                <table className="table align-middle mb-0">
                    <thead className="table-light">
                        <tr><th>ID</th><th>Tên loại</th><th>Số ghế</th><th className="text-end">Hành động</th></tr>
                    </thead>
                    <tbody>
                        {types.map(t => (
                            <tr key={t.id}>
                                <td>#{t.id}</td>
                                <td className="fw-bold">{t.name}</td>
                                <td>{t.total_seats} ghế</td>
                                <td className="text-end">
                                    <Link to={`edit/${t.id}`} className="btn btn-sm btn-outline-info me-2">Sửa</Link>
                                    <button onClick={() => handleDelete(t.id)} className="btn btn-sm btn-outline-danger">Xóa</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}