import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import Swal from "sweetalert2";

export default function BusTypeCreate() {
    const [form, setForm] = useState({ name: "", total_seats: "" });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post("/admin/bus-types", form);
            Swal.fire("Thành công", "Đã thêm loại xe", "success");
            navigate("/admin/bus-types");
        } catch (err) { Swal.fire("Lỗi", "Kiểm tra lại dữ liệu", "error"); }
    };

    return (
        <div className="p-4">
            <div className="card p-4 border-0 shadow-sm mx-auto" style={{maxWidth: '500px'}}>
                <h4 className="fw-bold mb-4">Thêm loại xe</h4>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label>Tên loại xe (VD: Giường nằm)</label>
                        <input className="form-control" onChange={e => setForm({...form, name: e.target.value})} required />
                    </div>
                    <div className="mb-3">
                        <label>Tổng số ghế</label>
                        <input type="number" className="form-control" onChange={e => setForm({...form, total_seats: e.target.value})} required />
                    </div>
                    <button className="btn btn-primary w-100">Lưu thông tin</button>
                </form>
            </div>
        </div>
    );
}