import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Hotel Stay</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/">Rooms</Link>
          <Link className="nav-link" to="/my-reservations">My Bookings</Link>
          <Link className="nav-link" to="/book">Book Now</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


