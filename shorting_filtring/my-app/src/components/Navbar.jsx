import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
    
        <Link className="navbar-brand fw-bold" style={{ fontSize: '1.5rem' }} to="/">
         HotelStay
        </Link>  


        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

    
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => isActive ? "nav-link active fw-bold" : "nav-link"} 
                to="/"
              >
                Rooms
              </NavLink>  
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => isActive ? "nav-link active fw-bold" : "nav-link"} 
                to="/my-bookings"
              >
                My Bookings
              </NavLink>
            </li>
            <li className="nav-item ms-lg-3">
              <Link className="btn btn-primary btn-sm px-4" to="/book">
                Book Now
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;



