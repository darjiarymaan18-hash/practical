import React from "react";
import { useParams, Link } from "react-router-dom";

const RoomDetails = () => {
  const { id } = useParams(); 

  return (
    <div className="card mx-auto shadow" style={{ maxWidth: "700px" }}>
      <img src="https://via.placeholder.com/700x350" className="card-img-top" alt="room" />
      <div className="card-body text-center">
        <h2 className="card-title">Deluxe Suite {id}</h2>
        <p className="text-muted">AC, Free Wi-Fi, King Size Bed, Ocean View</p>
        <h4 className="text-primary">$150 / Night</h4>
        <div className="mt-4">
          <Link to="/" className="btn btn-outline-secondary me-2">Back to Rooms</Link>
          <Link to="/book" className="btn btn-success">Book This Room</Link>
        </div>
      </div>
    </div>
  );
};

export default RoomDetails;