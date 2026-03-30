import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import Swal from "sweetalert2";

export default function BusTypeEdit() {
    const { id } = useParams();
    const [form, setForm] = useState({ name: "", total_seats: "" });
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`/admin/bus-types/${id}`).then(res => setForm(res.data));
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.put(`/admin/bus-types/${id}`, form);
        Swal.fire("Thành công", "Đã cập nhật", "success");
        navigate("/admin/bus-types");
    };

    return (
        <div className="p-4">
            <div className="card p-4 border-0 shadow-sm mx-auto" style={{maxWidth: '500px'}}>
                <h4 className="fw-bold mb-4">Sửa loại xe #{id}</h4>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label>Tên loại xe</label>
                        <input className="form-control" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                    </div>
                    <div className="mb-3">
                        <label>Tổng số ghế</label>
                        <input type="number" className="form-control" value={form.total_seats} onChange={e => setForm({...form, total_seats: e.target.value})} required />
                    </div>
                    <button className="btn btn-success w-100">Cập nhật</button>
                </form>
            </div>
        </div>
    );
}