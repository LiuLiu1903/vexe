import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Seats() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    api.get(`/trips/${id}/seats`).then(res => setData(res.data));
  }, [id]);

  const toggleSeat = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  if (!data) return <div>Đang tải...</div>;

  return (
    <div className="container text-center">
      <h4 className="mb-4">Sơ đồ ghế xe {data.trip.bus.plate_number}</h4>
      <div className="d-grid gap-2 mx-auto" style={{ gridTemplateColumns: 'repeat(4, 1fr)', maxWidth: '300px' }}>
        {data.seats.map(seat => (
          <button 
            key={seat.id}
            disabled={seat.is_booked}
            onClick={() => toggleSeat(seat.id)}
            className={`btn p-3 ${seat.is_booked ? 'btn-danger' : selected.includes(seat.id) ? 'btn-primary' : 'btn-outline-secondary'}`}
          >
            {seat.name}
          </button>
        ))}
      </div>
      <div className="mt-4">
        <h5>Tổng tiền: <span className="text-danger">{(selected.length * data.trip.price).toLocaleString()}đ</span></h5>
        <button 
          className="btn btn-success px-5"
          onClick={() => navigate('/checkout', { state: { trip: data.trip, selectedSeats: selected } })}
        >
          Tiếp tục
        </button>
      </div>
    </div>
  );
}