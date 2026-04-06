import React from "react";

const RoomList = () => {
  return (
    <div className="text-center">
      <h1>Available Rooms</h1>
      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h3>Deluxe Room</h3>
            <p>Price: $100/night</p>
            <button className="btn btn-primary">View Details</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomList;


