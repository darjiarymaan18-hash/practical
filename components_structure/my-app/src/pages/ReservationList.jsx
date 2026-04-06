import React from "react";

const ReservationList = () => {
  const bookings = [
    { id: 1, name: "John Doe", room: "Deluxe 101", date: "2026-04-10", status: "Confirmed" },
    { id: 2, name: "Jane Smith", room: "Suite 202", date: "2026-04-12", status: "Pending" },
  ];

  return (
    <div className="container shadow p-4 bg-white rounded">
      <h2 className="text-center mb-4">Your Reservations</h2>
      <div className="table-responsive">
        <table className="table table-hover border">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Guest Name</th>
              <th>Room</th>
              <th>Check-in Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.name}</td>
                <td>{b.room}</td>
                <td>{b.date}</td>
                <td><span className={`badge ${b.status === 'Confirmed' ? 'bg-success' : 'bg-warning text-dark'}`}>{b.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReservationList;

