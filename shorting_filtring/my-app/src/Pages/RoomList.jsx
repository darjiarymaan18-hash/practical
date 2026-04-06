import React, { useState } from "react";

const RoomList = () => {

  const [rooms] = useState([
    { id: 1, type: "Deluxe", price: 200, available: true },
    { id: 2, type: "Standard", price: 100, available: true },
    { id: 3, type: "Suite", price: 500, available: false },
    { id: 4, type: "Deluxe", price: 150, available: true },
  ]);

  const [type, setType] = useState("All"); 
  const [sort, setSort] = useState("asc"); 


  const processedRooms = rooms
    .filter(r => (type === "All" ? true : r.type === type)) 
    .sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));
  return (
    <div className="container mt-4">
      <h3 className="mb-3 text-center">Room Selection</h3>

      {/* Control Panel */}
      <div className="row g-2 mb-4 bg-light p-3 rounded border">
        <div className="col-6">
          <label className="small fw-bold">Filter Type:</label>
          <select className="form-select" onChange={(e) => setType(e.target.value)}>
            <option value="All">All Rooms</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Standard">Standard</option>
            <option value="Suite">Suite</option>
          </select>
        </div>
        <div className="col-6">
          <label className="small fw-bold">Sort Price:</label>
          <select className="form-select" onChange={(e) => setSort(e.target.value)}>
            <option value="asc">Low to High</option>
            <option value="desc">High to Low</option>
          </select>
        </div>
      </div>

      {/* Display Rooms */}
      <div className="row">
        {processedRooms.map((room) => (
          <div key={room.id} className="col-md-6 mb-3">
            <div className="card shadow-sm border-0 p-3">
              <div className="d-flex justify-content-between">
                <h5 className="mb-1">{room.type}</h5>
                <span className={room.available ? "text-success" : "text-danger"}>
                  {room.available ? "● Available" : "● Booked"}
                </span>
              </div>
              <p className="text-primary fw-bold mb-0">${room.price} / Night</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomList;

