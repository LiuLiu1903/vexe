import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import Swal from "sweetalert2";

export default function BusCreate() {
    const [types, setTypes] = useState([]);
    const [form, setForm] = useState({ plate_number: "", bus_type_id: "" });
    const navigate = useNavigate();

    useEffect(() => { api.get("/admin/bus-types").then(res => setTypes(res.data)); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post("/admin/buses", form);
        Swal.fire("Xong!", "Đã thêm xe", "success");
        navigate("/admin/buses");
    };

    return (
        <div className="p-4">
            <div className="card p-4 border-0 shadow-sm mx-auto" style={{maxWidth: '500px'}}>
                <h4 className="fw-bold mb-4">Thêm xe mới</h4>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label>Biển số xe</label>
                        <input className="form-control" placeholder="VD: 29B-12345" onChange={e => setForm({...form, plate_number: e.target.value})} required />
                    </div>
                    <div className="mb-3">
                        <label>Chọn loại xe</label>
                        <select className="form-select" onChange={e => setForm({...form, bus_type_id: e.target.value})} required>
                            <option value="">-- Chọn loại --</option>
                            {types.map(t => <option key={t.id} value={t.id}>{t.name} ({t.total_seats} ghế)</option>)}
                        </select>
                    </div>
                    <button className="btn btn-primary w-100">Lưu xe</button>
                </form>
            </div>
        </div>
    );
}