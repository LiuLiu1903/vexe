import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import Swal from "sweetalert2";

export default function BusEdit() {
    const { id } = useParams();
    const [types, setTypes] = useState([]);
    const [form, setForm] = useState({ plate_number: "", bus_type_id: "" });
    const navigate = useNavigate();

    useEffect(() => {
        api.get("/admin/bus-types").then(res => setTypes(res.data));
        api.get(`/admin/buses/${id}`).then(res => setForm(res.data));
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.put(`/admin/buses/${id}`, form);
        Swal.fire("Xong!", "Đã cập nhật xe", "success");
        navigate("/admin/buses");
    };

    return (
        <div className="p-4">
            <div className="card p-4 border-0 shadow-sm mx-auto" style={{maxWidth: '500px'}}>
                <h4 className="fw-bold mb-4">Sửa xe #{id}</h4>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label>Biển số xe</label>
                        <input className="form-control" value={form.plate_number} onChange={e => setForm({...form, plate_number: e.target.value})} required />
                    </div>
                    <div className="mb-3">
                        <label>Chọn loại xe</label>
                        <select className="form-select" value={form.bus_type_id} onChange={e => setForm({...form, bus_type_id: e.target.value})} required>
                            {types.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                        </select>
                    </div>
                    <button className="btn btn-success w-100">Cập nhật</button>
                </form>
            </div>
        </div>
    );
}