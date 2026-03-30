import { useEffect, useState } from "react";
import api from "../../../api/axios";
import Swal from "sweetalert2";

// QUAN TRỌNG: Phải có chữ "export default" ở đây
export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      // Đảm bảo bạn đã có Route: Route::get('admin/users', ...) ở Backend
      const res = await api.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Lỗi tải người dùng:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Xóa người dùng?',
      text: "Hành động này không thể hoàn tác!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Đồng ý xóa',
      cancelButtonText: 'Hủy'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/admin/users/${id}`);
        Swal.fire('Đã xóa!', 'Người dùng đã bị loại bỏ.', 'success');
        fetchUsers();
      } catch (err) {
        Swal.fire('Lỗi!', 'Không thể xóa người dùng này.', 'error');
      }
    }
  };

  if (loading) return <div className="p-4 text-center">Đang tải danh sách người dùng...</div>;

  return (
    <div className="container-fluid p-0">
      <h3 className="fw-bold mb-4 text-dark">Quản lý người dùng</h3>
      
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover mb-0 align-middle">
            <thead className="bg-light">
              <tr>
                <th className="ps-4">ID</th>
                <th>Tên người dùng</th>
                <th>Email</th>
                <th>Ngày tham gia</th>
                <th className="text-end pe-4">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? users.map(u => (
                <tr key={u.id}>
                  <td className="ps-4 text-muted">#{u.id}</td>
                  <td>
                    <div className="fw-bold text-dark">{u.name}</div>
                  </td>
                  <td>{u.email}</td>
                  <td>{new Date(u.created_at).toLocaleDateString('vi-VN')}</td>
                  <td className="text-end pe-4">
                    <button 
                      className="btn btn-outline-danger btn-sm border-0" 
                      onClick={() => handleDelete(u.id)}
                    >
                      <i className="fas fa-trash-alt me-1"></i> Xóa
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">
                    Chưa có người dùng nào trong hệ thống.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}